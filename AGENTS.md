<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Makiling Botanic Garden — Website

Server-rendered Next.js 16 (App Router) site with a **Postgres-backed admin** (inquiries),
plus the embedded Unity WebGL garden map. `README.md` has run/build notes;
`docs/HANDOFF.md` tracks live progress; `docs/ADMIN_PLAN.md` is the admin/back-end plan;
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
  its own DB and volumes, not `.env.local`. It also runs **Mailpit** for booking-email capture
  (SMTP `1025`, UI **http://localhost:8025**).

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
- **Admin UI:** `/admin` (dashboard), `/admin/inquiries` (inbox with filter/search/paging),
  `/admin/inquiries/[id]` (detail, status `new→read→replied→closed`, internal note, reply),
  `/admin/species` (+ `/new`, `/[id]`) for plant CRUD, `/admin/rentals` (+ `/new`, `/[id]`) for
  rental CRUD with a photo gallery, `/admin/nearby` (+ `/new`, `/[id]`) for nearby-place CRUD with
  a photo gallery, `/admin/bookings` (+ `/[id]`, `/settings`) for booking requests and the
  bookable config (visit types, time slots, blocked dates, closed weekdays), and
  `/admin/settings` + `/admin/faqs` + `/admin/settings/email` (SMTP transport + which booking
  emails go out, with Send test email).
- **Public API:** `POST /api/inquiries`; `POST /api/bookings` (server-validated, re-checking the
  schedule rules and generating a `MBG-xxxx` reference). Server-side validation lives in
  `lib/validation.js`; `lib/bookings.js` owns the schedule/config and calls the mail hooks in
  `lib/email.js` (`notifyBooking()`, `notifyBookingStatus()`). The public
  `/inquiries`, `/species`, `/rentals`, `/nearby` and `/book` pages are dynamic and read from the
  database.
- **Booking email (F6):** SMTP settings live in `site_settings` under `mail_*` keys
  (`lib/mail-settings.js`), edited at `/admin/settings/email`; the app password is
  AES-256-GCM-encrypted (`lib/mail-secrets.js`) with a key derived from **`SETTINGS_SECRET`**.
  Sending goes through `lib/mailer.js` (nodemailer; declared in `next.config.mjs` →
  `serverExternalPackages`, and traced into `.next/standalone/node_modules`). Resolution order:
  **database (enabled + complete) → `SMTP_*` env → log-only**. `mail_*` keys are deliberately
  **not** in `DEFAULT_SETTINGS`, so the public `getSiteSettings()` path can never carry them.
  Every send is bounded and never fails a booking; local testing uses Mailpit (see README and
  `compose.yaml`).
- **Uploads:** admin-only `POST /api/media` (`lib/media.js`, `savePhoto(file, folder)`) saves
  images under `public/uploads/<folder>/` with random names — `species/` (one photo per plant),
  `rentals/` and `nearby/` (an ordered gallery per item; the card shows the first and a lightbox
  carousel, `app/PhotoCarousel.jsx`, shows the rest). The public `/species`, `/rentals` and
  `/nearby` pages read from `lib/species.js` / `lib/rentals.js` / `lib/nearby.js` (published only,
  display order) with shipped fallbacks. In production `public/uploads/` is a **Coolify volume**
  (5 GB) so files survive redeploys; nginx serves `/uploads/` from disk
  (`location ^~ /uploads/`). Keep that block in sync if the path changes.
- **Env vars** (`.env.example`): `DATABASE_URL`; for first-run seeding `ADMIN_EMAIL`,
  `ADMIN_PASSWORD`, `ADMIN_NAME`. Booking email (optional): `SETTINGS_SECRET` (**required** to
  store an app password — encrypts it at rest), `SMTP_HOST`/`SMTP_PORT`/`SMTP_SECURE`/
  `SMTP_USER`/`SMTP_PASSWORD`/`MAIL_FROM`/`MAIL_NOTIFY_EMAIL` (development fallback only — the
  admin page is the source of truth), `SMTP_ALLOW_INSECURE` (local capture tools), `SITE_URL`
  (absolute URL used in emails). Never commit `.env*`.
- Migrations and seeding run on container start via `scripts/start.sh`. F6 added **no**
  migration — mail settings reuse `site_settings` (`key`/`value`).

## Routing

Routes are served by Next; there is no static `.html` fallback any more. Local dev uses
`next dev`; the container runs nginx in front of the Next server (see Deployment).

- `jsconfig.json` defines the `@/*` alias, but existing code uses **relative imports** — keep
  matching the surrounding style.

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
- **Media volume:** add a **Coolify volume (5 GB) mounted at `/app/public/uploads`** so
  species photos survive redeploys. It is app-scoped (a Docker named volume), not shared
  between Coolify projects. Without it, uploads are written to the container and lost on the
  next deploy. `public/uploads/` is git-ignored and created automatically on first upload.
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
- **Inquiries and bookings** both submit to the backend and are handled in `/admin`; booking
  notifications go out by email once configured (see *Booking email (F6)* above). Other forms
  (if added) stay client-side UI-only until their own milestone — see `docs/ADMIN_PLAN.md`.

## Git workflow (required)

- **One branch per feature** — create `feat/<name>` when starting a feature.
- When the feature is implemented, tested and self-verified, **commit to the feature branch,
  push it, and open a PR** that contains:
  - a short description of what changed and why,
  - **test steps** the user can follow to verify manually,
  - **test evidence** — automated checks run plus screenshots/notes. Embed the screenshots
    **inline in the PR body** (not just linked). Put the source files in `docs/evidence/`; the
    repo is **private**, so GitHub does **not** render committed/raw image URLs in a PR. Publish
    them as release assets and embed those URLs, e.g.
    `gh release create pr-<n>-evidence docs/evidence/*.png --prerelease --target <branch>`, then
    reference the `releases/download/...` URLs in the PR body.
- **Do not merge.** The PR is the hand-off for the user's manual verification.
- After the user verifies, they will tell you to **merge and commit** to `main`, and
  **optionally push to production**. Only then merge/commit/deploy.
- Never force-push or rewrite history. Never commit secrets (`git` ignores `.env*`; ship
  `.env.example` instead).
