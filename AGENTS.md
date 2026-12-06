<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Makiling Botanic Garden — Website

Server-rendered Next.js 16 (App Router) site with a **Postgres-backed admin** (plants, map, FAQs, contact settings),
plus the embedded Unity WebGL garden map. `README.md` has run/build notes;
`docs/HANDOFF.md` tracks live progress; `docs/ADMIN_PLAN.md` is the admin/back-end plan;
`docs/MAP2_PLAN.md` is the planned PixiJS `/map2` map + Three.js species viewer;
`docs/PAGES_SPEC.md` maps pages to their Figma designs.

## Commands

- `npm run dev` — dev server on :3000. Needs `DATABASE_URL` (see below).
- `npm run build` — production build (`output: "standalone"`); `npm start` runs it.
  This is the verification step: there is **no lint, test, or typecheck script**.
- `npm run db:migrate` — apply pending migrations (`db/migrations.mjs`).
- `npm run db:seed` — seed default FAQ/site settings and, if `ADMIN_EMAIL`/`ADMIN_PASSWORD`
  are set, the first admin account. Idempotent; runs on every container start.
- `npm run deploy` — triggers a Coolify deploy (see Deployment).
- `docker compose up --build` — optional local **full stack** (Postgres + the production app
  image behind nginx, migrations/seed on start) on **:8080**; see `compose.yaml` / README. Uses
  its own DB and volumes, not `.env.local`.

`next build` fetches Inter via `next/font/google`, so builds need outbound network.

## Server, database, admin (replaces the old static export)

`next.config.mjs` sets `output: "standalone"`; the app runs as a Node server behind nginx.
Route handlers, Server Actions, `proxy.js`, and request-time rendering are all available.

- **Database:** Postgres, reached via `DATABASE_URL`. Migrations are in `db/migrations.mjs`
  (plain SQL, run in transactions and tracked in `_migrations`); `lib/db.js` holds the
  `postgres` client. Defaults for admin-owned content live in `db/content-defaults.mjs` and
  are used as a fallback if the database is unreachable.
- **Auth:** cookie sessions stored in `sessions`, verified against `users` (`lib/auth.js`).
  `/admin` is gated optimistically by `proxy.js` (Next 16 replaced `middleware` with `proxy`)
  and securely by `requireUser()` next to each page's data.
- **Admin UI:** `/admin` (dashboard with plant counts),
  `/admin/map` — the merged **Map & Plants** section with `Stations` and `Plants` tabs:
  `/admin/map/stations` (+ `/new`, `/[id]`) and `/admin/map/plants` (+ `/new`, `/[id]`) — and
  `/admin/settings` (contact/hours + the **booking form URL** that drives every "Book Now" CTA)
  + `/admin/faqs`. Every mutating admin form announces its outcome through a toast
  (`app/admin/AdminToast.jsx`: `SaveToast` for `useActionState` forms, `FlashToast` for a
  `?notice=` code passed by redirecting actions); per-field validation errors stay inline.
  **An action that deletes the row rendering its own toast must report via a redirect** — the
  row unmounts first and the toast would never appear. Old `/admin/species*` and
  `/admin/map2-stations*` URLs 308-redirect to the new section. `/admin/inquiries*`
  308-redirects to `/admin` (the inquiry inbox was removed in R5).
- **Public pages:** there is no public write API (R5 removed the inquiry form,
  `POST /api/inquiries` and, in migration `0008_faq_redesign`, the `inquiries` table). The public
  `/`, `/about`, `/map`, `/faq` and `/species` pages are dynamic and
  read their content from the database. `/dos-and-donts` and `/inquiries` 308-redirect to
  `/faq` (R0) via `next.config.mjs`.
- **Booking (M2):** there is no in-app booking form. Every "Book Now" CTA opens an
  **admin-editable external form URL** (`booking_url`, a `site_settings` key, in a new tab)
  and falls back to `/faq` when unset. See `docs/REBRAND_PLAN.md`.
- **Uploads:** admin-only `POST /api/media` (`lib/media.js`, `savePhoto(file, folder)`) saves
  images under `public/uploads/species/` with random names (a gallery of up to 12 photos per plant in `species_photos`, migration `0009`; the first is the cover). The public
  `/species` page reads `getSpeciesPage()` in `lib/species.js` (every published plant; areas
  are published `map2_stations`; the plant pop-up is `app/species/PlantDetails.jsx`) with shipped
  fallbacks. In production `public/uploads/` is a **Coolify volume**
  (5 GB) so files survive redeploys; nginx serves `/uploads/` from disk
  (`location ^~ /uploads/`). Keep that block in sync if the path changes.
- **Env vars** (`.env.example`): `DATABASE_URL`; for first-run seeding `ADMIN_EMAIL`,
  `ADMIN_PASSWORD`, `ADMIN_NAME`. Never commit `.env*`.
