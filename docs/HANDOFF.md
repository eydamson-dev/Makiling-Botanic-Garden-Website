# Handoff — Makiling Botanic Garden Website

- **Purpose:** the single live tracker of what is done, in progress, blocked, and next.
- **Update this after every milestone** (see "How to update" below).
- **Companion documents:** `docs/PAGES_SPEC.md` (page designs/spec) and `docs/ADMIN_PLAN.md`
  (admin/back-end plan); `README.md` and `AGENTS.md` (build, database, and deployment).

## How to update

1. Update **Snapshot** (`Last updated`, `Current focus`).
2. Add/close entries in **In progress**, **Next up**, and **Deferred / future**; keep the
   **Decisions** list current.
3. Add a dated entry under **Completed milestones** (1–3 bullets, outcome-focused).
4. Record any new design decision in `docs/PAGES_SPEC.md` and, if architectural, in `AGENTS.md`.
5. Note any new limitation under **Known issues**.
6. Keep it short and current; do not paste transcripts.

## Git workflow (required)

- **One branch per feature** — create `feat/<name>` when starting a feature.
- When the feature is implemented, tested and self-verified, **commit to the feature branch,
  push it, and open a PR** with a short description, **test steps** for manual verification, and
  **test evidence** (automated checks + screenshots under `docs/evidence/`).
- **Do not merge** — the PR is the hand-off for the user's manual verification.
- Once the user verifies, they tell you to **merge and commit** to `main` and **optionally push
  to production**. Only then merge/commit/deploy.
- Never force-push or rewrite history; never commit secrets.

## Snapshot

