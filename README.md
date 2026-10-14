# Makiling Botanic Garden — Website

Server-rendered Next.js 16 (App Router) site that embeds the Unity WebGL build of the garden
map and includes a Postgres-backed admin for inquiries, species &amp; plants, rentals, nearby
places, bookings, and site content (FAQs, contact details, email notifications).

## Run locally

Needs Node 20+ and a local **Postgres**.

```bash
npm install

# 1. Start a Postgres (any local instance works). For example, with Docker:
docker run -d --name mbg-pg \
  -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass -e POSTGRES_DB=mbg \
  -p 5432:5432 -v mbg-pgdata:/var/lib/postgresql/data postgres:17-alpine
# If host port 5432 is already taken, publish an offset instead (e.g. `-p 55432:5432`)
# and use that port in DATABASE_URL below. Reuse it later with `docker start mbg-pg`.

# 2. Configure the environment:
cp .env.example .env.local
#   set DATABASE_URL=postgres://mbg:mbgpass@localhost:5432/mbg
#   ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME seed the first admin account.

# 3. Create the tables and seed defaults (FAQ/settings, plants, rentals, places, admin):
set -a; . ./.env.local; set +a
npm run db:migrate
npm run db:seed

# 4. Start the app:
npm run dev                     # http://localhost:3000
```

**Env loading:** only `next dev` / `next start` read `.env.local` automatically. `db:migrate`
and `db:seed` are plain Node scripts, so export the file into the shell first (step 3) or
prefix each command with the variables.

**Ports:** the app uses **3000** and Postgres **5432** by default. If either is already taken
by another project, use a documented offset (e.g. app `3001`, Postgres `55432`) and say so.

`db:seed` is idempotent and only creates the admin account when it does not already exist —
changing `ADMIN_PASSWORD` later will **not** reset an existing account's password.

The embedded map is served from `public/build/` (produced by the Unity project and copied
here). Without it, the iframe will be blank.

## Build / run

```bash
npm run build     # production build (output: "standalone")
npm start         # runs the Node server (needs DATABASE_URL)
```

## Run with Docker Compose

`compose.yaml` runs the whole stack the way production does — Postgres plus the app image
(Next.js standalone behind nginx) — with migrations and seeding on container start.

```bash
docker compose up --build      # build + start, then open http://localhost:8080
docker compose down            # stop (add -v to also drop the DB + uploads volumes)
```

- The app is published on host **8080** so it does not collide with `npm run dev` on `3000`.
- It brings its **own** Postgres and volumes (`db-data`, `uploads`); it does **not** use your
  `.env.local` or the `mbg-pg` container.
- **Booking emails are captured by a bundled [Mailpit](https://mailpit.axllent.org) service** —
  open **http://localhost:8025** to read them. Compose wires `SMTP_*` at the Mailpit service, so
  the whole notification path (staff alert, visitor acknowledgement, status emails) works
  locally without a real mailbox.
- Override the DB/admin defaults with a `.env` file next to `compose.yaml` — compose reads
  `.env`, **not** `.env.local` (e.g. `ADMIN_PASSWORD=...`).

## Email notifications (booking)

Booking notifications are sent **from MBG's own mailbox over SMTP** — no mail service to host.
Configure them in the admin at **`/admin/settings/email`** (stored in the database, so edits
apply with no redeploy):

1. Turn on **Send email notifications**.
2. **Gmail:** enable 2-Step Verification on the account, create an **App password**
   (Google Account → Security → App passwords), then set host `smtp.gmail.com`, port `465`,
   secure on, the mailbox address as the SMTP user, and paste the **app password** (it is a
   16-character code, *not* the account password).
3. Set **Booking notifications go to** (defaults to the From address) and use **Send test
   email** — it signs in first, so a wrong app password shows Google's own error.

What goes out: a new request notifies the office (reply goes to the visitor) and/or
acknowledges the visitor; setting a booking to **Confirmed** or **Cancelled** emails the
visitor. Each is a toggle on the page. **A booking is never lost to a mail failure** — sends are
time-bounded, errors are logged with the booking reference, and the request is always stored.

Notes:

- The app password is **encrypted at rest** (AES-256-GCM) with a key derived from
  `SETTINGS_SECRET`. That variable must be set in the app environment before a password can be
  saved; rotating it means re-entering the app password.
- `SMTP_*` environment variables are only a **fallback** for local development (used when
  nothing is saved in the admin); see `.env.example`.
- For local capture without compose: `docker run -d --name mbg-mailpit -e
  MP_SMTP_AUTH_ACCEPT_ANY=true -e MP_SMTP_AUTH_ALLOW_INSECURE=true -p 1025:1025 -p 8025:8025
  axllent/mailpit:v1.31.5`, then set `SMTP_HOST=127.0.0.1 SMTP_PORT=1025 SMTP_SECURE=0
  SMTP_USER=mbg@example.com SMTP_PASSWORD=mailpit` in `.env.local`.

## Admin

- `/admin/login` — sign in with the account seeded from `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
- `/admin` — dashboard (inquiry, species, rental and place counts).
- `/admin/inquiries` — inbox: filter by status/topic, search, paginate.
- `/admin/inquiries/[id]` — view a message, set status (`new → read → replied → closed`),
  add an internal note, reply by email.
- `/admin/species` — add, edit, reorder, publish/hide, and delete plants; upload one photo
  each (stored under `public/uploads/`, on a volume in production).
- `/admin/rentals` — CRUD for rentals (venue/equipment/service) with a photo gallery.
- `/admin/nearby` — CRUD for nearby places with a photo gallery.
- `/admin/bookings` — booking requests (list, detail, status `new → confirmed → completed /
  cancelled`, internal note, reply).
- `/admin/bookings/settings` — what visitors can choose: visit types (name, description,
  min/max guests), time slots, closed weekdays, and blocked dates.
- `/admin/settings` + `/admin/faqs` — contact/hours and FAQ content.
- `/admin/settings/email` — SMTP transport + which booking emails go out, with **Send test
  email** (see *Email notifications* above).

The public `/inquiries`, `/species`, `/rentals`, `/nearby` and `/book` pages read their content
from the database, so admin edits appear without a redeploy.

Photos are uploaded through `POST /api/media` (admin-only) and saved under
`public/uploads/<folder>/` (`species` for plants, `rentals` and `nearby` for galleries;
`app/PhotoCarousel.jsx` shows a card's gallery in a lightbox). In production that directory is a
Coolify volume, so uploads survive redeploys — see `AGENTS.md`.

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
- The plan for the rest of the admin (bookings) is in
  `docs/ADMIN_PLAN.md`; live progress is in `docs/HANDOFF.md`.