- Migrations and seeding run on container start via `scripts/start.sh`.

## Routing

Routes are served by Next; there is no static `.html` fallback any more. Local dev uses
`next dev`; the container runs nginx in front of the Next server (see Deployment).

- `jsconfig.json` defines the `@/*` alias, but existing code uses **relative imports** — keep
  matching the surrounding style.

## Map2 (`/map2`, PixiJS + Three.js)

A second, web-native map ships at **`/map2`** — now the public **Explore Map** target —
alongside the Unity `/map`, which remains directly accessible.
See `docs/MAP2_PLAN.md` for the plan and history.

- **Map:** PixiJS renders `/public/images/map2/map.webp` (the Unity station-map artwork);
  station pins/labels are React DOM buttons positioned from normalized coordinates, so they are
  keyboard-accessible. Pan/zoom is implemented in `app/map2/GardenMap.jsx` (no viewport library).
- **Station popup:** `app/map2/StationCard.jsx` (Figma `362:321`) lists linked species and opens
  the profile. The profile (`SpeciesProfile.jsx` → `ModelViewer.jsx`, Figma `329:1431`) is
  dynamically imported (Three.js + R3F) only when requested. Hotspots are DOM buttons projected
  from model space each frame.
- **Species pop-up:** `/species` opens `app/species/PlantDetails.jsx` (RESULT `648:6114`),
  which lazy-loads `ModelViewer` for plants with a model. `/map2` keeps `SpeciesProfile.jsx`.
- **3D assets:** `public/models/map2/*.glb` (Draco-compressed, WebP textures, ≤15 MB),
  `*-poster.webp` fallbacks, and the Draco decoder in `public/draco/`. Export script lives
  outside the repo (Blender headless); models are normalized to 1 unit with their base at y=0.
  Admin model uploads go to the persisted `/uploads/models/` volume.
- **Data:** migration `0006_map2` (`map2_stations`, `map2_station_species`, `map2_hotspots`,
  species profile/model columns). `lib/map2.js` holds public payload shaping + admin CRUD; the
  five seeded stations are in `db/content-defaults.mjs` and created by `scripts/seed.mjs`.
- **Admin:** the merged **Map & Plants** section at `/admin/map` — `Stations`
  (`/admin/map/stations`, + `/new`, `/[id]`) with a visual placement picker and a searchable
  plant picker; `Plants` (`/admin/map/plants`, + `/new`, `/[id]`) with the plant profile, model,
  hotspots and a reverse "Stations" picker. Stations never own 3D models. Old
  `/admin/map2-stations*` and `/admin/species*` URLs 308-redirect here.
- **Navigation:** the nav/footer “Explore Map” and “Directions” links and the Home map CTAs
  point to `/map2`. `/map` still serves the Unity build at its own URL.

## Unity map (Git LFS)

The Unity build is produced in a **separate repo** and copied into `public/build/`; it is
not built here.

- `public/build/Build/WebGL.wasm` (~36 MB uncompressed) and `WebGL.data` are Git LFS objects
  (`.gitattributes`). A clone/builder without LFS ships ~130-byte pointer files and a
  blank map.
- `public/build/index.html` is generated output with a **hand-added `<base href="/build/">`**.
  It pins the build's relative asset paths. **Re-add it after regenerating the Unity build.**
- `app/MapEmbed.jsx` lazily attaches `/build/index.html` in a same-origin iframe and injects
  CSS so the Unity canvas fills the frame with no chrome.
- nginx serves `/build/` (and `/_next/static/`) from disk with `gzip_static`; keep those
  `location` blocks in `nginx.conf` in sync if the build layout changes.

## Related Unity project

The map is built in a separate repo, `github.com/eydamson-dev/Makiling-Botanic-Garden-Map`
(locally a sibling: `../Makiling Botanic Garden Map`). It has its own `AGENTS.md`,
`docs/TECHNICAL_SPEC.md`, `docs/PLAN.md`, and `docs/HANDOFF.md` — consult those for map
internals instead of working from this repo's copy.

- Unity `6000.6.4f1` (URP + Input System); scene `Assets/Scenes/map.unity`; Web build
  profiles in `Assets/Settings/Build Profiles/`.
- A map update is built to the Unity repo's `Builds/WebGL/`, then copied into this repo's
  `public/build/` and the `<base href="/build/">` is re-added (see above). There is no
  automated copy step.
- Plant data is local `PlantDefinition` ScriptableObjects in the map repo; it is **not**
  managed by this site's admin yet (deferred — see `docs/ADMIN_PLAN.md`).
- URP post-processing is **disabled** on the map camera: it breaks WebGL rendering
  (shader stripping). Don't re-enable it without re-testing in a browser.

## Deployment (Coolify)

