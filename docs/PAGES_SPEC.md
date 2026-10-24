# MBG Website — Additional Pages Spec

- **Companion documents:** `HANDOFF.md` (live progress). `README.md` / `AGENTS.md` cover the
  existing site, static-export constraints, and deployment.
- **Source of truth for design:** Figma file **"INITIAL \"MBG\" WEBSITE"**
  (`rMr6PAgg6ZPWsDdQwbPGgk`), canvas **"HI-FRAME"** (`85:2`).
  <https://www.figma.com/design/rMr6PAgg6ZPWsDdQwbPGgk/INITIAL-%22MBG%22-WEBSITE?node-id=85-2>
- **Purpose:** define the 7 additional pages to build from the HI-FRAME designs, so
  implementation can proceed without re-reading Figma each session.
- **Status:** implemented on branch `feat/additional-pages` (see `HANDOFF.md`); this document
  remains the design reference.

> **⚠️ Legacy design (as of 2026-10-24).** The **"HI-FRAME"** canvas (`85:2`) documented here
> has been superseded by the new **"UPDATED HIFRAME [w/ prototype]"** canvas (`267:179`), which
> rebrands the site and restructures the IA. See **`docs/REBRAND_PLAN.md`** for the new
> source of truth, decisions and milestones. Keep this document as the historical reference for
> the pre-rebrand build; **do not implement new work against it.**

## Scope

Build these pages from the HI-FRAME designs; all are implemented (the `Species Detail` page
remains out of scope):

| # | Page (Figma)            | Figma node | Route              |
|---|-------------------------|------------|--------------------|
| 04 | All About MBG          | `100:1356` | `/about`           |
| 05 | Species & Plants       | `103:1460` | `/species`         |
| 06 | Rentals                | `104:1608` | `/rentals`         |
| 07 | Getting to MBG         | `122:178`  | `/getting-here`    |
| 08 | Do's & Don'ts          | `122:276`  | `/dos-and-donts`   |
| 09 | Nearby in UP           | `122:379`  | `/nearby`          |
| 10 | Inquiries              | `122:488`  | `/inquiries`       |
| 11 | Bookings               | `122:589`  | `/book`            |

Already built: `01 — Home` (`85:3`) and `02 — Interactive Map` (`95:1210`).
Not requested: `03 — Species Detail` (`97:1267`) — deferred until per-species Unity Web builds exist.

## Fixed constraints (from `AGENTS.md`)

- **Static export** (`output: "export"`, `images.unoptimized`). No route handlers, server
  actions, middleware, or anything requiring a server. Routes export to flat files
  (`/about` → `out/about.html`); `nginx.conf` `try_files` maps `$uri.html` for clean URLs, so
  new routes need no config.
- **No lint/test/typecheck script.** `npm run build` is the only verification step; it needs
  outbound network (`next/font/google`).
- Interactions must be **client components** (`"use client"`) — forms, steppers, filters,
  accordions, calendar.
- Reuse existing shared pieces: `app/SiteNav.jsx`, `app/SiteFooter.jsx`, the design tokens and
  utility classes in `app/globals.css` (`.shell`, `.btn`, `.section-eyebrow`,
  `.section-title`, `.page` gradient). Existing code uses **relative imports**.
- Do **not** wire up nav links, forms, or "Book a Visit" beyond what this spec says without
  confirmation. Content placeholders in Figma (`[rate]`, `[contact number]`, …) must be
  handled deliberately (see Open Questions).

## Shared design system (observed across HI-FRAME)

Reuse/extend the tokens already in `globals.css`:

- Colors: green `#2c5a36`, ink `#21211c`, peach `#ffe6cd`, mist `#e5f0e5`, stone `#d1d1cc`,
  page gradient `#d3fae1 → #8ac142`, muted text `#5B5B52`, tag bg `#E5F0E5`.
- Type: Inter. Observed sizes per page: page eyebrow italic 16, H1 44–52, section title
  36–44, card title 22, body 15–17, meta 13–14, chip/tag 12–13 (600).
