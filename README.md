# Makiling Botanic Garden — Website

Server-rendered Next.js 16 (App Router) site that embeds the Unity WebGL build of the garden
map and includes a Postgres-backed admin for inquiries, species &amp; plants, and site
content (FAQs, contact details).

## Run locally

Needs a local **Postgres** and a `DATABASE_URL`.

```bash
npm install
cp .env.example .env.local      # set DATABASE_URL (+ ADMIN_EMAIL/ADMIN_PASSWORD)
npm run db:migrate              # create tables
npm run db:seed                 # default FAQ/settings + first admin account
npm run dev                     # http://localhost:3000
```

The embedded map is served from `public/build/` (produced by the Unity project and copied
here). Without it, the iframe will be blank.

## Build / run

```bash
npm run build     # production build (output: "standalone")
npm start         # runs the Node server (needs DATABASE_URL)
```

## Admin

- `/admin/login` — sign in with the account seeded from `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
- `/admin` — dashboard (inquiry and species counts).
- `/admin/inquiries` — inbox: filter by status/topic, search, paginate.
- `/admin/inquiries/[id]` — view a message, set status (`new → read → replied → closed`),
  add an internal note, reply by email.
- `/admin/species` — add, edit, reorder, publish/hide, and delete plants; upload one photo
  each (stored under `public/uploads/`, on a volume in production).
- `/admin/settings` + `/admin/faqs` — contact/hours and FAQ content.

The public `/inquiries` and `/species` pages read their content from the database, so admin
edits appear without a redeploy.

Photos are uploaded through `POST /api/media` (admin-only) and saved to
`public/uploads/species/`. In production that directory is a Coolify volume, so uploads
survive redeploys — see `AGENTS.md`.

## Deploy

Live at **https://makilingbotanicgardens.com** — self-hosted Coolify container
(`Dockerfile` → Node + nginx) published on host port `3000`, behind a Cloudflare Tunnel.
A Postgres service provides the database; set `DATABASE_URL` in the app's environment.
Migrations and seeding run automatically when the container starts. Full deployment details
are in `AGENTS.md`.

Redeploy with `npm run deploy` — it triggers a Coolify build and waits for the result. It
deploys whatever is pushed to `origin/main`, so commit and push first (the script refuses to
run with unpushed commits).

## Notes

- The Unity build lives at `public/build/index.html` (+ `Build/`), served from the same
  origin as the page. nginx serves `/build/` and `/_next/static/` straight from disk.
- `public/build/index.html` contains a `<base href="/build/">` tag (not emitted by Unity).
  It keeps the build's relative asset paths working. **Re-add it after regenerating the
  Unity build.**
- The map iframe is attached lazily and asks the Unity page to fill the frame
  (see `app/MapEmbed.jsx`).
- The plan for the rest of the admin (species, rentals, nearby, bookings) is in
  `docs/ADMIN_PLAN.md`; live progress is in `docs/HANDOFF.md`.
