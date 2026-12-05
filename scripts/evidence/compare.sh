#!/usr/bin/env bash
# Build two commits, serve each on its own port, and write old-vs-new comparison
# images for the given pages (see compare.mjs for the page syntax).
#
#   DATABASE_URL=... scripts/evidence/compare.sh <old-ref> <new-ref> docs/evidence/r0/t4 t4 \
#     home=/ about=/about faq=/inquiries,/faq
#
# With FIGMA_CONFIG=<task-dir>/<task>-figma.json it writes the Old | New | Figma images
# with the task's changes boxed (figma-compare.mjs), from the same two servers. A page the
# config covers gets only that image; the plain old-vs-new image is for the other pages.
#
# Both builds read the same DATABASE_URL, so the only differences are the code's. Use a
# throwaway database (migrated and seeded), not one with real data. The servers listen on
# 127.0.0.1:3011 (old) and :3012 (new), an offset that keeps :3000 free for `npm run dev`.
set -euo pipefail
[ $# -ge 5 ] || { sed -n 2,10p "$0"; exit 2; }
: "${DATABASE_URL:?set DATABASE_URL (a throwaway, seeded database)}"
OLD=$1 NEW=$2 OUT=$3 PREFIX=$4; shift 4
ROOT=$(git rev-parse --show-toplevel)
WORK=$(mktemp -d)
PIDS=()
cleanup() {
  for p in "${PIDS[@]}"; do kill -- "-$p" 2>/dev/null || true; done
  for d in "$WORK"/wt-*; do [ -d "$d" ] && git -C "$ROOT" worktree remove --force "$d"; done
  rm -rf "$WORK"
}
trap cleanup EXIT

PORT=3011
for REF in "$OLD" "$NEW"; do
  DIR="$WORK/wt-$PORT"
  git -C "$ROOT" worktree add -q --detach "$DIR" "$REF"
  cp -a --reflink=auto "$ROOT/node_modules" "$DIR/"
  echo "building $REF ..."
  (cd "$DIR" && npm run build >"$WORK/build-$PORT.log" 2>&1) || { tail -30 "$WORK/build-$PORT.log"; exit 1; }
  (cd "$DIR" && exec setsid npx next start -p "$PORT" -H 127.0.0.1 >"$WORK/serve-$PORT.log" 2>&1) &
  PIDS+=($!)
  PORT=$((PORT + 1))
done
for P in 3011 3012; do
  for _ in $(seq 60); do curl -sf -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
done

# Playwright: the project's own copy if installed, else the npx cache (installs on first use).
PW=$(cd "$ROOT" && node -p 'require("path").dirname(require.resolve("playwright/package.json"))' 2>/dev/null || true)
if [ -z "$PW" ]; then
  npx -y playwright --version >/dev/null
  PW=$(dirname "$(find ~/.npm/_npx -path '*/node_modules/playwright/package.json' | head -1)")
fi
export PLAYWRIGHT_MODULE=$PW
: "${CHROMIUM:=$(command -v chromium-browser || command -v chromium || true)}"
export CHROMIUM

# Pages in FIGMA_CONFIG get the three-panel image instead of the plain comparison.
PAGES=("$@")
if [ -n "${FIGMA_CONFIG:-}" ]; then
  FIGMA_PAGES=" $(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).pages.map((p) => p.name).join(" "))' "$FIGMA_CONFIG") "
  PAGES=()
  for A in "$@"; do [[ "$FIGMA_PAGES" == *" ${A%%=*} "* ]] || PAGES+=("$A"); done
fi
if [ ${#PAGES[@]} -gt 0 ]; then
  node "$ROOT/scripts/evidence/compare.mjs" --old http://127.0.0.1:3011 --new http://127.0.0.1:3012 \
    --out "$OUT" --prefix "$PREFIX" "${PAGES[@]}"
fi
if [ -n "${FIGMA_CONFIG:-}" ]; then
  node "$ROOT/scripts/evidence/figma-compare.mjs" --old http://127.0.0.1:3011 --new http://127.0.0.1:3012 \
    --config "$FIGMA_CONFIG" --out "$OUT"
fi
