<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Makiling Botanic Garden — Website

Server-rendered Next.js 16 (App Router) site with a **Postgres-backed admin** (plants, map, FAQs, contact settings),
plus the 3D garden map at `/map` (Three.js). `README.md` has run/build notes;
`docs/HANDOFF.md` tracks live progress; `docs/ADMIN_PLAN.md` is the admin/back-end plan;
`docs/MAP2_PLAN.md` is the history of the retired `/map2` map; `docs/redesign/R1-map-3d.md`
is the 3D map plan; `docs/PAGES_SPEC.md` maps pages to their Figma designs;
`docs/ANALYTICS_PLAN.md` is the GA4 analytics master plan (milestones A1–A3, plans in `docs/analytics/`).

## Commands

- `npm run dev` — dev server on :3000. Needs `DATABASE_URL` (see below).
- `npm run build` — production build (`output: "standalone"`); `npm start` runs it.
  This is the verification step: there is **no lint, test, or typecheck script**.
- `npm run db:migrate` — apply pending migrations (`db/migrations.mjs`).
- `npm run db:seed` — seed default FAQ/site settings and, if `ADMIN_EMAIL`/`ADMIN_PASSWORD`
  are set, the first admin account. Idempotent; runs on every container start. Plants (with
  hotspots and photos) are seeded **only into an empty `species` table**, so admin edits and
  deletions stick.
- `npm run db:reset-content -- --yes` — empties every content table (plants, places, photos, FAQs,
  legacy rental/booking tables; keeps users, sessions, settings) so the next `db:seed` refills
  them. Without `--yes` it prints what it would empty and exits 1.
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
  `/admin/settings` (contact/hours, the **booking form URL** that drives every "Book Now" CTA, and the **GA4 Measurement ID**)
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
- **Analytics (GA4):** `docs/ANALYTICS_PLAN.md`, plans in `docs/analytics/`. The Measurement ID is
  the `ga_measurement_id` setting (blank = off), validated on save and again in
  `getAnalyticsConfig()` (`lib/content.js`). `<SiteAnalytics>` (`app/SiteAnalytics.jsx`) is mounted
  per public page, never in the root layout or `/admin`; it shows the opt-in banner
  (`ConsentBanner`), the privacy dialog (`PrivacyDialog`) and the Cookie settings pill, and loads
  gtag only after Accept (`lib/consent.js`, choice in `localStorage` `mbg_consent`). Events go
  through `track()` in `lib/analytics.js` (no-op without consent); add new events there and in
  the plan's *Events* table, and register their parameters in GA4 (Admin → Settings help).
  `/privacy` 308-redirects to `/`.
- **Default plant photos:** the 88 seeded photos live in `public/images/plants/<slug>-<n>.webp`
  (committed, not LFS, not the uploads volume); credits are in each plant's References.
  `scripts/assets/fetch-plant-photos.mjs` + `apply-plant-photos.mjs` build them (C1 T4); Apitong and the
  Philippine Tree Fern come from iNaturalist (`add-inat-photos.mjs`, CC0/CC BY only).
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

## Explore Map (`/map`, Three.js)

The public map is a top-down 3D garden at **`/map`** (R1, `docs/redesign/R1-map-3d.md`). `/map2`
308-redirects to it; the Unity build and the PixiJS map are retired (history:
`docs/MAP2_PLAN.md`, the Unity repo `github.com/eydamson-dev/Makiling-Botanic-Garden-Map`).

- **Assets:** `public/models/map/garden.glb` (Draco geometry, WebP textures) and
  `public/images/map/garden-topdown.webp` (orthographic render of the same frame: loading and
  no-WebGL poster, admin placement backdrop) are built from `assets/source/map.glb` by
  `scripts/assets/build-assets.sh` (Blender ≥ 5.2 + ImageMagick 7 on a workstation; outputs are
  committed). The script also renders the Landing picture `public/images/home/landing-map.webp`
  and exports the sample plant models into `public/models/plants/`. Re-run it after changing a
  source file.
- **Frame:** glTF X −7.2…7.2, Z −8…8. Places store normalized `map_x`/`map_y` (0…1):
  `X = map_x × 14.4 − 7.2`, `Z = map_y × 16 − 8`; the top-down image maps 1:1.