- Layout: 1440 max width, section padding `64–100px 80px`, grid gaps 12–40px.
- Buttons: solid green pill (primary), white pill w/ green border (secondary), peach pill.
- Repeated patterns to componentize:
  - **Nav Bar** — ships the **expanded 9-link set on every page** (decision 2026-10-08):
    Home, About MBG, Explore Map, Species & Plants, Rentals, Getting Here, Do's & Don'ts,
    Nearby, Inquiries, plus the **Book a Visit** CTA. `Getting Here` has no page yet, so its
    link stays an inert `#` (matching the existing convention for unbuilt pages).
  - **Footer** — identical everywhere (ink bar, two lines).
  - **Page Header** — italic eyebrow + H1 + lede; some pages add a rule/height variant.
  - **Filter chips row** — horizontally scrollable pill row.
  - **Card** — image (200px) + body (tag, title, description, meta, action).
  - **Section Heading** — eyebrow + title (centered or left).
  - **Form field** — label + input (shared by Inquiries and Bookings).

---

## 04 — All About MBG → `/about`

Sections in order:

1. **Page Header** — *not present in Figma*; the page opens directly on "Our Story". Decide
   whether to add a standard page header (see Open Questions).
2. **Our Story** (`100:1371`) — two columns: copy left, founding photo right.
   - Eyebrow `OUR STORY`
   - H2: "Grown with care, shared with everyone"
   - Body: "MBG Botanic Gardens began as a small teaching plot and has grown into a living
     classroom for the community — every path, label, and bloom tended by hand."
3. **MBG at a Glance** (`100:1377`) — eyebrow `AT A GLANCE`, title "Makiling Botanic Garden
   in numbers", 4 stat cards:
   - `300 ha` — Sanctuary on the slopes of Mt. Makiling Forest Reserve
   - `1963` — Year MBG was established
   - `1984` — Designated an ASEAN Heritage Park
   - `UPLB` — Managed by the University of the Philippines Los Baños
4. **What Makes MBG Special** (`100:1394`) — eyebrow `WHY IT MATTERS`, title "A living
   repository of Philippine biodiversity", 3 pillar cards with icon + title + body:
   - "Biodiversity conservation" — "Home to endemic and native species such as the Jade Vine,
     Rafflesia manillana, and the woody vine kabatete."
   - "Environmental education" — "A living classroom where visitors learn about plants,
     ecology, and why habitats are worth protecting."
   - "Research & ecotourism" — "An active site for ecological research and responsible,
     nature-based tourism."
   - CTA row: **Explore the Species** (→ `/species`), **Plan Your Visit** (→ `/book`).
5. **Visiting Hours + Directions** (`100:1419`) — peach-tinted (`rgba(255,255,255,.32)` over
   page gradient) with eyebrow `PLAN YOUR VISIT`. Two-column: a **Visiting Hours** card
   ("Tue – Sun 8:00 AM – 5:00 PM", "Monday Closed for maintenance") and a **mini-map** embed.
6. **Footer** — shared.

## 05 — Species & Plants → `/species`

1. **Nav Bar** (`103:1592`) — the design shows the short 6-link nav here, but per the
   2026-10-08 decision every page ships the expanded 9-link nav.
2. **Page Header** — italic eyebrow "every plant has a name and a story", H1 "Species &
   Plants", lede "Browse the flora of Makiling Botanic Garden. Tap any card to rotate the 3D
   model and read the plant's profile."
3. **Search + Filters** (`103:1479`) — search field ("⌕ Search by common or scientific name")
   and chips: All, Native, Endemic, Orchids, Vines, Medicinal, Endangered.
