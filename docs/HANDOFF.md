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

- **Last updated:** 2026-12-08 (GA4 analytics live on production, PR #37)
- **Branch:** `main` is the deployed source of truth (PR #31 merged as `ebe65a2`). Pushing
  `main` deploys via `.github/workflows/deploy.yml`; `npm run deploy` remains a manual fallback.
  Coolify `git_branch` is `main` again (it pointed at `feat/redesign` during the C1 preview).
- **Live:** the **RESULT redesign** (Figma section `546:225`) at
  <https://makilingbotanicgardens.com>: Landing, About, the Three.js 3D map, Species & Plants
  and FAQ, with the C1 plant content (48 placed plants, 30 places, 88 photos).
- **Public surface:** `/`, `/about`, `/map`, `/species`, `/faq` (`/map2`, `/dos-and-donts`,
  `/inquiries` 308-redirect). **Admin:** `/admin`, `/admin/map` (Places | Plants),
  `/admin/settings`, `/admin/faqs`.
- **Analytics:** GA4 with an opt-in banner and a privacy dialog (`docs/ANALYTICS_PLAN.md`); the Measurement ID is in Admin → Settings; MBG's hand-over: `docs/analytics/MBG-handover.md`.
- **Plan and history:** milestone checklists, decisions and accepted deviations live in
  **`docs/REDESIGN_PLAN.md`**; do not duplicate them here.
- **PRs:** [#2](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/2) (F0+F1)
  merged `c33be64`; [#3](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/3)
  (deploy hotfix) merged `d74f531`; [#4](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/4)
  (FAQ & contact editor) merged `260ff95`; [#5](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/5)
  (species & plants) merged `0348fc6`; [#6](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/6)
  (rentals) merged `d7f2c48`; [#7](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/7)
  (nearby + local dev tooling) merged `f46563f`; [#8](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/8)
  (bookings) merged `ad049be`; [#9](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/9)
  (booking email notifications) merged `ec57b02`; [#10](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/10)
  (rebrand M0–M2 + admin save toasts) merged `e182f9e`; [#11](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/11)
  (M3 page rebuilds + M4 map) merged `a39c1df`; [#12](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/12)
  (UI fidelity pass) merged `2f0308f`; [#14](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/14)
  (R8 — About/Inquiries backgrounds, partners, Do/Don't marks) merged `d252dbb`; [#15](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/15)
  (Species background, footer seam, mountain bands) merged `afa6c89`.
- **Live:** <https://makilingbotanicgardens.com> — Coolify + Cloudflare Tunnel; Postgres
  provisioned in Coolify. Auto-deploy from `main` is on (see *Deployment* in `AGENTS.md`).
- **Figma source:** "INITIAL \"MBG\" WEBSITE" (`rMr6PAgg6ZPWsDdQwbPGgk`), canvas
  **"UPDATED HIFRAME [w/ prototype]"** (`267:179`) — see `docs/REBRAND_PLAN.md`. The previous
  canvas "HI-FRAME" (`85:2`) is the legacy design in `docs/PAGES_SPEC.md`.
- **Stack:** Next.js 16 App Router, SSR (`output: "standalone"`) + Postgres, React 19.
- **Verification:** `npm run build` (standalone) — no lint/test/typecheck script.

## Picking up in a new session

- **State:** the RESULT redesign is live and `main` is the source of truth. Feature work
  branches from `main` again.
- **Open:**
  - MBG reviews the seeded plant content and photos in the admin (facts are theirs to confirm).
  - Balete, Antipolo and Palasan have no photo (no correctly identified free photo found);
    MBG can upload them in the admin.
  - ITC Flora licence decision (licence or swap; a swap re-exports the title SVGs) — see
    `docs/REDESIGN_PLAN.md` → *Ship*.
  - Production content has been edited in the admin since the C1 seed (62 plants; many names
    end in `*`). Never re-run `db:reset-content` on production without the owner.
- **Run it locally:** a Docker Postgres container named `mbg-pg` (user/db `mbg`, host port
  **55432**) plus `.env.local`. `README.md` → *Run locally* has the steps; `compose.yaml` runs
  the whole stack (`docker compose up --build`, app on `:8080`). The `db:*` scripts do **not**
  read `.env.local` — source it first: `set -a; . ./.env.local; set +a`.
- **Database:** migrations in `db/migrations.mjs`, currently through **`0010_places`**;
  `db/content-defaults.mjs` holds the seed/fallback content. Both run on container start.
- **Deploy:** push to `main` (auto-deploy) or run `npm run deploy` manually.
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
| F6 | Booking email notifications: SMTP settings in the admin + staff/visitor emails | **done — deployed** |
| R1 | UPDATED HI-FRAME rebrand plan (`docs/REBRAND_PLAN.md`) | **done (docs, 2026-10-24)** |
| R2 | **M0** rebrand tokens + nav/footer shell (`feat/rebrand`) | **done (2026-10-24)** |
| R3 | **M1** cut Rentals / Getting Here / Nearby (public + admin + seeds) | **done (2026-10-24)** |
| R4 | **M2** booking → dynamic external link; remove the F5/F6 backend | **done (2026-10-24)** |
| R5 | **M2 follow-up** — admin save notifications ("Saved." toasts) | **done (2026-10-24)** |
| R6 | **M3** page rebuilds (Home, About, Species, Inquiries) + **M4** Explore the Map + full audit | **done (2026-10-25)** |
| R7 | **UI fidelity pass** on all five rebrand pages + push-to-main deploy | **done — merged + deployed (2026-10-26)** |

## Completed milestones

### GA4 analytics (A1–A3) (2026-12-08, PR #37, merged `5d57bbb`)
- Opt-in GA4 (no tracking before Accept), privacy dialog, Cookie settings pill, eleven events,
  Measurement ID in Admin → Settings. Built on `feat/analytics` (PRs #34, #35 and A3's).
- Checked on the owner's test property (Realtime, history page views, LCP); MBG swaps in its own
  property with `docs/analytics/MBG-handover.md`.

### RESULT redesign + C1 plant content (2026-12-07, PR #31, merged)
- Milestones R0–R5 (foundation, About, FAQ, Landing, Species & Plants, Three.js 3D map) and
  C1 (plant content seed) were built on the integration branch `feat/redesign` (PRs #19,
  #23–#30) and reached `main` in one merge commit, `ebe65a2`.
- C1 wiped the production content tables and reseeded them: 48 placed plants with full profiles, 30
  places, 88 photos (Wikimedia Commons + iNaturalist, credits in each plant's References).
- Detail, decisions and accepted deviations: `docs/REDESIGN_PLAN.md` and `docs/redesign/`.

### Map2 v1 — PixiJS map + Three.js species viewer (2026-10-27, PR #16, merged)
- **Navigation:** “Explore Map” (nav + footer), “Directions” and the Home map CTAs now target
  `/map2`; `/map` stays available directly with the unchanged Unity build.

- New `/map2` route (unlinked, `noindex`): the existing station-map artwork rendered in PixiJS
  with DOM station pins, bounded drag pan, wheel/pinch zoom and working zoom buttons.
- Station popup follows Figma `362:321` (photo, eyebrow, title, description, notable plants) and
  opens a separate 3D profile dialog (`329:1431`) with orbit/zoom/reset, poster fallback and
  clickable hotspots.
- Five Blender models exported from the Unity repo's `Assets/Models/3dMBG.blend`: tree fern,
  red bloom, vanilla, rafflesia, pavilion. Exported as Draco GLBs with 1024px WebP textures
  (total ~1.8 MB with posters) and transparent poster renders. The pavilion was a temporary test
  model; **stations do not own models** (migration `0007` cleared them), so only the four plant
  models are used.
- Database migration `0006_map2`: stations, station↔species links, species profile/model fields,
  and hotspots owned by a station or species. `lib/map2.js` shapes the public payload and admin
  CRUD; seed data creates the five stations and their plant links.
- Admin: the **Map & Plants** section (merged 2026-10-27) — `/admin/map/stations`
  list/create/edit/delete/reorder with a click-or-drag placement picker and a searchable plant
  picker; `/admin/map/plants` edits the plant profile, model, hotspots and its station links from
  the reverse side. The 3D-model uploader is shared
  (`app/admin/ModelUpload.jsx`); old admin URLs redirect.
- Verified: `npm run build` green; all five models load in the browser; hotspot clicks open their
  info card; admin station/species saves return their toasts; Lighthouse accessibility 98
  (missing `<main>` fixed). Mobile uses a bottom-sheet card and pin-only map labels.
- **Merged** as `a022adf` (PR #17) and deployed; production smoke test passed (`/species` shows
  the five mapped species with the right single action, `/map2?station=5` has no 3D button,
  `/map2?station=1` opens the profile, old admin URLs 308-redirect). Current limits: seed copy is
  temporary; hotspot coordinates are seeded and editable but not yet visually draggable.
- **Species page alignment (2026-10-27):** `/species` now lists only species linked to a
  published station, so every card has one right-aligned action: “View 3D profile”
  (`/map2?species=<id>`) when the plant has a model, otherwise “Find on map”
  (`/map2?station=<id>`). `getPublicSpecies()` reports `hasModel`, `onMap`, `stationId` and
  `stationTitle`; the inert placeholder is gone. `/map2?species=` opens the 3D profile directly.
  Station admin actions revalidate `/species`.
- **Map popups (2026-10-27):** the station card now opens beside the clicked pin instead of the
  map's top-right corner (bottom sheet on phones); the 3D hotspot info card now opens at the
  clicked hotspot instead of a fixed corner.
- **Admin merge (2026-10-27):** the separate `Species` and `Map2 stations` admin sections became
  one **Map & Plants** section at `/admin/map` with `Stations` / `Plants` tabs and card grids.
  Station and plant cards cross-link to each other; plant cards flag "Not on map". The plant
  editor gained a reverse "Stations" picker, and the 3D-model uploader is shared
  (`app/admin/ModelUpload.jsx`). Old `/admin/species*` and `/admin/map2-stations*` URLs
  308-redirect to the new section.

### R8 — About, Inquiries, Species & footer visual fixes (2026-10-26, PRs #14–#15)
- **About:** Figma page photo + olive wash/fade behind the page; hero line-height 60px; fixed
  Intro/Mission/Partners/Team heights on desktop (responsive below 1080px); Team heading centred
  in its 121px header; partners row shows the first SVG logo, 153px slots, no middle shadow
  (deliberate deviation).
- **Inquiries:** Figma photo background; transparent header/FAQ; translucent form section;
  Do ✓ / Don't ✕ glyphs on badges and rule dots with the Figma colours.
- **Bug found:** a bare colour in `background-image` silently invalidates the whole declaration,
  so the build passed while the background vanished. Use gradient layers for overlays.
- **Assets:** backgrounds shipped as 1440px JPEGs (were 24 MB PNG); `partner-0.svg` added.
- **Species:** Figma photo background with its overlay/fade; transparent page header.
- **Footer:** base footer is `#1A250F` on every page; a 1px `margin-top:-1px` overlap removes the
  sub-pixel seam line above it. The Map silhouette is anchored to the bottom of its section so
  the footer no longer cuts a straight edge across it.
- **Caching:** changed `/images/*` assets are renamed (week-long cache) — e.g.
  `decor/mountain-band.svg`, `map/mountain-footer.svg`.
- **Ops:** `mbg-pg` (Postgres, host 55432) had been stopped; `docker start mbg-pg` restores it.
  Port 5432 is now another project's Postgres, so `.env.local` must keep 55432.
- Evidence: `npm run build` green; `figma-fidelity` audits (no MISMATCH left except the accepted
  partner shadow and the documented font substitution). Plan detail in `docs/REBRAND_PLAN.md`.

### R7 — UI fidelity pass on the rebrand pages (2026-10-26)
- Second `figma-fidelity` audit of all five live pages against the UPDATED HIFRAME canvas;
  **no HIGH findings** (sections/copy/order already correct).
- Fixed the remaining visible drift: About 64px vs Species/Inquiries/nav 80px gutters; white
  nav current link; footer hover; Home internal links opening in a new tab; Species 612px
  cards / 404px media / 91px Load-more rhythm; About curved Mission vector heading + casing +
  insets; Inquiries mountain band, Do's tint, FAQ/contact rhythm and colours; Map mountain
  silhouette, 259px zoom control, canvas shadow and tagline offset.
- Two new Figma vector exports: `public/images/about/mission-title.svg`, the Map mountain and
  zoom icons, and `public/images/decor/mountain-inquiries.svg`.
- `npm run build` green; evidence in `docs/evidence/archive/ui-fidelity-*.jpeg`. Plan-level detail and
  the accepted deviations live in `docs/REBRAND_PLAN.md` → "UI fidelity pass".

### R6 — M3 page rebuilds + M4 map embed (2026-10-25)
- Home, About, Species & Plants and Inquiries rebuilt to the `UPDATED HIFRAME` canvas; the
  `/dos-and-donts` page merged into `/inquiries` (308 redirect).
- Every page now shares one **1440px centred canvas** (`.page`), so wide viewports letterbox
  evenly: nav, sections and footer all stay inside the artboard width.
- Home hero uses the frame's tree photograph; the two curved script lines are the **exact Figma
  vector exports**; the plant band uses a transparent WebP so its wavy edge survives.
- **Explore the Map rebuilt** to frame `300:659`: full-bleed forest photograph, 64px cream
  uppercase title, caption below it, one 1203×1314 map surface and a visual-only zoom pill.
  The Unity canvas is now **transparent** (camera alpha 0 + URP alpha output + an
  alpha-enabled WebGL context), so the island floats over the photograph.
- Ran the `figma-fidelity` subagent over all five pages; fixed its HIGH/MEDIUM findings
  (casing, gutters, Species card body, Inquiries rhythm, footer rhythm) and recorded the
  remaining deviations in `docs/REBRAND_PLAN.md`.
- `npm run build` green; evidence in `docs/evidence/archive/m3-*.jpeg`.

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
  Evidence in `docs/evidence/archive/`.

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
- Evidence in `docs/evidence/archive/admin-*.png` (embedded in PR #2 via the `pr-2-evidence` release).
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
  `idsduv23yzqn7ox01qumczjv`). Evidence in `docs/evidence/archive/admin-05..08-*.png`; Figma-fidelity
  audit on `/inquiries`: no new findings.

### F2 — Species & Plants (2026-10-10)
- Made `/species` dynamic: `species` table (migration `0002_species`), `lib/species.js`, and a
  `DEFAULT_SPECIES` fallback; the six design plants are seeded on first run.
- Admin `/admin/map/plants` (+ `/new`, `/[id]`): add/edit, reorder, publish/hide, delete with an
  inline confirm, and one photo per species. Status tag is freeform; categories are the fixed
  Figma set (`Native, Endemic, Orchids, Vines, Medicinal, Endangered`).
- Photos upload through admin-only `POST /api/media` (`lib/media.js`) into
  `public/uploads/species/`; replacing/removing a species deletes its old file. In production
  `public/uploads/` is a **Coolify volume (5 GB)**, served by nginx at `/uploads/`.
- Verified end-to-end against the local dev DB (create → upload → edit → replace photo →
  reorder → publish/hide → delete; empty-name validation; 401 without a session; bad file type
  rejected). `npm run build` passes; `/species` stays visually identical. Evidence in
  `docs/evidence/archive/species-*.png`; Figma-fidelity audit on `/species`: no new mismatch, and it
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
  deviation (see `PAGES_SPEC.md`). Evidence in `docs/evidence/archive/admin-rentals-*.png` and
  `docs/evidence/archive/rentals-admin-*.png`.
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
  `PAGES_SPEC.md`). Evidence in `docs/evidence/archive/admin-nearby-*.png` and
  `docs/evidence/archive/nearby-admin-*.png`.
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
  `PAGES_SPEC.md`). Evidence in `docs/evidence/archive/book-admin-*.png` and
  `docs/evidence/archive/admin-bookings-*.png`.
- **Merged** via PR #8 (merge commit `ad049be`) and **deployed** 2026-10-13 (deployment
  `vnyye1hwcislbwlln14qyebt`); the container applied migration `0005_bookings` and seeded the four
  visit types + five time slots on start. Verified live: `/book` 200 and serving the DB types,
  slots and closed-weekday note; `/admin/bookings` 307 → `/admin/login`; `POST /api/bookings`
  returns a 422 with a clear message for out-of-range guests.

### F6 — Booking email notifications (2026-10-14)
- Booking notifications are real email: the office is alerted to a new request (reply-to = the
  visitor, so Replying answers the guest), the visitor is acknowledged, and a **Confirmed** /
  **Cancelled** status change emails the visitor — only when the status actually changes. Each of
  the three is independently toggleable.
- Configured in a new admin page **`/admin/settings/email`**: SMTP host/port/secure/user, the
  **app password** (write-only), From name/address, reply-to, notification recipient, the three
  toggles, and **Send test email** which signs in first so a wrong credential shows the
  provider's own error. Target values are Gmail (`smtp.gmail.com`, 465, secure + an **App
  password**).
- Settings live in `site_settings` under `mail_*` keys (`lib/mail-settings.js`) — **no migration**,
  editable with no redeploy. Resolution order is **database (enabled + complete) → `SMTP_*` env →
  log-only** (`SMTP_*` is a development fallback; Mailpit is wired into `compose.yaml`).
- The app password is **encrypted at rest** (AES-256-GCM, key derived from `SETTINGS_SECRET`,
  `lib/mail-secrets.js`). The decrypted value never leaves the server: the admin form receives only
  `hasPassword`, and the `mail_*` keys are deliberately **outside `DEFAULT_SETTINGS`** so the
  public `getSiteSettings()` path can never carry them.
- **A booking is never lost to a mail failure** (`lib/mailer.js`): 4s connect/greeting, 8s socket,
  ~6s caller budget, failures logged with the `MBG-xxxx` reference; the submission still returns
  201. `/api/bookings` now also returns `emailed`, so the confirmation note states what actually
  happened — this finally removed the honest-but-stale "(This demo does not send real email.)" line
  (the email-off copy is recorded as a second state in `PAGES_SPEC.md`).
- `nodemailer@10.1.0` is the only new dependency; it is declared in `next.config.mjs` →
  `serverExternalPackages` (not in Next's default list) and is traced into
  `.next/standalone/node_modules`.
- Verified against the **real production standalone artifact** with a local **Mailpit** capture:
  two mails per submit with correct per-audience reply-to, HTML-escaped visitor input, no duplicate
  on an unchanged status, `201` + `emailed:false` when email is off or SMTP is unreachable (47 ms,
  no stall), **database-over-env precedence proven**, and the encrypted password verified absent
  from the page HTML/flight data. `npm run build` passes. Evidence in
  `docs/evidence/archive/admin-email-settings.png`, `booking-email-confirmation.png`,
  `booking-email-off-confirmation.png`, `booking-emails-mailpit.png`.
- **A real leak was found and fixed during verification** (recorded in the engineering vault as
  *RSC Boundary Secret Leakage*): the admin-form accessor spread the decrypted password into the
  client component's props, so the plaintext was serialized into the page — masking the input hid
  nothing. Only an explicit assertion on the rendered HTML caught it.
- Figma-fidelity audit on `/book`: **no HIGH/MEDIUM findings**; the changed confirmation note is
  byte-identical to the Figma string in its sent state. One pre-existing LOW (calendar row gap 6px
  vs Figma 10px, F5-era) is recorded as an accepted deviation rather than fixed inside a mail PR.
- **Merged** via PR #9 (merge commit `ec57b02`) and **deployed** 2026-10-14 (deployment
  `ife5zjojhcp0zjst8dm9r23u`). No migration to apply. Verified live: all public pages 200,
  `/admin/settings/email` and the other admin routes gated (307 → login), and `POST /api/bookings`
  returns 201 with `emailed:false` (email not configured yet) plus a clear 422 for out-of-range
  guests — which proves the whole route module graph (nodemailer included) loads in the container.
- **Remaining (MBG side):** set **`SETTINGS_SECRET`** in the Coolify app env, create a Google **App
  password** (2FA required), fill in `/admin/settings/email` and use **Send test email**. Until
  then notifications are logged and skipped; bookings are unaffected.

### Station map build refresh (2026-10-21)
- Replaced `public/build/` with the Unity repo's new **2D station map** WebGL build (M6): the old
  isometric/plant map is gone; the embed now shows `map.png` with five clickable `STATION 1–5`
  pins that open a station popup (placeholder text).
- Build: 50.7 MB total (`WebGL.wasm` 26.0 MB, `WebGL.data` 22.1 MB — up from ~15 MB because the
  map is a single 2497x2719 texture). The hand-added **`<base href="/build/">`** was re-added
  after copying the build, as required.
- Fixed a white rim around the map: the source `map.png` carried a transparent gap between the
  island and its baked drop shadow. The artwork was cleaned and the shadow rebuilt tight to the
  silhouette in the Unity repo, then the build was regenerated.
- Verified locally with `npm run build` and `npm start`: `/map` returns 200, the iframe loads
  `/build/index.html`, and the station map renders with working pins/popups. Committed to the
  website repo and **deployed with the rebrand on 2026-10-26**.
- Note for the next deploy: nginx caches `/build/Build/` for a day and Unity filenames are not
  hashed, so returning visitors can keep the old `.wasm`/`.data` until that cache expires (the
  HTML is `no-cache`).

### R1 + R2 — UPDATED HI-FRAME rebrand: plan + M0 shell (2026-10-24)
- Agreed the new Figma canvas **"UPDATED HIFRAME [w/ prototype]"** (`267:179`) as the design
  source of truth and wrote **`docs/REBRAND_PLAN.md`** (node map, IA changes, decisions,
  milestones M0–M5). The previous canvas (`85:2`) is now legacy in `docs/PAGES_SPEC.md`.
- **M0 shipped** on `feat/rebrand`: new palette tokens + `Fleur De Leah` display stand-in for
  the commercial ITC Flora, a 5-link nav with the Book Now CTA, the multi-column footer, and
  restyled shared components (CTAs, chips, search, page header, section headings).
- Replaced the opaque logo with the transparent Figma asset (`public/images/logo-mark.png`;
  renamed so the 7-day `/images/*` cache cannot serve the old file).
- Verified by the user at 1440px and 390px; **PR #10** carries M0 plus the rebrand docs.

### R3 — M1: cut Rentals / Getting Here / Nearby (2026-10-24)
- Removed the three public routes, their admin CRUD (`/admin/rentals`, `/admin/nearby`) and the
  support code: `lib/rentals.js`, `lib/nearby.js`, `RentalExplorer`, `PlaceExplorer`,
  `PhotoCarousel`, `RouteTabs`, the rental/place rows + forms, their server actions, dashboard
  cards and admin nav entries.
- Dropped their seeds (`DEFAULT_RENTALS` / `DEFAULT_PLACES` + categories), the `rentals` /
  `nearby` upload folders, the `Rentals` inquiry topic, and the dead `pages.css` blocks; updated
  the Home quick links, Inquiries copy, `README.md` and `AGENTS.md`, with a dated historical
  banner in `docs/ADMIN_PLAN.md` for F3/F4.
- The `rentals` / `nearby_places` tables (and their photo tables) are **left dormant** — no drop
  migration, no data loss.
- `npm run build` is green and the removed routes are gone from the route table.

### R4 — M2: booking → dynamic external link; F5/F6 backend removed (2026-10-24)
- Added a generic **`booking_url`** setting (`DEFAULT_SETTINGS`, seeded `""`) editable at
  **`/admin/settings`** ("Booking form URL"), validated as an `http(s)://` URL when non-empty.
- Every booking CTA — the nav "Book Now", the footer "Bookings" link, the Home "Book a Visit"
  card, the About "Plan Your Visit" button and the Do's & Don'ts "Continue to Booking" button —
  now opens it in a **new tab**, falling back to **`/inquiries`** when unset. `/`, `/about`,
  `/map` and `/dos-and-donts` became `force-dynamic` so an admin edit needs no redeploy.
- Cut the F5/F6 backend: `/book`, `BookingForm`, `/api/bookings`, `lib/bookings.js`,
  `lib/email.js`, `lib/mailer.js`, `lib/mail-settings.js`, `lib/mail-secrets.js`,
  `/admin/bookings*`, `/admin/settings/email`, the booking/email admin form components and
  server actions, the booking seeds, the `Bookings` inquiry topic, the dead booking CSS, and the
  `nodemailer` dependency + Mailpit/`SMTP_*`/`SETTINGS_SECRET`/`SITE_URL` config.
- The booking tables (`booking_types`, `time_slots`, `blocked_dates`, `bookings`; migration
  `0005_bookings`) are **left dormant** — no drop migration, matching M1's handling of
  `0003`/`0004`. `npm run build` is green and the removed routes are gone from the route table.

### R5 — M2 follow-up: admin save notifications (2026-10-24)
- Requested by the user after verifying M2: **every admin save now announces its outcome** in a
  bottom-right toast (green "✓ …" on success, red "! …" with `role="alert"` on failure;
  auto-dismiss ~4.5 s, dismissible). `app/admin/AdminToast.jsx` holds the provider (mounted by
  `AdminShell`), `<SaveToast state={state} />` (renders nothing; surfaces a `useActionState`
  result) and `<FlashToast />` (reads a `?notice=` code from a redirect and strips it).
- Every mutation reports back: settings, FAQ add/save/delete/reorder, species save/reorder,
  and the inquiry status/note panel (moved into a new client component,
  `app/admin/InquiryUpdateForm.jsx`, so the client never imports the db-backed `lib/inquiries`).
  `createSpeciesAction` → `/admin/map/plants/<id>?notice=species-added`, `deleteSpeciesAction` →
  `/admin/map/plants?notice=species-deleted`. Per-field validation errors stay **inline**.
- **Bug found and fixed while verifying:** `deleteFaqAction` was silent — the FAQ row unmounts
  with its own `<SaveToast>`, so the toast never rendered (proved with a MutationObserver: the
  node was never added). It now redirects to `/admin/faqs?notice=faq-deleted`, the same handover
  the species deletes use. Deleting anything that removes its own row must report via the URL.
- Verified in the browser on the dev server: settings save, FAQ add (form resets)/save/reorder/
  delete, species save/reorder/create/delete, inquiry update, and an error toast (`role="alert"`,
  red). Flash notices appear once, the `?notice=` param is stripped, and a reload does not
  repeat them. `npm run build` is green. Evidence: `docs/evidence/archive/admin-toast-*.jpeg`.
- **Merged** into `main` as `e182f9e` (PR #10) on the user's verification; **since deployed
  with the rebrand** (2026-10-26).

## In progress

- **Nothing open.** Map2 v1 and the species/map alignment + merged admin are merged (`a022adf`,
  PR #17) and deployed; `/map2` is the public Explore Map target while `/map` remains available
  directly.
- R7/R8 remain merged and deployed; remaining non-Map2 work is content/credentials.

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

- **UPDATED HI-FRAME rebrand** — `docs/REBRAND_PLAN.md`. **M0, M1 and M2 done** (tokens +
  nav/footer shell; Rentals/Getting Here/Nearby cut everywhere; booking is now an admin-editable
  external form link with the F5/F6 backend removed). Next: **M3 (page rebuilds)**, then M4 (map
  embed), M5 (admin cleanup + deploy).
- **Configure booking email** (MBG side, no code) for the **current live build**: create a Google
  **App password** (2FA required), set **`SETTINGS_SECRET`** in the Coolify app env, then fill
  `/admin/settings/email` and use **Send test email**. *(The rebrand's M2 removes this flow;
  keep it until the rebrand ships if you still want emails in the meantime.)
- Then the remaining deferred extras (see below).

## Deferred / future

- **Map2 follow-ups** — visually draggable hotspot placement, multi-station species, a real
  content pass replacing the seed copy, and the eventual navigation switch from `/map` to
  `/map2`. See `docs/MAP2_PLAN.md`.
- `03 — Species Detail` + per-species Unity Web builds (superseded for the website by Map2's
  3D viewer).
- Deferred admin extras: inquiry spam protection (Turnstile), inquiry email notifications,
  inquiry delete/archive, roles/audit, announcement banner, Unity map plant data (the map repo's
  `PlantDefinition` ScriptableObjects stay local — decision 16).

## Known issues

- **Analytics undercounts:** only visitors who
  accept the banner are measured, and ad blockers stop GA4.
- **Plant 3D assets exist (2026-10-27).** Five models ship under `public/models/map2/`, and
  species cards link into `/map2`: “View in 3D” (`?species=<id>`) for modeled plants and
  “Find on map” (`?station=<id>`) for mapped ones. The old inert “View 3D profile” placeholder
  and the “models not built” note are gone.
- **The embedded map keeps its native aspect** inside the 1203×1314 Figma box, so the island is
  centre-cropped; the Figma reference is a static image stretched to fill the box. Also, the
  Map zoom pill is visual only — the Unity build owns camera control.
- **Inquiries are the only in-app form.** The booking CTA opens an admin-editable external
  form URL (`booking_url`, in a new tab, `/inquiries` fallback) — there is no `/book` page and
  the app sends no booking email after M2.
- **Placeholder content** in the design (FAQ answers, contact details, some card images);
  species photos are DB-driven where uploaded.
- **Species photos need the production volume.** Uploads write to `public/uploads/`; without
  the Coolify volume mounted at `/app/public/uploads`, they are lost on the next redeploy
  (see `AGENTS.md`). The volume was missing until 2026-10-26, so the six uploaded species
  photos were lost and must be **re-uploaded in `/admin/map/plants`**. Until then the cards show
  the gradient placeholder (a 404 image is hidden by `SpeciesPhoto` in
  `app/SpeciesExplorer.jsx`).
- Build requires outbound network (`next/font/google`).
