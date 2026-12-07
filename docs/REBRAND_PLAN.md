# UPDATED HI-FRAME — Rebrand & Restructure Plan

- **Status:** **historical** (superseded by the RESULT redesign, `docs/REDESIGN_PLAN.md`, shipped 2026-12-07). Was: **implemented and live** — M0–M5 done (M3/M4 shipped 2026-10-25, fidelity pass
  2026-10-26). The 3D viewer remains a Unity-repo follow-up (M4 keeps the 2D station map).
- **Companion documents:** `HANDOFF.md` (live tracker), `PAGES_SPEC.md` (legacy design
  reference), `ADMIN_PLAN.md` (admin/backend).

## Source of truth

The design source of truth moves to a **new canvas** in the same Figma file:

- File: **"INITIAL \"MBG\" WEBSITE"** (`rMr6PAgg6ZPWsDdQwbPGgk`)
- Canvas: **"UPDATED HIFRAME [w/ prototype]"** (`267:179`)
- <https://www.figma.com/design/rMr6PAgg6ZPWsDdQwbPGgk/INITIAL-%22MBG%22-WEBSITE?node-id=267-179>

The old canvas **"HI-FRAME"** (`85:2`) — documented in `PAGES_SPEC.md` — is now the
**legacy** design. This plan supersedes it for all page work.

> The new canvas is still **work-in-progress** (missing pages, placeholder copy). See
> *Canvas gaps* below before treating any section as final.

## What changed

This is a **full visual rebrand plus an information-architecture restructure**, not a polish
pass.

### Design language

| Aspect | Legacy (`HI-FRAME`, `85:2`) | New (`UPDATED HIFRAME`, `267:179`) |
|--------|-----------------------------|-------------------------------------|
| Headings | Inter | **ITC Flora** (bold, lowercase, botanical/script) |
| Body | Inter | Inter |
| Palette | light green `#2c5a36` + peach `#ffe6cd` + mist `#e5f0e5` | dark botanical olive: `#202E13`, `#2D3B21`, `#3E5C43`, `#7C9665`, cream `#E9E991` / `#EBEBAB` / `#BBBB78`; accents `#F091AB` (pink), `#8A38F5` (purple), neutrals `#D9DDD3` / `#C9CDB5` |
| Nav | 9 links + "Book a Visit" | **5 links** (Home, About, Explore Map, Species & Plants, Inquiries) + **"Book Now"** button |
| Footer | ink bar, two lines | multi-column footer: brand + email input, 3 link columns, `© 2026 …`, Privacy / Terms |
| CTA language | "Book a Visit", "Explore the Species" | "Book Now", "See all species", "Meet a Plant", "Watch the video" |

### Canvas structure (node IDs)

| Section | Frame(s) |
|---------|----------|
| Components `300:123` | nav bar, buttons/CTAs, station cards, footer, steps, photos |
| HOME/LANDING PAGE UI/UX VERSIONS `329:1417` | **Landing Page** `270:393` |
| INTERACTIVE MAP UI/UX VERSION `329:1418` | **Explore the Map** `300:659`; **3D Viewer + Hotspots** `329:1431`, `339:276`, `341:313`, `341:336`, `339:262` |
| ABOUT US `332:1460` | **About Us** `300:124` (Hero, Intro, Mission, Partners, Team) |
| SPECIES AND PLANTS `347:528` | **Species and Plants** `347:529` (Page Header, Search + Filters, Species Grid) |
| DO'S AND DONT'S `354:594` | **INQUIRIES** `354:596` (Do's & Don'ts + FAQ + Form + Contact — merged) |
| AFTER BOOKING `355:804` | **SCREEN AFTER BOOK ON FB** `355:855` (confirmation state) |
| DURING BOOKIN `355:953` | `355:956` — a **link-out** note, not a form |

### Functional / IA changes

- **Rentals, Getting Here, Nearby are removed.** They do not appear anywhere on the new
  canvas and are gone from the nav.