- **Page:** `app/map/page.jsx` (server) → `MapExplorer` (state) → `GardenMap` (stage, poster,
  DOM markers, zoom pill, hover card) → `GardenScene` (R3F canvas and camera, loaded with
  `next/dynamic` only when `webgl2` exists). Markers are DOM buttons projected every frame.
  `PlantPreview` and the Species pop-up use `app/ModelViewer.jsx`.
- **Data:** `getMapPage()` in `lib/species.js`. Places are `map2_stations` rows with a unique
  `number` (migration `0010_places`); a plant is at one place at most
  (`map2_station_species.species_id` is unique); `is_featured` picks the hover-card plant.
- **Admin:** Map & Plants → **Places** (`/admin/map/stations*`): number, name, top-down
  placement picker, plants (ticking a plant from another place moves it), featured plant. The
  plant form has one **Place** select.
- **3D models:** `public/models/plants/` (samples), `public/models/map2/` (older, still
  referenced by plants) and admin uploads in `/uploads/models/`. The Draco decoder is in
  `public/draco/`; its `.wasm` is a Git LFS object and the Dockerfile fails fast on a pointer.
- **Curved title:** `public/images/map/titles/explore.svg` is a Figma export with outlined ITC
  Flora; a font swap re-exports it.

## Deployment (Coolify)

Live at **https://makilingbotanicgardens.com**. The container listens on port 80 (nginx),
which reverse-proxies to the Next server on `:3000` and serves `/_next/static/` and `/uploads/`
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
- The Dockerfile fails fast with a clear message if the Draco decoder
  (`public/draco/draco_decoder.wasm`) is a Git LFS pointer.

## Design fidelity (required)

The Figma file **"INITIAL \"MBG\" WEBSITE"** (`rMr6PAgg6ZPWsDdQwbPGgk`) is the design source of
truth. The live design is section **`546:225` "RESULT"** on the **"UPDATED HIFRAME [w/ prototype]"**
canvas (`267:179`); see **`docs/REDESIGN_PLAN.md`** (*Source of truth*) for the page/node map,
decisions and accepted deviations. `docs/REBRAND_PLAN.md` (the pre-RESULT rebrand) and
`docs/PAGES_SPEC.md` (the legacy **"HI-FRAME"** canvas `85:2`) are history — do not build new
work against them.

**After implementing or changing any page or shared component that has a Figma design, run the
`figma-fidelity` subagent before reporting the work done.** It is a read-only auditor
(`.opencode/agents/figma-fidelity.md`) that compares the implemented page against the Figma
frame — structure, copy, colors, font sizes/weights, spacing, states — and reports mismatches
with file:line references.

- Resolve every `MISMATCH` / `PARTIAL` finding, or record it as an accepted deviation in
  `docs/REDESIGN_PLAN.md` → *Accepted deviations* with a reason.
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
  - **Page without a Figma frame** (e.g. an admin page, or a breakpoint Figma doesn't
    draw): the two-panel image `<task-dir>/<task>-<name>-compare.jpg`, e.g.
    `r0/t4/t4-about-compare.jpg`. `compare.sh` makes it for every page not in `FIGMA_CONFIG`.
  - **Nothing to show on screen:** record the before/after command output in
    `<task>-<topic>-compare.md` instead.
- **Do not merge.** The PR is the hand-off for the user's manual verification.
- **Large multi-milestone work** follows a **master plan** (`docs/<NAME>_PLAN.md`) with a
  *How to use this plan* / *Workflow* section, a *Progress* table and per-milestone scope. Plan
  each milestone in one session with **`/plan-milestone <master plan> <milestone>`**
  (`.claude/skills/plan-milestone/SKILL.md`; e.g. `/plan-milestone docs/ANALYTICS_PLAN.md A1`),
  which writes a detailed plan for approval; then build it in one new session per task, using the
  model and start prompt from that plan's *Progress* table. Milestones branch from a **parent
  (integration) branch** named in the master plan (`feat/redesign`, shipped 2026-12-07 via PR
  #31; `feat/analytics`), and their PRs target it, **squash-merged**, so production
  (push-to-deploy on `main`) never shows half-finished work. Keep the parent current by merging
  `main` into it (no rebase); it reaches `main` in one final PR merged with a **merge commit**.
  Single-feature PRs target `main`.
- After the user verifies, they will tell you to **merge and commit** to `main`, and
  **optionally push to production**. Only then merge/commit/deploy.
- Never force-push or rewrite history. Never commit secrets (`git` ignores `.env*`; ship
  `.env.example` instead).