4. **Species Grid** (`103:1497`) — 6 cards in a 3×2 grid + "Load more species" button.
   Cards (tag / name / scientific / description):
   - `VULNERABLE` · Jade Vine · *Strongylodon macrobotrys* · "Turquoise flower clusters that
     hang like lanterns from a woody vine."
   - `RARE · PARASITIC` · Rafflesia manillana · *Rafflesia manillana* · "A rare parasitic
     flower with no leaves, stems, or roots of its own."
   - `NATIVE` · Kabatete · "Woody vine" · "A robust woody vine of ecological and cultural
     importance."
   - `ENDANGERED` · Waling-Waling Orchid · *Vanda sanderiana* · "The \"queen of Philippine
     orchids,\" endemic to Mindanao."
   - `NATIVE` · Narra · *Pterocarpus indicus* · "The national tree — saplings grow along the
     Native Species Trail."
   - `NATIVE` · Philippine Ground Orchid · "Native lowland orchid" · "A hardy orchid found
     along the shaded lowland trails."
   - Cards are **non-navigating for now** (decision 2026-10-08). A Unity Web build for the
     individual species (rotate the 3D model) is planned for a later milestone; the Species
     Detail page (`03`) will be built once those assets exist.
   - **Content is now database-backed** (2026-10-10, F2): the cards read from the `species`
     table (`lib/species.js`) and are edited in `/admin/species`. A card shows the species'
     **uploaded photo** when one exists, otherwise the same grey placeholder. The filter chips
     stay the fixed set (`Native, Endemic, Orchids, Vines, Medicinal, Endangered`); search and
     the disabled "Load more species" button are unchanged.
5. **Help Strip** (`103:1558`) — "Can't find a plant?" + "Ask the MBG team about any species,
   label, or 3D model you spotted on your walk." + **Send an Inquiry** button (→ `/inquiries`).
6. **Footer** — shared.

## 06 — Rentals → `/rentals`

1. **Nav Bar** (`104:1609`) — expanded 9-link nav.
2. **Page Header** — italic "a place to gather, rest, and celebrate", H1 "All Rentals", lede
   "Reserve spaces, equipment, and services for your visit — from picnic spots to function
   halls."
3. **Rental Filters** (`104:1627`) — chips: All rentals, Venues, Equipment, Tours & Services.
4. **Rentals Grid** (`104:1636`) — 6 cards (3×2). Card fields: image, type tag, title,
   description, meta (capacity / rate — currently placeholders), **Reserve** button.
   - `VENUE` · Picnic Grounds & Cottages · "Shaded spots for family and group picnics."
   - `VENUE` · Function Hall / Pavilion · "Covered space for seminars, reunions, and small
     events."
   - `VENUE` · Event Lawn · "Open grounds for weddings, prenups, and gatherings."
   - `EQUIPMENT` · Tables, Chairs & Picnic Sets · "Add-on equipment for your reserved space."
     · Capacity: Per set
   - `SERVICE` · Guided Tour Package · "Trained guides walk you through trails and plants."
   - `SERVICE` · Photo & Video Shoot Permit · "Permit for prenup, commercial, or film
     shoots." · Capacity: Per shoot
   - Meta currently show `Capacity: Up to [__] guests` and `Rate: ₱ [rate]` (placeholders).
5. **How Renting Works** (`104:1712`) — eyebrow `HOW IT WORKS`, title "Rent in four simple
   steps": 1 Choose a rental · 2 Select your date (closed Mondays) · 3 Send your request ·
   4 Confirm & pay.
6. **Rental Policies** (`104:1737`) — "Good to know" + bullets: availability/advance booking;
   damages chargeable; follow the Do's & Don'ts. CTA row: **Go to Bookings** (→ `/book`),
   **Ask about a rental** (→ `/inquiries`).
7. **Footer** — shared.

## 07 — Getting to MBG → `/getting-here`

1. **Nav Bar** (`122:179`) — expanded 9-link nav; the nav label "Getting Here" points here.
2. **Page Header** — italic "follow the path to the gardens", H1 "How to Get to MBG", lede
   "Directions from Metro Manila, nearby towns, and within UP Los Baños."
3. **Route Tabs** (`122:197`) — chips: From Metro Manila, From Calamba / Santa Rosa,
   Within UPLB, By car.
