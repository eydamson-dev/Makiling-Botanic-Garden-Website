#!/bin/sh
# Container entrypoint: wait for Postgres, migrate, seed defaults, then run the
# Next.js server behind nginx.
set -e

if [ -n "$DATABASE_URL" ]; then
  attempt=0
  until node scripts/migrate.mjs; do
    attempt=$((attempt + 1))
    if [ "$attempt" -ge 30 ]; then
      echo "Database not reachable after $attempt attempts; aborting." >&2
      exit 1
    fi
    echo "Waiting for database... (attempt $attempt)"
    sleep 2
  done

  node scripts/seed.mjs || echo "seed step failed (continuing)"
else
  echo "DATABASE_URL not set; skipping migrations" >&2
fi

# Coolify/Docker inject HOSTNAME (and sometimes PORT). Force the values nginx
# proxies to — otherwise Next's standalone server binds to an unresolvable host
# and every proxied page returns 502 while static assets still serve.
HOSTNAME=0.0.0.0 PORT=3000 node server.js &
next_pid=$!

# Wait until the app answers before starting nginx, so a dead server fails the
# container loudly instead of serving 502s.
ready=0
attempt=0
while [ "$attempt" -lt 30 ]; do
  if node -e 'require("http").get({ host: "127.0.0.1", port: 3000, path: "/" }, (r) => { r.resume(); process.exit(0); }).on("error", () => process.exit(1));' 2>/dev/null; then
    ready=1
    break
  fi
  attempt=$((attempt + 1))
  sleep 1
done

if [ "$ready" != "1" ]; then
  echo "ERROR: Next.js server did not become ready on :3000" >&2
  kill "$next_pid" 2>/dev/null
  exit 1
fi

exec nginx -g 'daemon off;'