Live at **https://makilingbotanicgardens.com**. The container listens on port 80 (nginx),
which reverse-proxies to the Next server on `:3000` and serves `/build/` and `/_next/static/`
from disk. Coolify publishes host port **3000**, and a Cloudflare Tunnel (the `cloudflared`
container on the Proxmox host) routes the public hostname to that host port. The tunnel
targets the host port directly, **not** Coolify's Traefik proxy, which forces HTTPS and would
loop against the tunnel's HTTP origin.

- `Dockerfile` is multi-stage (node build → `node:24-slim` + nginx). The runner copies the
  standalone server, static assets, `public/`, `db/`, `scripts/`, and the `postgres`/`bcryptjs`
  packages the migrate/seed scripts import directly.
- **Postgres:** create a Coolify Postgres service and set `DATABASE_URL` in the app's env
  (plus `ADMIN_EMAIL`/`ADMIN_PASSWORD` for the first deploy). `scripts/start.sh` waits for
  the database, migrates, seeds, then starts Next + nginx.
- **Media volume:** a **Coolify volume (5 GB) mounted at `/app/public/uploads`** keeps uploads
  across redeploys. It is app-scoped (a Docker named volume), not shared between Coolify
  projects. The app now has `mbg-uploads` attached at that path (2026-10-26); keep it attached.
  Without it, uploads are written to the container and lost on the next deploy. `public/uploads/`
  is git-ignored and created automatically on first upload.
- **nginx must forward the client's `Host` including port** (`proxy_set_header Host $http_host`)
  and set `X-Forwarded-Host`. Next 16 validates Server Action requests by comparing `Host`
  with `Origin`; a stripped port breaks admin login with "Invalid Server Actions request".
- **The container must bind Next to `0.0.0.0`.** Coolify/Docker inject `HOSTNAME`, and Next's
  standalone `server.js` binds to `process.env.HOSTNAME || "0.0.0.0"`; a runtime `HOSTNAME`
  makes it listen on an unreachable interface, so every proxied page returns **502** while
  static assets still serve. `scripts/start.sh` forces `HOSTNAME=0.0.0.0 PORT=3000` and waits
  for the app to answer before starting nginx.
- Coolify: project **Makiling Botanic Garden**, app **makiling-botanic-garden-website**
  (`h8nc00illlc0twufjfgve7cn`), Build Pack **Dockerfile**, `ports_exposes 80`,
  `ports_mappings 3000:80`, Git LFS enabled, repo access via an SSH deploy key.
  Redeploy with `npm run deploy` (`scripts/deploy.mjs`): it triggers a Coolify build and
  waits for the result, refuses to run with unpushed commits, and does not commit/push.
- **Push-to-deploy:** pushing to `main` deploys automatically via
  `.github/workflows/deploy.yml` (GitHub Actions → Coolify deploy API for the app UUID
  above, using the `COOLIFY_URL` + `COOLIFY_TOKEN` repository secrets). Coolify's
  **Auto deploy** is **Manual** so the workflow is the single trigger; `npm run deploy`
  remains a manual fallback.
- Keep Coolify's force-HTTPS **off** (app `is_force_https_enabled=false`, server proxy
  `redirect_enabled=false`); re-enabling either breaks the tunnel with a redirect loop.
- The Dockerfile fails fast with a clear message if the Unity binaries are LFS pointers.

## Design fidelity (required)

The Figma file **"INITIAL \"MBG\" WEBSITE"** (`rMr6PAgg6ZPWsDdQwbPGgk`) is the design source of
truth. The current canvas is **"UPDATED HIFRAME [w/ prototype]"** (`267:179`); see
**`docs/REBRAND_PLAN.md`** for the page/node map, decisions and milestones. The legacy
**"HI-FRAME"** canvas (`85:2`) and its page spec are kept in `docs/PAGES_SPEC.md` as the
historical reference for the pre-rebrand build — do not build new work against it.

**After implementing or changing any page or shared component that has a Figma design, run the
`figma-fidelity` subagent before reporting the work done.** It is a read-only auditor
(`.opencode/agents/figma-fidelity.md`) that compares the implemented page against the Figma
frame — structure, copy, colors, font sizes/weights, spacing, states — and reports mismatches
with file:line references.

- Resolve every `MISMATCH` / `PARTIAL` finding, or record it as an accepted deviation in
  `docs/REBRAND_PLAN.md` (or `docs/PAGES_SPEC.md` for legacy pages) with a reason.
- Do not treat documented decisions (visible placeholders, non-navigating species cards,
  deferred pages, the external booking link) as failures.
- The admin pages (`/admin/*`) have no Figma design and are **out of scope** for this audit.

## Conventions