4. **Route + Map** (`122:206`) — route steps (left) + map preview (right) + buttons.
   Only **"From Metro Manila"** is filled in Figma (heading "Commute from Metro Manila"):
   1 Ride a bus bound for Los Baños ("Take a Los Baños–bound bus from Buendia, Cubao, or PITX.
   Travel time is about 2–3 hours depending on traffic."); 2 Get off near the UPLB gate
   ("Tell the conductor you are heading to UP Los Baños and alight near the main gate.");
   3 Take a jeepney or tricycle to MBG ("Ride toward the Makiling Botanic Garden entrance.
   Ask the driver for \"Botanic Garden.\""); 4 Register at the entrance ("Sign in, pay
   entrance fees, and pick up your trail map before walking in."). The other three tabs have
   no route content in Figma (decision 2026-10-08: render placeholders). Map buttons:
   **Open in Google Maps** (external link) and **Download printable trail map** (no asset yet —
   disabled placeholder). Map preview is a placeholder.
5. **Quick Facts** (`122:241`) — 3 cards: TRAVEL TIME ("About 2–3 hrs from Metro Manila by
   bus"), OPENING HOURS ("Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays"), PARKING ("Available
   near the entrance · [confirm capacity & fee]").
6. **Before You Go** (`122:252`) — eyebrow `BEFORE YOU GO`, title "Pack and plan", checklist:
   bring drinking water and sunscreen; wear closed, comfortable shoes; check the weather;
   carry a valid ID and your booking confirmation.
7. **Footer** — shared.

## 08 — Do's & Don'ts → `/dos-and-donts`

1. **Nav Bar** (`122:277`) — expanded 9-link nav.
2. **Page Header** — italic "protecting the garden starts with us", H1 "Do's & Don'ts", lede
   "Simple rules that keep the plants, the wildlife, and every visitor safe."
3. **Do's and Don'ts** (`122:295`) — two cards:
   - **Do** (✓): stay on marked trails; carry trash out; keep distance from wildlife; follow
     staff/guide instructions; bring water + comfortable shoes; take only photos, leave only
     footprints.
   - **Don't** (✕): pick/uproot/collect plants or seeds; feed or chase animals; litter, smoke,
     or start fires; play loud music/noise; enter closed or restricted zones; touch labeled
     specimens or signage.
4. **Safety Notes** (`122:355`) — eyebrow `STAY SAFE`, title "Good to know before you walk",
   3 cards: Weather & trails (slippery after rain — check forecast/ask staff); Emergency
   contacts (`[contact number]` placeholders); First aid (nearest staff/guard, entrance).
5. **Acknowledge** (`122:369`) — checkbox "I have read and agree to follow the MBG
   guidelines." + **Continue to Booking** button (→ `/book`).
6. **Footer** — shared.

## 09 — Nearby in UP → `/nearby`

1. **Nav Bar** (`122:380`) — expanded 9-link nav.
2. **Page Header** — italic "more to discover around Los Baños", H1 "Other Places to Visit in
   UP", lede "Make a day of it — explore museums, heritage walks, and green spaces around UP
   Los Baños."
3. **Place Filters** (`122:398`) — chips: All places, Museums, Tours & Walks, Parks & Nature.
4. **Places Grid** (`122:407`) — cards (image, type tag, title, description, + 2 meta lines
   left blank in Figma — likely distance/travel time; see Open Questions):
   - `MUSEUM` · UPLB Museum of Natural History · "Natural history exhibits and a virtual
     museum of Philippine biodiversity."
   - `WALKING TOUR` · PASEO UPLB Campus Heritage Walk · "A guided walk through the historic
     landmarks of the UPLB campus."
   - `EDU-TOUR` · Tipaklong EduTour · "An educational tour built around biodiversity and
     conservation."
   - `PARK` · Carabao Park · "A well-known green space on campus, good for a rest between
     stops."
   - `NATURE` · Mt. Makiling Forest Reserve · "The forest that surrounds MBG, with trails and
     viewpoints."
   - "More places coming soon" card.
5. **Sample Day Plan** (`122:459`) — eyebrow `MAKE A DAY OF IT`, title "A sample day around
   UP Los Baños": Morning "Walk the MBG trails"; Midday "Visit the Museum of Natural
   History"; Afternoon "Join the PASEO Heritage Walk".
6. **Nearby Map** (`122:476`) — eyebrow `SEE HOW THEY CONNECT`, title "Places near MBG, on one
   map", a map with MBG + nearby pins, CTA **Open Full Map →** (→ `/map`).
7. **Footer** — shared.

## 10 — Inquiries → `/inquiries`

1. **Nav Bar** (`122:489`) — expanded 9-link nav.
2. **Page Header** — italic "we would love to hear from you", H1 "Inquiries", lede "Questions
   about visiting, rentals, or bookings? Send us a message and the MBG team will get back to
   you."
3. **Form + Contact** (`122:507`) — two columns:
   - **Inquiry Form**: Full name, Email address, Phone (optional), Topic (select — options
     TBD), Message; consent checkbox "I agree to the handling of my details under the Data
     Privacy Act of 2012."; **Send Inquiry** button.
   - **Contact Column**: "Contact MBG" card with Facebook Messenger `[Official MBG page]`,
     Email `[official email address]`, Phone `[contact number]`, Office hours "Tue – Sun,
     8:00 AM – 5:00 PM · Closed Mondays", Location "Makiling Botanic Garden, UPLB, Los Baños,
     Laguna"; plus a Response-time card ("We usually reply within `[__]` business days.").
4. **FAQ** (`122:560`) — eyebrow `FREQUENTLY ASKED`, title "Quick answers before you ask",
   accordion. Questions present; **answers are not written** in Figma except the first
   (`[Entrance fee details — to be provided by MBG]`):
   - How much is the entrance fee?
   - Do I need to book in advance?
   - Can I bring my own food and drinks?
   - Are guided tours available?
   - Is the garden suitable for kids and seniors?
5. **Footer** — shared.

## 11 — Bookings → `/book`

1. **Nav Bar** (`122:590`) — expanded 9-link nav.
2. **Page Header** — italic "save your spot in the garden", H1 "Book Your Visit", lede
   "Reserve a day visit, guided tour, group visit, or rental in a few steps."
3. **Booking Stepper** (`122:608`) — 4 steps: 1 Visit type · 2 Date & time · 3 Your details ·
   4 Confirm (connected by a rule line).
4. **Booking Form + Summary** (`122:628`) — two columns:
   - **Form**:
     - Step 1 **Choose your visit type** — 4 options: Day Visit ("Walk the trails at your own
       pace."), Guided Tour ("Learn with a trained garden guide."), Group Visit ("For groups of
       10 or more."), Rental ("Reserve a venue or equipment.").
     - Step 2 **Pick a date and time** — month calendar (October 2026 shown, ‹ › nav), weekday
       row, day grid (1–31), "AVAILABLE TIMES" chips (8:00, 9:00, 10:00 AM; 1:00, 2:00 PM),
       GUESTS stepper (default 2), note "Mondays are closed for maintenance."
     - Step 3 **Your details** — Full name, Email address, Mobile number, Special requests
       (optional, e.g. wheelchair access).
   - **Booking Summary**: Visit type, Date, Time, Guests, divider, Estimated total `₱ [amount]`,
     **Confirm Booking** button, note "You will receive a confirmation by email. Cancellation
     policy: `[to be provided by MBG]`.", link "Read the Do's & Don'ts →".
5. **Confirmation State (Step 4)** (`122:806`) — "STEP 4 · CONFIRMATION" / "What visitors see
   after booking": success icon, "You're booked!", "Sat, Oct 17, 2026 · 10:00 AM · 2 guests ·
   Reference no. MBG-0000", email/ID note, CTAs **Add to calendar** and **Back to Home**.
6. **Footer** — shared.

---

## Content placeholders (need real values or an explicit "leave as placeholder" decision)

| Field | Figma placeholder |
|-------|-------------------|
| Rental rates / capacities | `₱ [rate]`, `Capacity: Up to [__] guests` |
| Booking total | `₱ [amount]` |
| Cancellation policy | `[to be provided by MBG]` |
| Entrance fee | `[Entrance fee details — to be provided by MBG]` |
| Emergency / contact numbers | `[contact number]` |
| Email / Facebook | `[official email address]`, `[Official MBG page]` |
| Response time | `[__] business days` |
| Inquiry "Topic" options | not enumerated |
| FAQ answers (4 of 5) | blank |
| Nearby card meta lines | shown as two freeform lines (distance + travel time) since F4, 2026-10-13 |

Card images in Figma are reused placeholders (e.g. `[img] Jade Vine photo`) — real photography
is not attached to most cards yet. As of F2 (2026-10-10) MBG can upload real photos per species
in `/admin/species`; cards without one keep the placeholder. Rentals (F3) and nearby places (F4)
additionally support multi-photo galleries.

## Decisions (2026-10-08)

Resolved with the user:

1. **Deliverable timing** — docs first; implementation starts after review.
2. **Navigation / IA** — the **expanded 9-link nav ships on every page**, including Home.
   `Getting Here` is in the nav but has no page yet, so its link stays an inert `#`.
3. **`07 — Getting to MBG`** — nav label **"Getting Here"**, route **`/getting-here`**; the
   three tabs without Figma route steps render **placeholders**. (Was deferred, then built
   2026-10-08.)
4. **Forms** — ship as **static UI for now**. A **backend server will be built later** (with
   additional functionality); forms will be wired to it then. Until then they validate and
   show a success/local state only, with no real submission. *(Superseded 2026-10-10 for
   **inquiries**, which now submit to a Postgres-backed API and are handled in `/admin`; the
   other forms remain UI-only — see `docs/ADMIN_PLAN.md`.)*
5. **Booking depth** — **functional client-side flow**: working stepper, calendar (past dates
   and Mondays disabled), live summary, and a confirmation state with a client-generated
   reference. No payments and no persistence.
6. **Content** — **keep visible placeholders** (`[rate]`, `[amount]`, FAQ answers, contact
   details, `[to be provided by MBG]`) so nothing looks like final copy.
7. **Species Detail (`03`)** — species cards are **non-navigating for now**. A **Unity Web
   build per species** (rotatable 3D model) is planned; the detail page follows once those
   assets exist.
8. **Routes** — use the proposed routes in the Scope table.
9. **Fidelity** — **pixel-match the 1440 Figma frames** using the existing tokens/components.

### Deferred / future milestones

- `03 — Species Detail` + per-species Unity Web builds.
- Backend server: real inquiry/booking submission, availability, admin, and whatever other
  functionality is scoped later. **See `docs/ADMIN_PLAN.md`** for the agreed plan (2026-10-10):
  custom admin + API + Postgres, dynamic delivery, inquiries first.

## Design fidelity (audit)

A read-only Figma-fidelity audit (see `AGENTS.md` and `.opencode/agents/figma-fidelity.md`) was
run over the 8 built pages; the first pass found ~56 mismatches, a fidelity pass resolved ~50
of them, and a re-audit found **no HIGH-severity findings** (remaining items are MEDIUM/LOW
polish). Fixes applied: page-header styling, filter chips, card surfaces/radii/media, type
scale, Do/Don't cards, Getting-Here route steps + map, Nearby cards/meta, Inquiries surfaces,
Booking visit-type row/calendar/stepper/summary, card actions, and rental tags/rate/policies.

**2026-10-10 (inquiries → backend):** `/inquiries` was re-audited after it became DB-backed.
No HIGH-severity findings and **no new mismatches**; the only functional change is that the
form now really submits ("Thank you!" + reference), which has no Figma frame. The remaining
MEDIUM/LOW items (page-header tint, FAQ answer color/glyph, consent checkbox rendering,
contact-column gaps, native `<select>`, textarea height) are pre-existing shared-style polish
from the W6 audit and stay accepted.

**2026-10-10 (species → backend, F2):** `/species` was re-audited after it became DB-backed
(content now read from the `species` table). The photo refactor adds **no new mismatch** — an
uploaded photo reuses the exact `.info-card__media` box (height 220, radius 12) as the
placeholder. One fix applied: the three cards the Figma frame tags `NATIVE` (Kabatete, Narra,
Philippine Ground Orchid) were rendering no tag — corrected in the seed data and the
transcription above (the earlier "(no tag)" note was wrong). The remaining findings are
**pre-existing** layout polish on this page and stay accepted for now (below).

**2026-10-13 (rentals → backend, F3):** `/rentals` was re-audited after it became DB-backed
(content now read from the `rentals` table, cards prop-driven). Audit: **no new HIGH
findings** beyond a transient test-data state (a rental hidden during manual testing, then
republished — all six Figma cards render). Fixes applied for this page: card meta now groups
capacity + rate in one `.info-card__meta` block (Figma Meta gap 4), the "How it works" step
row gap is 24 (Figma), the chips→grid gap is 40, and the policy-bullet gap is 16. The
remaining items are the **shared** `.info-card`/grid deviations already accepted for species
(media inset + height 220 vs 200, missing `rgba(255,255,255,.41)` grid tint band) and the
shared footer copy/spacing — all stay accepted, to be revisited in one shared fidelity pass.

### Rentals photo gallery (new interaction, 2026-10-13)

Each rental now supports a **photo gallery** (DB: `rental_photos`), replacing nothing: the
card still shows a single media box. When a rental has photos, the first is shown on the card
and **clicking it opens a lightbox carousel** of that rental's photos (←/→ + Esc, backdrop
close). This interaction has **no Figma frame** and is an intentional addition requested by
the user; with no photos the card renders the same placeholder box as before. Recorded here as
an accepted deviation.

**2026-10-13 (nearby → backend, F4):** `/nearby` was re-audited after it became DB-backed
(content now read from the `nearby_places` table, cards prop-driven). Audit: **no HIGH
findings**; alignment is high (all copy, tags, categories, day plan, map placeholder and the
ghost card match). Fixes applied for this page: chips→grid gap 40, day-plan row gap 24 and
heading→row gap 40, map heading→map gap 40, map→CTA gap 40. Remaining items are
**shared/pre-existing** layout polish (`.info-card` media inset + height 220, `.info-card__meta`
bottom-pinning, the white filter/grid band, `.map-placeholder` text styling, ghost-card
border/padding, footer copy) and stay accepted with the same shared fidelity pass noted for
species/rentals.

### Nearby photo gallery + two meta lines (new, 2026-10-13)

Each place supports a **photo gallery** (DB: `place_photos`) reusing the F3 pattern: the card
shows the first photo and clicking it opens the same `PhotoCarousel` lightbox; places with no
photos keep the placeholder box. The card also renders **two freeform meta lines** — Figma
shows one ("Distance from MBG: [~ __ km]"), so **Travel time** is an intentional addition.
"Learn more →" stays a non-navigating label. All recorded as accepted deviations.

**2026-10-13 (bookings → backend, F5):** `/book` was audited after it became DB-backed and
began really submitting. One **HIGH** was a regression introduced by F5 — the closed-day note
had been reworded to "Closed on Mondays."; it now renders Figma's "Mondays are closed for
maintenance." built from the configured closed weekdays. A fidelity pass over the page-local
booking styles resolved the MEDIUM/LOW items: stepper band padding + **left-packed** 48px
connector lines, inactive stepper colour `#D9DDD3`, 15px stepper labels, `.booking-group` gap
16, opaque type cards, plain green month arrows, **no-fill** disabled day cells with `#B8B8B0`
text, 15px day cells, month-row gap 10, time-column gap 18, time-chip gap 10, green 22/600
guest glyphs with a 44px value cell, 14px hint, 16px summary-row gap, confirmation card radius
24 / 28px icon / 15px note / 12px CTA gap, and the form+summary white band. Remaining accepted:
shared `.field__input` text/placeholder colour and height; the `[select …]` empty summary with
only step 1 active (Figma depicts a mid-flow state); the `₱ [amount]` placeholder; and the
shared page-header tint / nav sizing / footer.

### Bookings persistence (new, 2026-10-13)

`/book` now really submits: visit types, time slots, closed weekdays and blocked dates come from
the database; the form POSTs to `/api/bookings`; the confirmation shows a **server-generated
reference** (`MBG-0001`) instead of a random client value. Staff manage requests and the
bookable configuration in the admin.

### Booking emails (new, 2026-10-13, F6)

Notifications are real: a new request emails the office and/or acknowledges the visitor, and a
`confirmed`/`cancelled` status emails the visitor. The transport is configured at
`/admin/settings/email` (Gmail + app password by default). The confirmation screen's note has
**two states** driven by whether the acknowledgement was actually sent:

- sent → `A confirmation has been sent to your email. Please bring a valid ID and your reference
  number.` (Figma's wording)
- email switched off / unavailable → `Please bring a valid ID and your reference number. The MBG
  office will confirm your booking.`

Both are correct states, not design deviations. Mail settings, the encryption of the app
password and the precedence rules are recorded in `docs/HANDOFF.md` (decisions 18–23).

### Accepted deviations (intentional, not failures)

- **Uniform section padding** (72px) instead of the Figma per-section values (100/80/64/56) —
  keeps a consistent vertical rhythm.
- **Nav sizing** (wordmark 20, links 13, gap 14; wordmark hidden ≤1320px) to fit the expanded
  9-link nav — see decision 2.
- **Species card "View 3D profile →"** rendered as a muted, non-navigating label — see
  decision 7 (no plant 3D models yet).
- **Booking "STEP 4 · CONFIRMATION / What visitors see after booking"** is a Figma
  design-annotation section, not shipped as live-page content.
- **Calendar row rhythm** (found during the F6 re-audit, 2026-10-13): the day grid uses a 6px
  vertical gap where Figma's calendar frame (`122:649`) uses 10px (the month row is already
  10px). Pre-existing F5-era LOW cosmetic item — left unchanged here so an unrelated layout
  change does not ride along with the F6 email work; it changes only ~20px of calendar height.
- **Placeholders** — card images, `[rate]`/`[amount]`/`[__]`/`[contact number]`/FAQ answers,
  disabled "Load more species" and "Download printable trail map".
- **Species card body gap 10px** (Figma 8px) — shared `.info-card` block with rentals/nearby.
- **Species page layout polish** (pre-existing, W6-era, not fixed in F2): the search field is
  capped at `max-width:560px` vs Figma's full content width; the filter chips are left-aligned
  vs Figma's centred row; the species grid lacks Figma's `rgba(255,255,255,.41)` tint band; and
  the shared `.info-card` media is **inset** by the card padding with a 12px radius instead of
  Figma's full-bleed media clipped to a 20px top radius. The media inset is shared with the
  rentals/nearby cards; revisit these together as a dedicated fidelity pass.
- **Search placeholder colour** and **help-strip body width** (Figma shows a single full-width
  line; ours wraps at `max-width:560px`) — LOW polish, same pass as above.

## Suggested build order

1. Shared: expand `SiteNav` links + add shared `PageHeader`, `Chip`, `Card`, `FormField`
   components and styles.
2. `/about` (mostly static, no interactions).
3. `/dos-and-donts` (static + one checkbox).
4. `/rentals` (static + filter chips).
5. `/nearby` (static + filter chips + map placeholder/link).
6. `/species` (search + filters + grid; cards non-navigating).
7. `/inquiries` (form UI + FAQ accordion; no real submission yet).
8. `/book` (largest: client-side stepper, calendar, summary, confirmation state).

Each page: implement → `npm run build` → verify static export → user manual verification →
commit only after confirmation (per `AGENTS.md`).