- **Booking is no longer a 4-step form.** The new design routes "Book Now" to an **external
  form link** (the `DURING BOOKIN` section is a "direct booking … via … link" note; the
  `AFTER BOOKING` confirmation state is retained). The F5 booking form + admin inbox and the
  F6 booking-email flow become obsolete.
- **Do's & Don'ts merges into Inquiries.** One page holds do/don't cards + FAQ + inquiry form
  + contact column. The legacy *Safety Notes* and *Acknowledge → Continue to Booking*
  sections are dropped.
- **3D species viewer is now designed** (previously deferred) — `3D Viewer + Hotspots` plus a
  species info panel on the map.
- **Species page copy is unchanged** ("every plant has a name and a story", "Tap any card to
  rotate the 3D model…") but is restyled. The "rotate the 3D model" line now ties into the
  3D viewer work (see *Known issues*).

## Decisions (2026-10-24)

1. **Source of truth** — implement against the **UPDATED HIFRAME** canvas (`267:179`); the old
   `HI-FRAME` (`85:2`) is legacy.
2. **Cut** Rentals, Getting Here, Nearby *entirely* — public pages, routes, nav links, admin
   CRUD, seed defaults and code. (Existing DB tables are left dormant; no drop migration.)
3. **Booking → a dynamic external form link.** The "Book Now" CTA opens an admin-editable URL
   (any form service — Google Forms, Typeform, etc. — not tied to one provider), in a new tab,
   with a safe fallback when unset.
4. **Remove the bookings backend** — `/book` form + `/admin/bookings` + booking email (F5/F6).
5. **Merge Do's & Don'ts into Inquiries** (single page, at `/inquiries`, the nav label).
6. **Drop** the legacy *Safety Notes* and *Acknowledge + Continue to Booking* sections.
7. **Font:** ship a **free Google-Fonts lookalike** now (recommended: **Fleur De Leah**;
   alternates Yellowtail / Dancing Script). ITC Flora is a commercial Linotype/Monotype face
   (not on Google Fonts) requiring a paid webfont licence to self-host; the design should
   accept a later one-line swap to the licensed files if MBG buys them.
8. **3D viewer + hotspots is a Unity-repo milestone.** The website only embeds the WebGL
   build; it does not build the 3D viewer. The redesign does not block on it — embed the
   current station map now and swap in the 3D build when it is ready.

## Milestones

| # | Milestone | Status | Scope ||---|-----------|--------|-------|
| **M0** | Rebrand tokens + shell | **done (2026-10-24)** | Rewrite `app/globals.css` tokens (palette + display font); `SiteNav` → 5 links + "Book Now"; new multi-column `SiteFooter`; restyle shared buttons/chips/cards/page-header |
| **M1** | Cut pages | **done (2026-10-24)** | Removed `/rentals`, `/getting-here`, `/nearby`; `/admin/rentals`, `/admin/nearby`; `lib/rentals.js`, `lib/nearby.js`, `PhotoCarousel`, `RouteTabs`, the rental/place explorers + forms; their seeds, dashboard/nav entries, inquiry topic and `savePhoto` folders. DB tables left dormant |
| **M2** | Booking → dynamic link | **done (2026-10-24)** | Add a generic **form-URL setting** (e.g. `booking_url`) editable in admin; make every "Book Now" CTA open it (new tab, fallback when unset); remove the `/book` stepper page, `/admin/bookings`, and `lib/email.js` booking notifications (F5/F6) |
| **M3** | Page rebuilds | **done (2026-10-25)** | **Home** (hero, Plan-Your-Visit steps, Featured Species, map preview), **About** (Hero/Intro/Mission/Partners/Team), **Species** (restyle, same content), **Inquiries** (merged do/don't + FAQ + form + contact). `figma-fidelity` audit each page |
| **M4** | Map embed | **done (2026-10-25; 3D viewer deferred to the Unity repo)** | Keep embedding the current 2D station map build; the **3D viewer + hotspots** is tracked in the Unity repo (fixtures → interaction scripts → WebGL build → copy into `public/build/`, re-add `<base href="/build/">`) |
| **M5** | Admin + deploy | **done (2026-10-26)** | Booking-link setting UI, prune admin nav, `npm run build`, PR, deploy |

### M0 — implemented (2026-10-24, branch `feat/rebrand`)

What shipped:

- **Tokens** (`app/globals.css`): the UPDATED HI-FRAME palette (`--green-deep #202E13`,
  `--green #2D3B21`, `--green-mid #3E5C43`, `--olive #7C9665`, `--olive-cta #8C8C51`,
  `--sand #BBBB78`, `--cream #E9E991`, `--cream-soft #EBEBAB`, `--paper #F2EEDD`,
  `--sage #C9CDB5`, `--stone #D9DDD3`, `--pink #F091AB`, `--purple #8A38F5`), a paper page
  base, and `--font-display`.
- **Display face**: `Fleur_De_Leah` from `next/font/google` as `--font-flora` /
  `--font-display` (single 400 weight).
- **Nav** (`app/SiteNav.jsx`): 5 links (Home, About, Explore Map, Species & Plants, Inquiries)
  + **Book Now**; dark translucent bar, sand links, white 5px-radius CTA, hover states.
- **Footer** (`app/SiteFooter.jsx`): transparent brand mark + "MBG Botanic Gardens" + tagline +
  email field, three columns (Explore / Visit / Contact) with the design's 12px rhythm, and
  the © + Privacy/Terms row (no divider, per the frame).
- **Shared components**: CTAs (`.btn--primary`, `.btn--secondary`, `.btn--peach`,
  `.btn--ghost`, `.btn--olive`), filter chips, search field, page header, section headings.
- **Logo**: replaced the opaque `public/images/logo.png` with the transparent Figma asset as
  `public/images/logo-mark.png` (renamed so the long `/images/*` cache cannot serve the old
  white-background file after deploy).

Accepted deviations / follow-ups recorded for this milestone:

- **"Services" footer slot → "Explore Map"**, and **"Species" → "Species & Plants"** — the
  design's labels reference pages that do not exist in this IA; the repo does not ship inert
  links. (`docs/REBRAND_PLAN.md`, decision 2 + repo convention.)
- **Nav/footer wordmark is the 400-weight script stand-in**, so the visual weight differs from
  ITC Flora Bold 22 (decision 7).
- **Current-page state** in the nav uses cream + 600; the design only defines a hover state.
- **Newsletter field is UI-only** (no subscribe backend) and renders as the design's single
  field, without the previous "→" button.
- **Page headers** use the dark botanical gradient until each page's hero photograph is wired
  in M3 (`--page-header-image` is the hook).
- **"Book Now" still targets `/book`** — M2 replaces it with the configurable external form URL.
- Page bodies (hero, card grids, plan-your-visit, featured species) deliberately still render
  the legacy layout; M3 rebuilds them.

### M1 — implemented (2026-10-24, branch `feat/rebrand`)

What was removed (public):

- Routes `/rentals`, `/nearby`, `/getting-here` plus `RentalExplorer.jsx`,
  `PlaceExplorer.jsx`, `PhotoCarousel.jsx`, `RouteTabs.jsx`.
- `lib/rentals.js`, `lib/nearby.js`; the `rentals` / `nearby_places` seed defaults
  (`RENTAL_CATEGORIES`, `DEFAULT_RENTALS`, `PLACE_CATEGORIES`, `DEFAULT_PLACES`) and their
  seeding block in `scripts/seed.mjs`.
- The dead CSS blocks in `app/pages.css` (rentals, policies, nearby/day-plan, getting-here,
  the gallery lightbox and the admin gallery uploader).

What was removed (admin):

- `/admin/rentals` (+ `/new`, `/[id]`) and `/admin/nearby` (+ `/new`, `/[id]`), the rental /
  place rows and forms, the rental + place server actions in `app/admin/actions.js`, the
  dashboard cards and the `AdminShell` nav entries.
- `savePhoto` folder whitelist reduced to `species`; `/api/media` comment updated.
- The `Rentals` topic in `InquiryForm.jsx` and `lib/validation.js` (the server would otherwise
  accept a topic the UI no longer offers).

What changed elsewhere:

- Home quick links cut to Book a Visit / Do's & Don'ts / Inquiries; Inquiries copy no longer
  mentions rentals.
- `README.md` and `AGENTS.md` describe the admin/public surface without rentals, places or the
  gallery carousel; `docs/ADMIN_PLAN.md` carries a dated banner marking F3/F4 historical.

What was deliberately kept:

- The `rentals`, `rental_photos`, `nearby_places` and `place_photos` tables and migration
  `0003_rentals` / `0004_nearby` (decision 2 — dormant, no drop migration, no data loss).
- `/book`, `/admin/bookings` and the F5/F6 email flow — removed in **M2**, not here.
- Existing uploads on the production volume (`/uploads/rentals`, `/uploads/nearby`) are not
  deleted; nothing references them any more.

Verification: `npm run build` is green and the route table no longer lists the removed routes;
the remaining pages (`/`, `/about`, `/species`, `/inquiries`, `/map`, `/dos-and-donts`, `/book`,
`/admin`) were smoke-tested locally.

Accepted deviations / follow-ups:

- The nav was already 5 links after M0, so M1 removes no nav entry; `SiteFooter` keeps the
  comment recording that Rentals / Getting Here / Nearby are cut.
- Home is still the legacy body with three quick-link cards; M3 rebuilds it.
- **figma-fidelity audit (M1 delta):** 0 MISMATCH. Deferred to M3 with the rest of the legacy
  Home body — the remaining `.card` surface now equals the page gradient bottom (`--mist` =
  `#F2EEDD`) so the three quick-link cards read flat; card radius is 16 vs the design's 24px;
  every card repeats an "Open →" affordance the canvas does not use; and the Do's & Don'ts
  card still targets `/dos-and-donts` (decision 5 moves that content onto `/inquiries` in M3).
  `/inquiries` copy/topics verified clean (the Figma lede still says "rentals"; the repo drops
  it under decision 2).

### M2 — implemented (2026-10-24, branch `feat/rebrand-m2`)

What shipped:

- **`booking_url` setting** — a new generic form URL in `DEFAULT_SETTINGS`
  (`db/content-defaults.mjs`), seeded as `""` and editable in the admin at
  **`/admin/settings`** (the "Booking form URL" field). `saveSettingsAction` validates it as an
  `http(s)://` URL when non-empty.
- **Every booking CTA opens it** — the nav "Book Now", the footer "Bookings" link, the Home
  "Book a Visit" card, the About "Plan Your Visit" button, and the Do's & Don'ts "Continue to
  Booking" button. External links open in a **new tab** (`target="_blank"` +
  `rel="noopener noreferrer"`); when `booking_url` is unset they fall back to **`/inquiries`**
  so no CTA is ever inert.
- **Pages that render the nav/footer now read the setting** — `/`, `/about`, `/map` and
  `/dos-and-donts` are `force-dynamic` (like `/species` and `/inquiries`), so an admin edit
  appears with no redeploy.

What was removed (F5/F6):

- `/book` (`app/book/`), `app/BookingForm.jsx`, `app/api/bookings/route.js`, `lib/bookings.js`,
  `lib/email.js`, `lib/mailer.js`, `lib/mail-settings.js`, `lib/mail-secrets.js`.
- `/admin/bookings` (+ `/[id]`, `/settings`) and `/admin/settings/email`, plus the booking/email
  admin form components (`EmailSettingsForm`, `ClosedWeekdaysForm`, `BookingTypeAddForm`,
  `BookingTypeRow`, `BlockedDateManager`, `TimeSlotRow`, `TimeSlotAddForm`), their server
  actions, dashboard cards and nav entries.
- The booking seeds (`DEFAULT_BOOKING_TYPES` / `DEFAULT_TIME_SLOTS` / `DEFAULT_CLOSED_WEEKDAYS`)
  and their `scripts/seed.mjs` block; the `Bookings` inquiry topic (client + server); the dead
  `booking-*` / `confirm` / `stepper` CSS in `app/pages.css`.
- The booking-email infrastructure: `nodemailer` (package.json + lock), the
  `serverExternalPackages` entry in `next.config.mjs`, and the Mailpit service + `SMTP_*` /
  `MAIL_*` / `SETTINGS_SECRET` / `SITE_URL` env in `compose.yaml` / `.env.example`.

What was deliberately kept:

- The `booking_types`, `time_slots`, `blocked_dates`, `bookings` tables and migration
  `0005_bookings` (dormant — no drop migration, no data loss, same as M1's `0003`/`0004`).
- Orphaned `mail_*` / `closed_weekdays` rows in an existing `site_settings` table (harmless; the
  public `getSiteSettings()` never reads them — they are not in `DEFAULT_SETTINGS`).

Verification: `npm run build` is green and the route table no longer lists `/book`,
`/api/bookings`, `/admin/bookings` or `/admin/settings/email`.

Accepted deviations / follow-ups:

- `booking_url` is folded into the "Contact & hours" admin panel for now; M5 can promote it to
  its own labeled section.
- The legacy Home body still renders the three quick-link cards; M3 rebuilds it.

### M2 follow-up — admin save notifications (2026-10-24, same branch)

Requested by the user after verifying M2 ("show a notification when we are saving anything").

- `app/admin/AdminToast.jsx`: an `AdminToastProvider` (mounted by `AdminShell`, bottom-right
  stack, success = green "✓"/`role="status"`, error = red "!"/`role="alert"`, auto-dismiss
  ~4.5 s, dismissible, respects `prefers-reduced-motion`), plus two consumers:
  `SaveToast` (renders nothing; surfaces a `useActionState` result) and `FlashToast` (announces
  a `?notice=` code handed over by a redirecting action, then strips the param with
  `router.replace` so a reload does not repeat it).
- All mutations report: settings; FAQ add/save/delete/reorder; species save/reorder; inquiry
  status/note. The inquiry Update panel moved to a client component
  (`app/admin/InquiryUpdateForm.jsx`) that takes `statusOptions` as a prop, so no client bundle
  imports the db-backed `lib/inquiries`. Action results were normalised to `{ ok, message }`
  (messages shortened). **Per-field validation errors stay inline** — toasts only report the
  completed outcome, not form field problems.
- **Silent-delete bug found and fixed during verification:** deleting a FAQ removed the row that
  rendered its toast, so the toast never appeared (verified with a MutationObserver — the node
  was never inserted). `deleteFaqAction` now redirects to `/admin/faqs?notice=faq-deleted`,
  matching the species deletes. Rule: *an action that deletes the row rendering its own toast
  must report via a URL notice.*
- Verified in the browser (dev server) across every surface, including an error toast and the
  flash-notice URL stripping; `npm run build` green. Evidence: `docs/evidence/archive/admin-toast-*.jpeg`.

### Verification / workflow

- `npm run build` after each milestone (no lint/test/typecheck script exists).
- Run the **`figma-fidelity`** subagent on every rebuilt Figma-backed page before reporting
  done; resolve findings or record accepted deviations in `docs/REBRAND_PLAN.md`.
- Work on the single `feat/rebrand` branch, with a **PR refresh at each milestone checkpoint**
  (M0, M1, …) carrying test steps + evidence (no self-merge).

## Canvas gaps (WIP — confirm before treating as final)

- **Rentals / Getting Here / Nearby** absent (removed by decision 2).
- **About** is placeholder-heavy (`Card: [Name Surname]`, `Partner logo`, blank images).
- **Booking** is a "link via Facebook Messenger / form" note, not a full flow; the
  `AFTER BOOKING` confirmation card is retained.
- **Do's & Don'ts** lives inside a frame named **"INQUIRIES"** — verify the final merged
  section order and copy.
- Real card imagery is still placeholder; species/rental/nearby photos stay DB-driven where
  the pages survive (species only, after the cuts).

## 3D viewer + hotspots — Unity-repo status

Checked `~/projects/Makiling Botanic Garden Map` (2026-10-24):

- Documents (`PLAN.md` / `HANDOFF.md`, last updated 2026-10-21) still describe the **2D station
  map** (M6) as shipped, with M7 (measurement/optimization) next.
- The working tree holds **uncommitted 3D work**: `Assets/Models/3dMBG.blend` →
  `MakilingTerrain.fbx` + textures, `orchid_parts.glb`, `Assets/Scenes/MakilingTerrain.unity`,
  `Assets/Scenes/OrchidView.unity`, and `Assets/Screenshots/` terrain renders.
- **No interaction/orbit/hotspot scripts, WebGL build, or documentation** for the 3D viewer
  yet — `Assets/Game/Scripts/` still only contains the 2D station-map scripts.

Conclusion: the 3D viewer is **started but not complete**, and belongs to the Unity repo's
roadmap (not this website plan). The site should keep embedding the station map until the 3D
build lands, then swap it in (M4).

> **Superseded for the website (2026-10-27):** the 3D viewer and its Figma UI are now implemented
> natively at `/map2` — PixiJS map + lazy Three.js/R3F model viewer with hotspots — instead of a
> Unity WebGL build. `/map` still serves the Unity station map until Map2 is reviewed and
> accepted. See `docs/MAP2_PLAN.md`.

## Known issues / follow-ups

- The station-map build is prepared in the website repo but **not yet deployed** (see
  `HANDOFF.md`); the 3D work above is uncommitted.
- The Species page says "Tap any card to rotate the 3D model" — reconcile the copy with the
  actual 3D viewer rollout (the per-species viewer is `OrchidView` in progress).
- `booking_url` is implemented (M2): empty default, a "Booking form URL" admin label that
  accepts any form URL, and an `/inquiries` fallback when unset.
- **M1 and M2 are complete** — no dangling rental/nearby **or** booking/mail imports remain and
  `npm run build` is green. The route table no longer lists the removed routes.

## Suggested build order

1. **M0** rebrand tokens + nav/footer (visual foundation for everything else).
2. **M1** cut pages (removes noise before rebuilding).
3. **M2** booking → dynamic link (independent of page styling).
4. **M3** page rebuilds (Home → About → Species → Inquiries).
5. **M4** map embed (station map now; 3D later).
6. **M5** admin cleanup + deploy.

## M3 — page rebuilds + map embed (2026-10-25)

Rebuilt Home, About, Species & Plants, Inquiries and Explore the Map against the
`UPDATED HIFRAME` canvas, then audited every page with the `figma-fidelity` subagent.

### Layout

- **One 1440 canvas for every page.** `.page` is now `max-width: 1440px; margin-inline:auto;
  overflow:hidden; position:relative` (`app/globals.css`). Nav, sections and footer all live
  inside it, so a wide viewport letterboxes evenly instead of letting sections escape to
  full-bleed. The nav is absolutely positioned inside `.page`, so it overlays the hero as the
  artboard does. Gutters use the dark page field (`body` background `--green-deep`) on every
  page. This supersedes the earlier per-section full-bleed treatment.
- **Section gutters 64px** on About/Species/Inquiries (`.about-page .shell` …), matching the
  frames; Home keeps its own artboard coordinates.

### Type

- **Display face is Inter Bold, not Marcellus/Fleur De Leah.** The design nominally uses
  **ITC Flora Bold** (commercial, not supplied); the Figma renders fall back to an
  Inter-style sans, so `--font-display` and `--font-script` both map to Inter at weight 700
  (`app/layout.jsx` loads Inter only). Headings that the frames set in caps now carry
  `text-transform: uppercase` (About hero/team/garden, Species header, Map title).
- Home hero H1 stays **64/65px** to match the *rendered* frame. The Figma API reports 76/78px,
  but the 1440 render measures a ~49px cap height, i.e. ~64–68px; the render is the reference.

### Home

- Hero photo replaced with the frame's tree photograph (`imageRef 77b8203e…`) →
  `public/images/hero.jpg` (1440×1920), painted with `<Image fill>` behind the two Figma
  gradients.
- **Curved script lines are the exact Figma vector exports** (`public/images/decor/script-top.svg`,
  `script-bottom.svg`), placed at the measured ink offsets. This replaces the earlier
  approximated `textPath`, which could not reproduce ITC Flora's rotated glyphs.
- Plant band uses the transparent PNG-derived `public/images/home/plant-band.webp` (41 KB) so
  the wavy top edge survives; waves are the Figma node boxes with `object-fit: contain`.
- Horizontal overflow is clipped by `.landing`/`.page`.

### Explore the Map (M4)

- Rebuilt from the cream card layout to the Figma composition: a full-bleed forest photograph
  (`public/images/map/forest-bg.webp`, 1440×2244) with the two Figma overlays, a 64px cream
  uppercase `EXPLORE THE GROUNDS` title, the italic caption **below** it, a single 1203×1314
  map surface at (118, 569) and the 122px zoom pill at (1199, 1540). The `SELECTED ZONE`
  sidebar and the static map thumbnail were removed; they are not in frame `300:659`.
- **Zoom buttons are visual only** for now (the Unity build owns camera control).
- **The Unity canvas is transparent** so the island floats over the photograph, as designed.
  Requires three things, all applied: camera clear alpha 0 in the scene (and in
  `MapSceneBuilder`), URP `m_AllowPostProcessAlphaOutput` enabled, and
  `webglContextAttributes.alpha` in the generated `public/build/index.html`. See the Unity
  project's `docs/HANDOFF.md`.
- The embedded build keeps its **native aspect**, so the island is centre-cropped inside the
  1203×1314 frame; the Figma reference is a static image stretched to fill that box. Accepted.

### Data layer

- `getFaqs` / `getSiteSettings` / `getPublicSpecies` no longer log an error when
  `DATABASE_URL` is unset: "no database configured" is a supported mode that returns
  `db/content-defaults.mjs`. `lib/db.js` exposes `isDatabaseConfigured()`; genuine database
  failures still log.

### Audit outcome (figma-fidelity)

All five pages were audited against frames `270:393`, `300:124`, `347:529`, `354:596` and
`300:659`. Fixed from that report: Map rebuild; About casing + 64px gutters + team/garden
spacing; Species lede second sentence, hidden scientific/description (cards back to 612px),
status-tag size/colour, full-opacity "View 3D profile", always-visible "Load more"; Inquiries
FAQ 80px/40px rhythm, italic 16px Do's eyebrow, 112px head→cards clearance; footer 37px brand
gaps, `#1A250F` fill on About/Species/Inquiries, sentence-case "Explore"; nav contained in the
canvas.

Accepted deviations (not defects):

- Inter Bold in place of ITC Flora Bold, and Home's 64/65px hero type (render-matched).
- Photographic page backdrop: **About** uses the Figma page image (`about-background.jpg`,
  1440px) with the olive wash and green fade; **Inquiries** uses its Figma photo
  (`inquiries/inquiries-background.jpg`) with the same overlay, and its form section is the
  translucent `rgba(32,46,19,0.46)` from the frame; **Species & Plants** uses the same Figma photo
  with its own overlay (`rgba(31,58,36,0.49)` + the cream fade) and a transparent page header.
- Mountain band silhouettes (`decor/mountain-band.svg`, `decor/mountain-band-inquiries.svg`) are filled
  `#1A250F` (the footer colour) instead of the Figma `#202E13`, and the SVGs' extra 20% black
  shade layer is removed. That shade made the band render darker than the footer. The band now
  reads as one piece with the footer on About, Species and Inquiries.
- Map: the mountain silhouette (`map/mountain-footer.svg`) uses `#1A250F` so it shows against
  the section; the base `.footer` is now `#1A250F` (Figma footer fill) on every page. The
  silhouette is anchored to the bottom of the map section (`bottom: 0`) so it meets the footer
  like the other pages' bands — pinning it to a fixed `top` left it 104px behind the footer,
  which cut its outline with a straight edge.
- Image renames: changed decor/map SVGs were given new filenames because `/images/*` is cached
  for a week (`next.config.mjs`), so an edited file would stay stale in browsers.
- About → Partners: the middle logo has **no** drop shadow, although Figma `346:426` has
  `0 4px 4px rgba(0,0,0,0.25)`. Removed at the user's request.
- Home mid gradient stays flat `#202E13` at ≥1200 for the same reason.
- Decorative wave ribbons use the exported hairline vectors rather than a 50px stroke; at
  render size the difference is confined to the stroke texture.
- `/species` lists only species linked to a published station (2026-10-27); each card has one
  action: “View 3D profile” → `/map2?species=<id>` when the plant has a model, otherwise
  “Find on map” → `/map2?station=<id>`. Species photos are gradient placeholders without a
  database (see "Canvas gaps").
- `/species` lede second sentence is “Explore modeled plants in 3D, or find them on the garden
  map.” instead of the frame's “Tap any card to rotate the 3D model and read the plant's
  profile.” — the cards are links, not tappable surfaces (2026-10-27).
- Species card action hover (`#E9E991` + underline) is an extra state the frame does not define
  (2026-10-27).

## UI fidelity pass — rebrand pages (2026-10-26)

A second `figma-fidelity` pass audited all five live pages (`/`, `/about`, `/map`,
`/species`, `/inquiries`) against the same UPDATED HIFRAME frames and fixed the drift that
survived M3. No HIGH findings: section order, copy and controls were already correct.

Fixed:

- **Gutters** — About keeps the frame's **64px**; Species and Inquiries returned to **80px**;
  the nav is **80px on every page** (the old 64px override also shrank the nav on About).
- **Nav current link** — `#FFFFFF` / 600, matching the frames. This supersedes the M0 note
  that only a hover state existed.
- **Footer links** — hover is `#F2EEDD` at weight 400 with no underline (component `298:88`).
- **Home** — the hero "Explore the Map" CTA and the map-preview card no longer open the
  internal `/map` route in a new tab.
- **Species** — cards are exactly **612px**, media **404px**, the invisible scientific/
  description lines are out of flow, the card body starts **18px** below the photo, and
  "Load more species" sits **91px** below the grid with the frame's `#2C5A36` border/text.
- **About** — the Mission heading is the **exact Figma vector export**
  (`public/images/about/mission-title.svg`, 626px, curved path and uppercase), Mission padding
  is `10px 0 42px`, the three steps are equal columns inset **13px**, "Partner institutions"
  renders uppercase, the team heading gap is **37px**, and "Our garden" is inset to **93px**.
- **Inquiries** — the **mountain band** above the footer is restored (exact Figma SVG), the
  extra dark tint over the Do's band is gone, section padding is `64px 0 40px`, the FAQ
  question→answer gap is 10px, the FAQ/form/contact colours match (`#21211C`, `#2C5A36`,
  `#5B5B52`), the contact column gap is 20px and inputs are 48px tall.
- **Explore the Map** — the Figma **mountain silhouette** is added at page y2010 (x −38)
  from its vector export, the **zoom control** is 259px tall (2 × 122px buttons, 15px gap,
  87.69px charm icons) instead of 123px of text glyphs, the map surface carries the frame's
  `0 13 22.7 rgba(6,10,7,1)` shadow, and the tagline sits 103px below the title.

Accepted after this pass (not defects):

- **Do's/Don't circles stay empty** — commit `7734ebe` removed the ✓/✕ glyphs at the user's
  request ("like the design"). The API still reports glyph text nodes, but the shipped
  decision is the empty circle.
- **Mountain band heights** — the Figma SVGs carry their drop-shadow bleed (About/Species
  423px, Inquiries 384px against 396/357px frame boxes), so the bands render slightly taller
  and stack above the footer rather than tucking under it.
- **Nav vs page-header offset** — Species/Inquiries keep the nav in flow, so their page
  header starts 23px lower than the artboard's y95 origin. The title/copy spacing is correct.
- **Home featured-header shadow** (`0 4 4 rgba(0,0,0,.25)`) is not applied to the title block;
  the rest of the featured band matches.
- **Map pins + STATION chips** are supplied by the Unity build, not the website DOM.

