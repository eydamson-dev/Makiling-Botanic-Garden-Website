# MBG Website — Admin & Backend Plan

- **Status:** F0 (platform) + F1 (inquiries) + F1b (FAQ/contact editor) + **F2 (species &
  plants)** + **F3 (rentals)** + **F4 (nearby)** + **F5 (bookings)** **implemented**
  (2026-10-13), plus **F6 (booking email notifications)** merged and deployed 2026-10-14.
  Remaining work is the deferred extras below. **(F3–F6 have since been removed by the
  rebrand — see the banners below.)**
- **Companion documents:** `HANDOFF.md` (live progress), `PAGES_SPEC.md` (page designs),
  `README.md` / `AGENTS.md` (build + deployment).
- **Agreed:** 2026-10-10, with the user.

> **Update 2026-10-24 (rebrand R2/M1).** **F3 (rentals)** and **F4 (nearby)** were removed from
> the site: the UPDATED HI-FRAME canvas drops both pages, so their public routes, admin screens,
> `lib/rentals.js` / `lib/nearby.js`, seeds, media folders and the photo carousel are gone. The
> `rentals` / `nearby_places` tables (and their photo tables) are left **dormant** in the
> database — no drop migration. The F3/F4 sections below stay as the historical record. See
> `docs/REBRAND_PLAN.md`.

> **Update 2026-10-24 (rebrand M2).** **F5 (bookings)** and **F6 (booking email)** were removed
> from the site: the UPDATED HI-FRAME canvas routes "Book Now" to an **external form link**, so
> the in-app booking form (`/book`, `BookingForm`), the admin inbox/config (`/admin/bookings*`),
> and the SMTP email flow (`/admin/settings/email`, `lib/mail-*`, `nodemailer`) are gone. The
> booking tables (`booking_types`, `time_slots`, `blocked_dates`, `bookings`, migration
> `0005_bookings`) are left **dormant** — no drop migration. The F5/F6 sections and the F6
> roadmap/decision entries below stay as the historical record. See `docs/REBRAND_PLAN.md`.

## Why

The site is currently a fully static Next.js export (`output: "export"`) with **all content
hardcoded in JSX**, **no database, no API, no auth**, and inquiry/booking forms that are
UI-only. MBG needs to edit content (rentals, species, places, FAQ/contact) and receive/handle
inquiries and bookings. The Unity map's plant data stays out of scope (separate repo, local
`PlantDefinition` ScriptableObjects).

## Locked decisions (2026-10-10)

1. **Custom-built** admin + API + DB — no off-the-shelf CMS (no Directus/Payload/Decap).
2. **Dynamic delivery** — content edits appear on the public site **without a redeploy**.
   This means the site can no longer be a static export.
3. **Content scope:** species & plants, rentals, nearby places, inquiries, bookings —
   **inquiries first**.
4. **Database:** Postgres, provisioned by Coolify.
5. **No email notifications** for now — staff read new submissions in the admin inbox only.
6. **Spam protection deferred** (see "Noted for later").
7. **F0 platform approved:** SSR + Postgres + in-app `/admin` + **nginx kept as a reverse
   proxy in front of Next**.
8. **Unity map plant data deferred** — do not touch the map repo's ScriptableObjects yet.
9. **Process (required):** for every feature, **plan it first, get agreement, then implement.**
   Do not start building a feature before the user agrees to its plan.

## Architecture

**One Next.js app** — public pages, admin UI, and the API live together (shared components,
one auth, one deploy):

- `app/` — public pages, now **SSR**, reading from the database.
- `app/admin/*` — auth-protected admin UI.
- `app/api/*` — the "API" as Next route handlers (used by the admin UI and public forms).
- `lib/db` — Drizzle ORM + migrations.
- `lib/auth` — email+password (hashed), signed httpOnly session cookie; `/admin` gated by
  middleware.
- Media uploads (from F2 on) — Cloudflare R2 **or** a Coolify volume (decide before F2).

### F0 — platform change (old → new)

| Today | After |
|---|---|
| `output: "export"`, static `out/` | `output: "standalone"`, SSR runtime |
| `Dockerfile`: builder → `nginx:alpine` serving files | builder → `node:24-slim` running Next; **nginx kept as a reverse proxy** to Next `:3000` |
| No DB / no API / no auth | Postgres + route handlers + sessions |
| `nginx.conf`: static routing + MIME/gzip/cache | same rules, but `/` is proxied to Next (Unity `/build/` rules, wasm MIME, gzip, cache headers preserved) |
| `npm run deploy` needed for any change | only **code** changes need deploy; content edits are live instantly |

The Coolify app stays Dockerfile-based, `ports_exposes 80`, same Cloudflare Tunnel. The
Dockerfile LFS fail-fast check and the `public/build/index.html` `<base href>` requirement are
unchanged.

## Data model

Whole scope: `users`, `site_settings` (contact/hours/response time), `faqs`, `species`,
`rentals`, `nearby_places`, `inquiries`, `bookings` + `booking_types` / `time_slots` /
`blocked_dates`. **F1 only needs** `users`, `inquiries`, `faqs`, `site_settings`.

## Roadmap