- **Last updated:** 2026-10-13
- **Branch:** `feat/booking-emails` (F6, in review)
- **Admin/backend:** F0 + F1 (inquiries) + **F1b (FAQ & contact editor)** + **F2 (species &
  plants)** + **F3 (rentals)** + **F4 (nearby)** + **F5 (bookings)** merged and deployed
  2026-10-13 (PRs #2–#8). **+ F6 (booking email notifications)** implemented and awaiting review.
- **Current focus:** F6 — booking email notifications (SMTP settings page + staff/visitor
  emails). See **In progress**.
- **PRs:** [#2](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/2) (F0+F1)
  merged `c33be64`; [#3](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/3)
  (deploy hotfix) merged `d74f531`; [#4](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/4)
  (FAQ & contact editor) merged `260ff95`; [#5](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/5)
  (species & plants) merged `0348fc6`; [#6](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/6)
  (rentals) merged `d7f2c48`; [#7](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/7)
  (nearby + local dev tooling) merged `f46563f`; [#8](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/8)
  (bookings) merged `ad049be`.
- **Live:** <https://makilingbotanicgardens.com> — Coolify + Cloudflare Tunnel; Postgres
  provisioned in Coolify. See `AGENTS.md`.
- **Figma source:** "INITIAL \"MBG\" WEBSITE" (`rMr6PAgg6ZPWsDdQwbPGgk`), canvas "HI-FRAME"
  (`85:2`).
- **Stack:** Next.js 16 App Router, SSR (`output: "standalone"`) + Postgres, React 19.
- **Verification:** `npm run build` (standalone) — no lint/test/typecheck script.

## Picking up in a new session

- **State:** everything in `docs/ADMIN_PLAN.md` (F0–F5) is implemented, merged and deployed;
  **F6 (booking email notifications) is implemented on `feat/booking-emails` and awaiting
  review** — see **In progress**. `main` has no unreleased work; `main` is the source of truth
  for what is live.
- **Next task:** after F6 is merged, the remaining deferred extras (see **Deferred / future**).
- **Run it locally:** a Docker Postgres container named `mbg-pg` (user/db `mbg`, host port
  **55432**) plus `.env.local`. `README.md` → *Run locally* has the steps; `compose.yaml` runs
  the whole stack (`docker compose up --build`, app on `:8080`). The `db:*` scripts do **not**
  read `.env.local` — source it first: `set -a; . ./.env.local; set +a`.
- **Database:** migrations in `db/migrations.mjs`, currently through **`0005_bookings`**;
  `db/content-defaults.mjs` holds the seed/fallback content. Both run on container start.
- **Deploy:** `npm run deploy` (Coolify) — ships whatever is pushed to `origin/main`.
- **Required check:** run the `figma-fidelity` subagent after any Figma-backed page/component
  change, before reporting done (see `AGENTS.md`).

## Milestones

| # | Milestone | Status |
|---|-----------|--------|
| W0 | Initial static site embedding the Unity WebGL map | done |
| W1 | HI-FRAME home redesign; interactive `/map` page | done |
| W2 | Docs for the 7 additional HI-FRAME pages (`PAGES_SPEC.md` + this handoff) | **done (decisions resolved 2026-10-08)** |
| W3 | Build 7 pages: `/about`, `/species`, `/rentals`, `/dos-and-donts`, `/nearby`, `/inquiries`, `/book` | **done — deployed** |
| W4 | Build `07 — Getting to MBG` (`/getting-here`) | **done — deployed** |
| W5 | Figma-fidelity auditor subagent (`.opencode/agents/figma-fidelity.md`) + required-check rule | **done** |
| W6 | Figma-fidelity audit + fixes on all built pages | **done (no HIGH findings)** |
| W7 | Optional: `03 — Species Detail` + per-species Unity Web builds | deferred |
| W8 | Admin/backend plan + architecture decisions (`docs/ADMIN_PLAN.md`) | **done (docs only, 2026-10-10)** |
| F0 | Platform: SSR (`output: "standalone"`) + Postgres + auth + admin shell | **done — deployed** |
| F1 | Inquiries: live submission + admin inbox + DB-backed FAQ/contact | **done — deployed** |
| F1b | FAQ & contact editor: admin Settings + FAQ CRUD, inline confirmations | **done — deployed** |
| F2 | Species & Plants: DB-backed `/species` + admin CRUD, photos on a volume | **done — deployed** |
| F3 | Rentals: DB-backed `/rentals` + admin CRUD, rates/capacities, photo gallery + carousel | **done — deployed** |
| F4 | Nearby: DB-backed `/nearby` + admin CRUD, freeform tags, photo gallery + carousel | **done — deployed** |
| F5 | Bookings: DB-backed `/book` + admin requests inbox + bookable config (types/slots/closures) | **done — deployed** |
| F6 | Booking email notifications: SMTP settings in the admin + staff/visitor emails | **implemented — awaiting review** |

## Completed milestones

### W0 — Initial static site (2026-10-04 → 2026-10-07)
- Static Next.js export embedding the Unity WebGL map at `/map` (same-origin iframe).
- Docker/nginx deployment, Git LFS for the Unity build, live on Coolify + Cloudflare Tunnel.
- `npm run deploy` script.

### W1 — Home redesign + map page (2026-10-07)
- Rebuilt `/` to the HI-FRAME design (hero, map teaser, featured plant, plan grid).
- Added `SiteNav` (with mobile hamburger) and `SiteFooter`; `/map` with sidebar zone card.
- Established the shared design tokens/classes in `app/globals.css`.

### W2 — Additional-pages spec (2026-10-08)
- Pulled all HI-FRAME page frames and their content from Figma.
- Wrote `docs/PAGES_SPEC.md` (per-page sections, copy, routes, placeholders, decisions) and
  this handoff doc.

### W3 — Additional pages implemented (2026-10-08)
- Built `/about`, `/species`, `/rentals`, `/dos-and-donts`, `/nearby`, `/inquiries`, `/book`
  plus shared `PageHeader` and interactive components (species search/filter, rental & place
  filters, guide acknowledge bar, inquiry form, FAQ accordion, booking stepper).
- Expanded the site nav to the 9-link set on every page; wired the Home quick-links and the
  `Book a Visit` CTA to the new routes.
- `npm run build` passes (11 static routes); browser tests pass with no console errors.
  Evidence in `docs/evidence/`.

### W4 — Getting to MBG page (2026-10-08)
- Built `/getting-here` (`RouteTabs`, quick facts, "Before You Go" checklist); nav label
  "Getting Here" now resolves. The three tabs without Figma route steps render placeholders.
- Added to the same PR (`feat/additional-pages`).

### W5 — Design-fidelity auditor (2026-10-08)
- Added the read-only `figma-fidelity` subagent (`.opencode/agents/figma-fidelity.md`) that
  audits implemented pages against the Figma frames (structure, copy, colors, fonts, spacing).
- Added a required-check rule to `AGENTS.md`: run it after any page/component change.

### W6 — Figma-fidelity audit + fixes (2026-10-09)
- Ran the auditor over all 8 pages; the first pass found ~56 mismatches (no missing sections).
- Applied a fidelity pass resolving ~50 (chips, page header, card surfaces/radii, type scale,
  Do/Don't cards, Getting-Here route/map, Nearby cards, Inquiries surfaces, Booking
  layout/summary, card actions, rental tags/policies).
- Re-audit: **no HIGH-severity findings**; remaining items are MEDIUM/LOW polish and are
  recorded as accepted deviations in `docs/PAGES_SPEC.md` → "Design fidelity (audit)".

### W8 — Admin/backend plan (2026-10-10)
- Agreed a **custom** admin + API + DB (Postgres) with **dynamic** content delivery (edits
  appear with no redeploy).
- The site will move off static export (`output: "standalone"`, SSR) with nginx kept as a
  reverse proxy; in-app `/admin`, route handlers as the API, cookie-session auth.
- Feature order: **inquiries first**, then species, rentals, nearby, bookings; Unity map plant
  data deferred. Full plan in `docs/ADMIN_PLAN.md`. **Nothing implemented yet.**

### F0 + F1 — Admin platform + inquiries (2026-10-10)
- Moved the site off static export to **SSR** (`output: "standalone"`); nginx now reverse-proxies
  to the Next server on `:3000` and keeps serving `/build/` and `/_next/static/` from disk.
- Added **Postgres** (Coolify) with plain-SQL migrations (`db/migrations.mjs`, auto-run on
  container start), cookie-session **auth** (`lib/auth.js`), and `proxy.js` gating `/admin`.
- Built the **admin**: `/admin` dashboard, `/admin/inquiries` inbox (filter/search/paging),
  `/admin/inquiries/[id]` detail (status + note + reply).
- The public `/inquiries` form now **really submits** (`POST /api/inquiries`); FAQ + contact
  details are read from the database, so admin/DB edits appear with **no redeploy**.
- Verified: `npm run build` (standalone) passes; browser test of login → inbox → status update;
  public form submission; a container build migrated a fresh DB, ran login, and served the
  Unity `.wasm` with correct MIME/gzip/cache. Fixed a real bug found only in the container:
  nginx must forward `Host` with its port (`$http_host`) or Next rejects Server Actions.
- Figma-fidelity audit on `/inquiries`: **no HIGH findings, no new mismatches**.
- Evidence in `docs/evidence/admin-*.png` (embedded in PR #2 via the `pr-2-evidence` release).
- **Merged** to `main` via PR #2 (merge commit `c33be64`) and **deployed to production**
  2026-10-10 (deployment `d74f531`).

### F1 hotfix — production 502 (2026-10-10)
- First production deploy returned **502 on every page** (static `/build/` still served).
- Cause: Coolify/Docker inject **`HOSTNAME`**, and Next's standalone `server.js` binds to
  `process.env.HOSTNAME || "0.0.0.0"`, so the app bound to an interface nginx could not reach.
- Fix (`scripts/start.sh`): force `HOSTNAME=0.0.0.0 PORT=3000` for the Next process and wait for
  readiness before starting nginx. PR #3 (merge `d74f531`), redeployed; all routes verified 200.
- Postgres provisioned in Coolify (project *Makiling Botanic Garden*); app env has
  `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.
- A production admin account is seeded (`admin@makilingbotanicgardens.com`); the password lives
  in the Coolify app env only. A test inquiry (`INQ-0001`, "Deploy Check") remains in the inbox.

### F1b — FAQ & contact editor (2026-10-10)
- Added admin **Contact & hours** (`/admin/settings`) and **FAQs** (`/admin/faqs`: inline edit,
  add, delete, reorder), so MBG can edit the Inquiries page content without SQL. No new
  migration (uses `site_settings` / `faqs`).
- Save shows an inline **"Saved."**, add shows **"Added."** and clears the fields; server
  actions are auth-checked and revalidate `/inquiries`.
- Fixed a CSS specificity bug that made the admin **Sign out** button text invisible.
- Merged via PR #4 (merge commit `260ff95`) and **deployed** (commit `194eabf`, deployment
  `idsduv23yzqn7ox01qumczjv`). Evidence in `docs/evidence/admin-05..08-*.png`; Figma-fidelity
  audit on `/inquiries`: no new findings.

### F2 — Species & Plants (2026-10-10)
- Made `/species` dynamic: `species` table (migration `0002_species`), `lib/species.js`, and a
  `DEFAULT_SPECIES` fallback; the six design plants are seeded on first run.
- Admin `/admin/species` (+ `/new`, `/[id]`): add/edit, reorder, publish/hide, delete with an
  inline confirm, and one photo per species. Status tag is freeform; categories are the fixed
  Figma set (`Native, Endemic, Orchids, Vines, Medicinal, Endangered`).
- Photos upload through admin-only `POST /api/media` (`lib/media.js`) into
  `public/uploads/species/`; replacing/removing a species deletes its old file. In production
  `public/uploads/` is a **Coolify volume (5 GB)**, served by nginx at `/uploads/`.
- Verified end-to-end against the local dev DB (create → upload → edit → replace photo →
  reorder → publish/hide → delete; empty-name validation; 401 without a session; bad file type
  rejected). `npm run build` passes; `/species` stays visually identical. Evidence in
  `docs/evidence/species-*.png`; Figma-fidelity audit on `/species`: no new mismatch, and it
  caught the missing `NATIVE` tags on Kabatete/Narra/Philippine Ground Orchid (fixed).
- **Merged** via PR #5 (merge commit `0348fc6`) and **deployed** 2026-10-10 (deployment
  `eccjvwz8qdp0tzzspizpg5bo`); `/species` serves the seeded plants in production.

### F3 — Rentals (2026-10-13)
- Made `/rentals` dynamic: `rentals` + `rental_photos` tables (migration `0003_rentals`),
  `lib/rentals.js`, and a `DEFAULT_RENTALS` fallback; the six design rentals are seeded on
  first run. The card **tag** (VENUE/EQUIPMENT/SERVICE) is derived from the fixed **category**
  (`Venues`/`Equipment`/`Tours & Services`), so the two can never drift; capacity and rate are
  freeform text rendered verbatim.
- Admin `/admin/rentals` (+ `/new`, `/[id]`): add/edit, reorder, publish/hide, delete with an
  inline confirm, and a **photo gallery** per rental (multi-upload, per-photo alt text, remove;
  max 10, upload order preserved). Replaced/removed photos delete their files; deleting a
  rental removes all of its photos and files.
- Public: the card shows the first photo and **clicking it opens a lightbox carousel**
  (`app/PhotoCarousel.jsx`) of that rental's photos (←/→ + Esc, backdrop close). Rentals with
  no photos keep the placeholder box. `tag`/`category`/`photos` are prop-driven.
- Generalized media: `savePhoto(file, folder)` (whitelist `species`/`rentals`); `POST
  /api/media` takes an optional `folder` (default `species`, so F2 is untouched); rental
  images land in `/uploads/rentals/`.
- Verified end-to-end against a throwaway Postgres (migration + seed; create with photo →
  edit → add/remove photos → reorder → publish/hide → delete cascade + file cleanup → live
  `/rentals`; empty-title validation; 401 on `POST /api/media` without a session). `npm run
  build` passes. Figma-fidelity audit on `/rentals`: no new HIGH findings (one transient test
  state); fixed the page-level spacing items and recorded the carousel as an accepted
  deviation (see `PAGES_SPEC.md`). Evidence in `docs/evidence/admin-rentals-*.png` and
  `docs/evidence/rentals-admin-*.png`.
- **Merged** via PR #6 (merge commit `d7f2c48`) and **deployed** 2026-10-13 (deployment
  `2eevj9fupa77logauw6zhty7`); the container applied migration `0003_rentals` and seeded the six
  rentals on start. Verified live: all pages 200, `/rentals` serves the six cards with derived
  tags, `/admin/rentals` returns 307 → `/admin/login`.

### F4 — Nearby (2026-10-13)
- Made `/nearby` dynamic: `nearby_places` + `place_photos` tables (migration `0004_nearby`),
  `lib/nearby.js`, and a `DEFAULT_PLACES` fallback; the five design places are seeded on first
  run. The card **tag** is **freeform** (Nearby's tags don't map 1:1 to categories) while the
  **category** is a fixed set (`Museums`/`Tours & Walks`/`Parks & Nature`); the two card meta
  lines (distance, travel time) are freeform text.
- Admin `/admin/nearby` (+ `/new`, `/[id]`): add/edit, reorder, publish/hide, delete with an
  inline confirm, and a **photo gallery** per place (multi-upload, alt text, remove; max 10).
  Removed/replaced photos delete their files; deleting a place removes its photos and files.
- Public: the card shows the first photo and **clicking it opens the shared `PhotoCarousel`**
  lightbox (reused from F3); places with no photos keep the placeholder box. Two meta lines;
  "Learn more →" stays a non-navigating label. The day plan, map placeholder and "More places
  coming soon" card stay hardcoded design copy.
- Media: added `nearby` to the `savePhoto` whitelist; uploads → `/uploads/nearby/`.
- Verified end-to-end against a throwaway Postgres (migration + seed; create with photos →
  edit → add/remove photos → reorder → publish/hide → delete cascade + file cleanup → live
  `/nearby` + carousel; empty-title validation; 401 on `POST /api/media` without a session).
  `npm run build` passes. Figma-fidelity audit on `/nearby`: **no HIGH findings**; fixed the
  page-level spacing items and recorded the gallery/two-meta-lines as accepted deviations (see
  `PAGES_SPEC.md`). Evidence in `docs/evidence/admin-nearby-*.png` and
  `docs/evidence/nearby-admin-*.png`.
- Also in the same PR (local dev tooling): `README.md` now documents the local setup
  (Postgres via Docker, the `.env.local` loading caveat for `db:migrate`/`db:seed`, port
  offsets), and `compose.yaml` runs the full stack (Postgres + the production image on `:8080`)
  with migrations/seed on start. `AGENTS.md` notes the compose command.
- **Merged** via PR #7 (merge commit `f46563f`) and **deployed** 2026-10-13 (deployment
  `zbsitkbgipbyx3c2jhjf1vl1`); the container applied migration `0004_nearby` and seeded the five
  places on start. Verified live: all pages 200, `/nearby` serves the five cards with their
  tags and the ghost card, `/admin/nearby` returns 307 → `/admin/login`.

### F5 — Bookings (2026-10-13)
- Made `/book` real: `booking_types` / `time_slots` / `blocked_dates` / `bookings` tables
  (migration `0005_bookings`), `lib/bookings.js`, and `DEFAULT_BOOKING_TYPES` /
  `DEFAULT_TIME_SLOTS` fallbacks; the four visit types and five time slots are seeded, and
  **closed weekdays** live in `site_settings` (`closed_weekdays`, Monday by default).
- Public `/book` is dynamic: the visit types, times, closed weekdays and blocked dates come from
  the database; the calendar disables past dates, closed weekdays and blocked dates; guest
  min/max come from the selected type. Submitting POSTs to `POST /api/bookings`, which
  **re-checks the schedule rules** and stores a request with a **server-generated reference**
  (`MBG-0001`). The `.ics` "Add to calendar" stays client-side; the `₱ [amount]` total stays a
  placeholder.
- Admin `/admin/bookings` (list with status/type filters, search, pagination),
  `/admin/bookings/[id]` (detail, status `new → confirmed → completed` + `cancelled`, internal
  note, reply) and `/admin/bookings/settings` (visit types with min/max guests, time slots,
  closed weekdays, blocked dates). Nav entry + dashboard counts.
- **Email notifications are the next follow-up** — `lib/bookings.js` already exposes a single
  `notifyBooking()` seam; the transport is still to be chosen. No email is sent today.
- Verified end-to-end against the local dev DB: migrate + seed; submit through the form →
  confirmation with `MBG-000x`; admin list/detail/status; settings changes (deactivate a type,
  add a slot, add a blocked date, add a closed weekday) reflected on the public page; and the
  server rejecting a blocked date, a closed weekday and out-of-range guests (422). `npm run
  build` passes. Figma-fidelity audit on `/book`: one HIGH (a copy regression from F5) fixed
  plus a booking-style fidelity pass; remaining items recorded as accepted deviations (see
  `PAGES_SPEC.md`). Evidence in `docs/evidence/book-admin-*.png` and
  `docs/evidence/admin-bookings-*.png`.
- **Merged** via PR #8 (merge commit `ad049be`) and **deployed** 2026-10-13 (deployment
  `vnyye1hwcislbwlln14qyebt`); the container applied migration `0005_bookings` and seeded the four
  visit types + five time slots on start. Verified live: `/book` 200 and serving the DB types,
  slots and closed-weekday note; `/admin/bookings` 307 → `/admin/login`; `POST /api/bookings`
  returns a 422 with a clear message for out-of-range guests.

## In progress

- **F6 — Booking email notifications** (branch `feat/booking-emails`, asked for 2026-10-13).
  Implemented and self-verified; **awaiting the user's review** in the PR. Nothing else is open.

  What it does: the office and/or the visitor are emailed when a booking request is submitted,
  and the visitor is emailed when staff set a booking to **Confirmed** or **Cancelled**. The
  transport is configured in a new admin page (**`/admin/settings/email`**) — Gmail + app
  password are the target values — and the mail path is designed so a booking request is
  **never** lost to a mail failure.

  Before going live the user must: enable 2FA on the Gmail account, create an **App password**,
  set **`SETTINGS_SECRET`** in the Coolify app env, then fill in the Email settings page and use
  **Send test email** (see README/AGENTS).

  Verified: two booking flows through the real production standalone server with a local SMTP
  capture (Mailpit) — staff alert + visitor acknowledgement on submit, "confirmed" then
  "cancelled" emails on status change (and **no** duplicate when the status is unchanged);
  email-off and unreachable-SMTP cases still return **201** and log; the encrypted app password
  never appears in the admin page's HTML/flight data; `/inquiries` carries no mail settings.
  Evidence in `docs/evidence/admin-email-settings.png`, `booking-email-confirmation.png`,
  `booking-email-off-confirmation.png`, `booking-emails-mailpit.png`.

## Decisions (resolved 2026-10-08)

Full detail in `docs/PAGES_SPEC.md` → "Decisions". Summary:

1. **Docs first**, then implement (after review).
2. **Expanded 9-link nav on every page**; `Getting Here` now links to `/getting-here`.
3. **`07 — Getting to MBG`** — nav label "Getting Here", route `/getting-here`; tabs without
   Figma route steps render placeholders.
4. Forms are **static UI for now**; a **backend server will be built later** and the forms
   wired to it then. *(Superseded 2026-10-10 for inquiries, 2026-10-13 for bookings: both now
   submit to Postgres and are handled in `/admin` — see decisions 11–17 and `docs/ADMIN_PLAN.md`.)*
5. **Bookings** = functional client-side stepper/calendar/summary/confirmation (no payments,
   no persistence). *(Superseded 2026-10-13 by F5: bookings persist to Postgres with an admin
   inbox and configurable schedule; still no payments.)*
6. **Keep visible placeholders** for all TBD content.
7. **Species cards non-navigating** until per-species **Unity Web** builds exist.
8. Use the **proposed routes**.
9. **Pixel-match Figma** using existing tokens/components.
10. **Design fidelity is enforced**: the `figma-fidelity` subagent must audit any Figma-backed
    page/component change before the work is reported done (see `AGENTS.md`).

### Decisions (2026-10-10) — admin/backend

Detail in `docs/ADMIN_PLAN.md`:

11. **Custom** admin + API + DB (deliberately not an off-the-shelf CMS).
12. **Postgres** on Coolify.
13. **Dynamic delivery** — content edits appear with **no redeploy**; the site moved off static
    export to SSR (`output: "standalone"`).
14. **Inquiries first**, then species, rentals, nearby, bookings.
15. **No email notifications** for inquiries (inbox only); **spam protection deferred**.
16. **Unity map plant data** stays local in the map repo (deferred).
17. **Process:** plan each feature, get agreement, then implement.

### Decisions (2026-10-13) — booking email notifications (F6)

18. **Transport: SMTP from the garden's own mailbox**, not a provider API or a local mail
    server. Target values are Gmail (`smtp.gmail.com`, port 465, secure) with a Google **App
    password** (an app password, not the account password; requires 2FA). `nodemailer` is the
    only new dependency, and it is declared in `next.config.mjs` → `serverExternalPackages`.
19. **Configured in the admin, not in env vars.** `/admin/settings/email` edits the SMTP
    settings (stored in `site_settings`) so credentials change without a redeploy, per the
    project's dynamic-delivery rule. `SMTP_*` env vars remain a **fallback** for local
    development; resolution is **database (when enabled and complete) → env → log only**.
20. **The app password is encrypted at rest** (AES-256-GCM, key derived from `SETTINGS_SECRET`)
    because the credential also grants mailbox access. The decrypted value never leaves the
    server: the admin form receives only `hasPassword`, and mail settings are kept **out of
    `DEFAULT_SETTINGS`/`SETTING_KEYS`** so the public `getSiteSettings()` path can never carry
    them.
21. **Email never blocks a booking.** Sends are bounded (4s connect/greeting, 8s socket, ~6s
    caller budget), failures are logged with the `MBG-xxxx` reference, and the submission still
    returns 201. The confirmation screen's wording adapts to whether the visitor email actually
    went out (this removed the old "(This demo does not send real email.)" line).
22. **Scope:** staff alert on a new request, visitor acknowledgement on submit, and a visitor
    email on `confirmed`/`cancelled` only (never on an unchanged status). The admin's
    `mailto:` reply link stays. Each of the three can be toggled on the settings page.
23. **Inquiry emails stay out of scope** (decision 15); this milestone covers bookings only.

## Next up

- **Review F6** (PR on `feat/booking-emails`), then the user's Gmail steps: 2FA → App password,
  `SETTINGS_SECRET` in Coolify, values + **Send test email** on `/admin/settings/email`.
- Then the remaining deferred extras (see below).

## Deferred / future

- `03 — Species Detail` + per-species Unity Web builds.
- Deferred admin extras: inquiry spam protection (Turnstile), inquiry email notifications,
  inquiry delete/archive, roles/audit, announcement banner, Unity map plant data (the map repo's
  `PlantDefinition` ScriptableObjects stay local — decision 16).
- Booking emails could later move to a transactional provider if Gmail's deliverability or its
  ~500-recipients/day limit becomes a problem — only the settings values change.

## Known issues

- **No plant 3D assets yet.** The Species cards and site copy reference rotating 3D models,
  but the map repo is sprite-based and per-species Unity Web builds don't exist yet — so
  species cards are intentionally non-navigating.
- **All content forms are live.** Inquiries and bookings both submit to Postgres and are
  handled in `/admin` (`/inquiries`, `/book`).
- **Booking emails are live once configured** (F6). Until MBG sets an app password + recipient
  on `/admin/settings/email`, sends are **logged and skipped** — the booking is still stored and
  the confirmation screen says the office will confirm. Inquiry emails remain intentionally off
  (decision 15), and there is still no spam protection on inquiries (deferred by decision).
- **Gmail is the target sender**, so notification mail comes from the mailbox address (display
  name "Makiling Botanic Garden") unless a domain alias is verified in Gmail; Gmail's free daily
  sending limit (~500 recipients) applies. A provider API is the later fix if that bites.
- **Placeholder content** throughout the Figma design (rates, policies, FAQ answers, contact
  details, most card images).
- **Species photos need the production volume.** Uploads write to `public/uploads/`; without
  the Coolify volume mounted at `/app/public/uploads`, they are lost on the next redeploy
  (see `AGENTS.md`).
- Build requires outbound network (`next/font/google`).