- **Use the standard local ports** in commands, docs, and instructions: the app on **`:3000`**
  (`npm run dev` / `npm start`) and Postgres on **`:5432`**. Don't silently invent ports; if a
  port is genuinely occupied, say so explicitly and use a documented offset.
- The nav links all resolve now; do not add inert links or new pages unprompted.
- There is **no contact form**: `/faq` lists MBG's contact details (`site_settings`). **Booking** is an external
  form link (see *Booking (M2)* above), not an in-app form. Other forms (if added) stay
  client-side UI-only until their own milestone — see `docs/ADMIN_PLAN.md`.
- Display face: ITC Flora via `next/font/local` (`app/layout.jsx`, `--font-flora`); source
  assets live in `assets/source/` (Git LFS).

## Git workflow (required)

- **One branch per feature** — create `feat/<name>` when starting a feature.
- When the feature is implemented, tested and self-verified, **commit to the feature branch,
  push it, and open a PR** that contains:
  - a short description of what changed and why,
  - **test steps** the user can follow to verify manually,
  - **test evidence** — automated checks run plus screenshots/notes. Embed the screenshots
    **inline in the PR body** (not just linked). Put the source files in
    `docs/evidence/<milestone>/<task>/` (e.g. `docs/evidence/r0/t4/`); the
    repo is **private**, so GitHub does **not** render committed/raw image URLs in a PR. Publish
    them as release assets and embed those URLs, e.g.
    `gh release create pr-<n>-evidence docs/evidence/<milestone>/*/*.{png,jpg} --prerelease --target <branch>`,
    then reference the `releases/download/...` URLs in the PR body.
- **Evidence layout:** one folder per milestone or feature under `docs/evidence/`, and inside it
  one folder per task (`r0/t1/`, `r0/t2/` …); never loose files in `docs/evidence/` or the
  milestone folder. Evidence for the whole milestone (final comparisons, extra breakpoints,
  states) goes in the folder of the task that produces it (the docs/PR task). A shot of the
  starting point taken before any code change goes in `<milestone>/baseline/`. Every file name
  starts with its task (`t4-about-compare.jpg`), because release assets have no folders and
  names must stay unique. Evidence from before this layout (2026-12-05) is in
  `docs/evidence/archive/`.
- **Old vs new, per task:** every task that changes a page gets an old-vs-new image at 1440
  wide, made by `scripts/evidence/compare.sh <old-ref> <new-ref> <task-dir> <task>
  <name>=<route>[,<new-route>] …` (old ref = the commit before the task, new ref = the task's
  commit; needs a throwaway seeded `DATABASE_URL`; serves on `:3011`/`:3012`).
  - **Page with a Figma design (from R0 T5 on):** one three-panel **Old | New | Figma** image
    with the task's changes in numbered boxes, everything else lightly dimmed (still readable,
    so side effects show), and a legend (what was there, what was built, what Figma has, and
    any deviation). Export the page frames at 1× with the Figma MCP into
    `<task-dir>/figma-src/` (JPEG), describe the regions and legend in
    `<task-dir>/<task>-figma.json`, and run `compare.sh` with `FIGMA_CONFIG=<that file>`. It
    writes `<task>-<name>-figma.jpg`; the format is in `scripts/evidence/figma-compare.mjs`,
    and `r0/t5/` is the example. These pages get **no** separate two-panel image (decided
    2026-12-06: it duplicated the Old and New panels).
  - **Page without a Figma frame** (e.g. the Unity `/map`, or a breakpoint Figma doesn't
    draw): the two-panel image `<task-dir>/<task>-<name>-compare.jpg`, e.g.
    `r0/t4/t4-about-compare.jpg`. `compare.sh` makes it for every page not in `FIGMA_CONFIG`.
  - **Nothing to show on screen:** record the before/after command output in
    `<task>-<topic>-compare.md` instead.
- **Do not merge.** The PR is the hand-off for the user's manual verification.
- **Exception — the RESULT redesign (`docs/REDESIGN_PLAN.md`):** milestones branch from the
  integration branch **`feat/redesign`** and their PRs target it, not `main`, so production
  (push-to-deploy on `main`) never shows a half-finished redesign. Keep `feat/redesign` current
  by merging `main` into it (no rebase). It reaches `main` in one final PR, merged with a
  **merge commit** so the milestone history survives. **Each milestone is planned in one session and built in
  one new session per task: read `docs/REDESIGN_PLAN.md` → *Workflow* first. The planning session
  writes the milestone's detailed plan in `docs/redesign/` and gets the owner's approval before
  any code; each task session uses the model and start prompt from the plan's *Progress* table and
  reads only its task's Read: line.**
- After the user verifies, they will tell you to **merge and commit** to `main`, and
  **optionally push to production**. Only then merge/commit/deploy.
- Never force-push or rewrite history. Never commit secrets (`git` ignores `.env*`; ship
  `.env.example` instead).