| # | Milestone | Contents | Status |
|---|-----------|----------|--------|
| F0 | Platform | SSR migration, Postgres, auth, admin shell, docs update | **done** |
| F1 | **Inquiries** ← first | live form submission + admin inbox + editable contact/FAQ | **done** (contact/FAQ editor shipped as **F1b**) |
| F2 | Species & Plants | CRUD, status tags, categories, photos (+ media library) | **done** — photos are **upload-in-form only** (no shared media library yet); categories are **fixed**; media on a **Coolify volume** (`/app/public/uploads`) |
| F3 | Rentals | CRUD, rates, capacities, per-rental photo gallery | **done** (2026-10-13) — rates/capacities are freeform text; card tag derived from the fixed category; photos are an ordered gallery opened in a lightbox carousel; media on the same **Coolify volume** (`/app/public/uploads/rentals`) |
| F4 | Nearby | CRUD places | **done** (2026-10-13) — freeform tag + fixed category; two freeform meta lines; per-place **photo gallery** reusing the F3 carousel; media on `/app/public/uploads/nearby` |
| F5 | Bookings | visit-type/slot/closure config + request management | **done** (2026-10-13) — `booking_types` / `time_slots` / `blocked_dates` + a `bookings` inbox; real submission with a server reference; admin status flow `new → confirmed → completed / cancelled` |
| F6 | Booking email notifications | SMTP config in the admin + staff/visitor emails | **done** (2026-10-14) — SMTP settings stored in `site_settings` (edited at `/admin/settings/email`), app password encrypted with `SETTINGS_SECRET`, `nodemailer` as a server-external package; staff alert + visitor acknowledgement on submit and a visitor email on `confirmed`/`cancelled`; sends are bounded and never block a booking |
| — | later | announcement banner, roles/audit, map plant data | deferred |

## F1 — Inquiries (detailed)

**Public `/inquiries`**

1. `POST /api/inquiries` route handler: server-side validation, consent timestamp, IP/UA,
   insert with `status = 'new'`.
2. `/inquiries` form gets a real submission + real success state (replaces the current
   "not connected to a server" placeholder).
3. Contact card + FAQ read from the DB (`site_settings`, `faqs`) so MBG can edit them and the
   page updates immediately.

**Admin `/admin/inquiries`** (login required)

4. List: date, name, topic, status; filter by status/topic; search; pagination.
5. Detail: full message, status `new → read → replied → closed`, internal note, reply via
   `mailto`.

**F0 prerequisites used here:** seeded first admin, session cookie, `/admin` gated by middleware.

**Acceptance criteria**

- Submitting the form creates a row visible in the admin **without a redeploy**.
- Editing contact/FAQ updates `/inquiries` immediately.
- `/admin` is inaccessible when logged out.
- Consent is recorded per the Data Privacy Act note on the form.
- The `/inquiries` change still passes the required `figma-fidelity` audit (contact/FAQ become
  dynamic but stay visually identical).

## F0 task list

1. `next.config.mjs`: `output: "export"` → `"standalone"`.
2. `Dockerfile`: builder → `node:24-slim` runner; nginx reverse proxy to Next `:3000`; keep the
   LFS check.
3. Postgres via Coolify; `DATABASE_URL` + session secret as Coolify env vars; backup policy.
4. `lib/db` (Drizzle) + migrations; `users` table.
5. `lib/auth` + middleware gating `/admin`; seed the first admin.
6. Minimal admin shell (`/admin` layout + login).
7. Update `AGENTS.md`, `README.md`, `docs/PAGES_SPEC.md`, `docs/HANDOFF.md` for the new
   non-static architecture (do this **when F0 lands**, not before).

## Noted for later (explicitly deferred)

- **Inquiry spam protection** — honeypot + per-IP rate limit + Cloudflare Turnstile
  (user said "not now, but note it").
- **Inquiry email notifications** — decided **no for now**; inbox only.
- **Booking email notifications** — **done and live (F6, 2026-10-14)**. Transport
  decided: **SMTP from the garden's mailbox** (Gmail + app password), configured in the admin at
  `/admin/settings/email` (not env-only) so credentials change without a redeploy; the app
  password is encrypted at rest with `SETTINGS_SECRET`; sends are bounded and never block a
  booking. See `docs/HANDOFF.md` decisions 18–23 for the full set.
- **Media storage** — **decided (2026-10-10): a Coolify volume**, served by the app (not R2).
  **F2 detail:** an app-scoped **5 GB** Coolify volume mounted at `/app/public/uploads`;
  nginx serves `/uploads/` from disk. F2 ships **upload-in-form only** — a shared, reusable
  media library is deferred.
- **Admin roles / audit trail** — single-admin to start.
- **Announcement banner** (e.g. weather closures).
- **Unity map plant data** — later; separate repo, requires a WebGL rebuild per edit.

## Reminders / process

- **Plan each feature, get agreement, then build.** No feature code before sign-off.
- **Order:** inquiries → species → rentals → nearby → bookings.
- **Dynamic, no redeploy** is the delivery requirement driving the whole design.
- **Verify the live site (map included) right after the SSR switch** in F0, before layering
  admin on top.
- The `figma-fidelity` audit still applies to any page/component change (per `AGENTS.md`).
- Keep placeholders visible where content is still TBD, and do not auto-commit/auto-push.
