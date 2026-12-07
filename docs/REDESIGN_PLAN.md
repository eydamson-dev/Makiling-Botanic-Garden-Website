# RESULT redesign + 3D map — plan

Status: **shipped** — live on `main` since 2026-12-07 (PR #31, merge commit `ebe65a2`); see *Progress* below. Supersedes the node map in
`docs/REBRAND_PLAN.md` (kept as history) and the PixiJS map in `docs/MAP2_PLAN.md`.

## Source of truth

Figma file `rMr6PAgg6ZPWsDdQwbPGgk`, section **`546:225` "RESULT [don't edit here]"** on the
`UPDATED HIFRAME` canvas (`267:179`). All five pages are 1440px wide.

| Page | Instance | Main component |
|------|----------|----------------|
| Landing | `550:770` | `550:766` |
| Explore the Map | `550:771` | `550:765` |
| About Us | `550:772` | `550:767` |
| Species and Plants | `550:773` | `550:768` |
| Inquiries → **FAQ** | `550:774` | `550:769` |

Key map nodes: legend `I550:771;611:2677`, "3D plants" list `I550:771;595:2115`, preview
window `I550:771;595:2152`, zoom pill `I550:771;599:1089`, marker hover card `646:4652`,
plant pop-up `648:6113` (PlantDetails, `648:6114`).

The Figma map is a flat image with the stop pins drawn into it. It is a **reference only**. The
real map is the 3D model supplied in `resources/map.glb`.

## Decisions (2026-12-05)

| Topic | Decision |
|-------|----------|
| Map | **Top-down 3D map** (Three.js / R3F) built from `map.glb`. Replaces the PixiJS map. |
| Map interaction | **Drag pans, mouse wheel zooms** (always, even though the page scrolls; zoom stops at its limits); drag/pinch on touch. Pan only, no rotation. Only place markers are interactive; scenery is not (owner, 2026-12-06; replaces "no drag, wheel or scroll", see *Map interaction change*). |
| Legend (bottom) | **A guide only:** no hover, click or camera effect. Sorted by place number. |
| Place numbers | **Unique**: the admin rejects a duplicate number with a field error; the database enforces it (`number integer unique`). |
| Map markers | Hovering a numbered marker shows the **hover card** (Figma `646:4652`: photo, status, name, scientific name, area, "View Description") for the place's **featured plant** (else its first plant). A place with no plants shows a plain card (number, name, description, no button). The card stays open while the pointer is on it. "View Description" opens the **PlantDetails pop-up** (`648:6113`). Hover also loads the plant into the preview window, which **keeps it** until another marker or list item replaces it. On touch, tapping does what hover does. |
| "3D plants" list | Replaces the stops list (`595:2115`). Lists **every published plant with a 3D model that is linked to a place**, sorted by place number, and scrolls. The red badge is the place number. Clicking a plant **centres and zooms the camera on its place** and loads **that plant** into the preview window. |
| Preview window | Lower right (`595:2152`): the selected plant's 3D preview, name and area, plus **View in 3D**, which opens the PlantDetails pop-up on its 3D model tab. |
| One place per plant | **A plant is linked to at most one place** (owner, 2026-12-06). Migration `0010` makes `map2_station_species.species_id` unique; it first deletes every old station and its links (wipe and reseed, owner 2026-12-06, R1 D2). In the admin, adding a plant that is at another place **moves it**: the picker shows "currently at #N Name" and the save toast says it moved. The plant page's multi-select "Stations" becomes a single "Place" select. |
| Zoom buttons | **+/- buttons kept** (Figma zoom pill), alongside wheel and pinch. |
| Map URL | New map at **`/map`**. `/map2` 308-redirects there. **The Unity build is retired.** |
| Areas | An "area" on the Species page **is** a legend place (one list, no separate table). |
| Plant detail | "View Description" opens the **PlantDetails pop-up** (Figma `648:6114`: 3D model / Photos tabs, facts, sections, previous/next) with a **photo gallery** per plant (R2 D5, D9). No new page. |
| Landing map | A **still top-down render** of `map.glb` that links to `/map`. |
| About content | Timeline, numbers, team photo and org chart are **built into the code** (no admin yet). |
| Holiday poster | **Fixed image in code** on the FAQ page. |
| Inquiries | **The form, `POST /api/inquiries` and the admin inbox are removed; the table is dropped without export.** |
| Nav | Fifth link is **"FAQ's" → `/faq`**. `/inquiries` and `/dos-and-donts` 308-redirect to `/faq`. |
| Heading font | **ITC Flora (Flora Std Bold / Medium)**, self-hosted from the supplied woff2 files. Replaces the Inter fallback. **Not licensed for web use; kept for now** (owner, 2026-12-05). Defined once (`next/font/local` + one CSS variable) so it can be swapped in one change. The four About and two FAQ curved headings and the Landing hero title are Figma SVG exports with the glyphs outlined (R4 D5, R5 D4, R3 D2); a swap re-exports `public/images/about/titles/*.svg`, `public/images/faq/titles/*.svg` and `public/images/home/titles/hero.svg` (the Landing captions `public/images/decor/script-*.svg` are outlined too). |
| Place and plant content | **Managed by MBG in the admin** (owner, 2026-12-05): place names and numbers (legend vs Species-area naming), plant ↔ place assignments and each place's featured plant. The seed is only a starting point. |
| `.blend` files | Samples for now; real plant/house models come later. Ship them as **GLB**, never `.blend`. |
| Build order | **Foundation → About → FAQ → Landing → Species → 3D map** (owner, 2026-12-05; was Foundation → 3D map → Species → Landing → About → FAQ). Website pages first, the map last. |
| Landing map (interim) | Until R1, the Landing "find your way…" section shows the **Figma map picture** (Landing instance `I550:770;530:409`, image fill `08730534…`, with its drop shadow) and links where "Explore Map" points (`/map2` until R1). R1 swaps in the top-down render (owner, 2026-12-05). |
| Species areas (interim) | Until R1, the "Browse by area" sidebar lists the existing `map2_stations` with published plants (the same table becomes the places table). R1's reseed to 30 places changes the list without code changes; MBG re-assigns plants in the admin. |
| Footer contact | **Fixed copy in code** from Figma (Viber, Facebook, Email, address); not admin-editable (owner, 2026-12-05). |
| Production deploys | **Nothing goes to production until `feat/redesign` is complete** and shipped via `main`. On the owner's request, a feature branch may be deployed to production for MBG to preview; production is then redeployed from `main` (owner, 2026-12-05). A branch with a migration (R2 `0009`, R1 `0010`, R5's `0008` `inquiries` drop; R5 D13, R2 D6) changes the production database permanently: preview it only after a `pg_dump` backup that is restored afterwards, or on a separate preview app with its own database. |

## What changes, page by page

- **Shared:** new footer (logo, Explore + Contact columns, wavy cream lines; the newsletter
  input and Privacy/Terms are dropped); ITC Flora display headings, several set on a curve
  (Figma `TEXT_PATH`); a full-bleed forest photo with dark gradients behind every page.
- **Explore Map:** 3D map (drag pans, wheel zooms) with the +/- zoom pill; numbered markers with
  a hover card; right column with the scrollable "3D plants" list and the preview window; a
  3-column, 30-place legend below the map (a guide only). The old station pop-up card is gone.
- **Landing:** hero unchanged in structure; "find your way…" map render with script captions;
  "Get to know our featured plants" photo band; "Simple steps to plan your visit" (4 steps);
  visitor group photo.
- **About:** curved hero title; intro with 2 photos; **new** "MBG throughout the years"
  timeline (1910, 1920, 1960, 1963, 1987, 2013, each with an archive-photo slot); **new**
  "MBG in numbers" (300 ha, 1963, 2013, 65 km); "…why we exist?" (3 items); team as one group
  photo; **new** "Hierarchy of Makiling Association" org chart image. Partners section and team
  cards are removed.
- **Species & Plants:** full-width search; left "Browse by area" sidebar (All, 3D Plant Models,
  one entry per area with counts); results line + sort dropdown; 3-column cards (photo, status
  pill, name, scientific name, area, "View Description →").
- **FAQ:** FAQ accordion first; Do / Don't cards; Contact MBG card + holiday poster. No form.

## 3D map design

**Assets**

- Sources move to **`assets/source/`** in Git LFS: `map.glb`, the `.blend` files. Nothing in
  `public/` is a source file.
- An in-repo pipeline (`scripts/assets/`) using Blender headless (its glTF exporter does Draco
  and WebP; no `gltf-transform`, R1 D9) produces:
  - `public/models/map/garden.glb`: Draco geometry, WebP textures ≤ 2048px, merged static
    meshes. Raw file is 19 MB / ~307k triangles; target **≤ 5 MB** (to be measured).
  - `public/images/map/garden-topdown.webp`: an orthographic top-down render. Used as the
    loading/no-WebGL poster, the Landing image and the **admin placement backdrop**.
  - Plant GLBs exported from `.blend` into `public/models/plants/`, with posters.
- Font files move from `public/fonts/ict-flora-fonts/` to `app/fonts/` and load through
  `next/font/local` (woff2 only; drop eot/ttf/woff).

**Places (legend)**

- The GLB's objects have generic names (`Tree_Crown_001`, `Hut_Walls_002`…), so places are
  **data, not meshes**. Each place stores a number, name, description, optional photo and a
  normalized ground position (x, z). The marker height is ray-cast onto the terrain at runtime.
- Markers are DOM buttons projected from 3D each frame (the hotspot pattern in
  `app/map2/ModelViewer.jsx`), so they are keyboard- and screen-reader-accessible.
- Admin places a marker by clicking on `garden-topdown.webp` in the existing visual placement
  picker. Because the render is orthographic, image coordinates map 1:1 to ground x/z.

**Camera and interaction**

- Top-down perspective camera looking straight down, field of view 30° (R1 D8). Drag pans, the
  wheel and pinch zoom, +/- steps the zoom; no rotation. Pan and zoom are clamped to the garden.
- A "3D plants" list click eases the camera to the plant's place and zooms in. Marker hover or tap
  shows the hover card and sets the preview; it does not move the camera. The legend does nothing.
- The preview window shows the selected plant's model (lazy R3F canvas) or its poster.
  "View in 3D" opens the PlantDetails pop-up on its 3D model tab.
- Narrow screens stack: map, preview window, "3D plants" list, legend.

**Data (migration `0010`; R5 took `0008`, R2 `0009`)**

- Keep the `map2_stations` table (it becomes the "places" table, so no rename churn). Add
  `number integer unique`. `map_x`/`map_y` are reinterpreted as ground x/z and **every place is
  re-placed**. The featured plant uses the existing `map2_station_species.is_featured`.
- Add a unique index on `map2_station_species.species_id`: one place per plant. The old
  stations and their links are deleted first and the 30 places reseeded (R1 D2).
- Seed the 30 legend places from the Figma legend (names below), replacing the 5 seeded stations.
- Species "area" = the plant's place; "3D Plant Models" = species with `model_path`; every published plant is listed, linked or not (R2 D2, D10).
- `drop table inquiries`: R5's migration `0008_faq_redesign`.

**Retired with the Unity map**

`public/build/` (LFS), `app/MapEmbed.jsx`, the nginx `/build/` location, the Dockerfile LFS
pointer check, the `.gitattributes` entries, the PixiJS dependency and `app/map2/GardenMap.jsx`.
Update `AGENTS.md` (Unity sections) and the vault notes.

## Branching

All work goes through the integration branch **`feat/redesign`** (created from `main` on
2026-12-05). Each milestone branches from the latest `feat/redesign` and its PR targets
`feat/redesign`. When every milestone is in, one PR `feat/redesign` → `main` ships the redesign
in a single deploy, merged with a **merge commit**. Fixes that land on `main` meanwhile are
merged into `feat/redesign` (no rebase).

## Workflow — one planning session, then one session per task

Each milestone (R0–R5, and the final ship) is **planned in one AI session** and **built in one new
session per task** (owner, 2026-12-06: keeps each session's context small to save usage and tokens):

1. **Start (planning session):** read this file (Decisions, the milestone's checklist under
   *Progress*), the vault project note's Traps and Handoff, and any earlier milestone plans the work
   depends on. `git fetch --prune`; if the previous milestone's PR is merged, set its row to *Merged*.
2. **Branch** from the latest `origin/feat/redesign` (the branch named in the Progress table).
3. **Detailed plan:** inspect the milestone's Figma nodes and the code it touches, then write
   `docs/redesign/R<n>-<name>.md`: scope, Figma node map, files to change, data/migration
   changes, step-by-step tasks, test plan, open questions. Link it in the Progress table. Built for
   per-task sessions:
   - every task has a **Model** line (the main session's model and effort) and a **Read:** line
     (the plan sections, appendices and outside docs that task's session needs);
   - models: **Opus · high** for tasks that write new components, data layers or admin flows;
     **Sonnet** for setup, docs and the PR task; **Haiku** as the main session only when every main
     step is mechanical; grunt (Haiku) supports every task;
   - the plan's *Progress* table has a `[ ]`/`[x]` **Done** column, the model per task and a
     copy-paste **start prompt** per task;
   - a test script written from a spec is written in the task that builds what it tests.
4. **Approval:** the owner reviews the plan in the session. **No code before the plan is
   approved.** Approved changes to scope go into the plan file and this file's checklist.
5. **Build, one new session per task:** open a session on the model the task's Progress row
   gives and paste its start prompt. Choose the model when the session opens and keep it (switching
   mid-session discards the prompt cache). The session reads `AGENTS.md`, the vault Traps and
   Handoff, the plan's rules, *Quick reference* and *Progress*, and only its task's **Read:** line,
   never the whole plan. Grunt takes **batches** of mechanical steps and commands with long output;
   a single quick command (`mkdir`, `git status`, one `grep`) runs inline in the main session. The
   task ends with its done commit (Progress row `[x]`, this file's checklist ticked as items land),
   and the session updates the vault Handoff's next step and stops. Each task ends with its
   old-vs-new evidence in its own folder, `docs/evidence/r<n>/t<k>/` (`scripts/evidence/compare.sh`;
   rules in `AGENTS.md` → *Git workflow*), and the plan's test plans name the pages to compare.
6. **PR** (the last task's session) into `feat/redesign` with test steps, test evidence (build,
   figma-fidelity audit, inline screenshots, including the per-task comparisons) and the row set to
   *In PR #n*. Not a draft once the work is done.
7. **Merge:** the owner verifies and asks for the merge; it is **squash-merged into
   `feat/redesign`**, never into `main`. Delete the milestone branch.
8. **End:** update the vault Handoff with the PR link and the next milestone.

Dependencies: R0 comes first. R4 and R5 need only R0. R3 needs R0 (it uses the interim Figma
map picture). R2 needs R0 and reads areas from the existing `map2_stations`. R1 comes last and
finishes R2 and R3 (30 places, the top-down render). Ship needs all of them. Build order: R0 →
R4 → R5 → R3 → R2 → R1 → Ship.

## Progress

**How to update:** each milestone PR ticks its own boxes and sets its row to *In PR #n* in the
same PR, so `feat/redesign` always shows what is merged. After the owner merges, the next
milestone's first commit sets the merged row to *Merged*. The final `feat/redesign` → `main`
PR sets every row to *Live*. `docs/HANDOFF.md` only points here.

Status key: *Not started* · *In progress* · *In PR #n* · *Merged* (into `feat/redesign`) ·
*Live* (on `main`).

| # | Milestone | Branch | Detailed plan | Status | PR |
|---|-----------|--------|---------------|--------|----|
| P | Planning (this file, workflow) | `feat/redesign-foundation` | this file | Live | [#19](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/19) |
| R0 | Foundation | `feat/foundation-redesign` | [R0-foundation.md](redesign/R0-foundation.md) | Live (merged `62e6944`) | [#23](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/23) |
| R4 | About | `feat/about-redesign` | [R4-about.md](redesign/R4-about.md) | Live (merged `ae5cf22`) | [#24](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/24) |
| R5 | FAQ | `feat/faq-redesign` | [R5-faq.md](redesign/R5-faq.md) | Live (merged `95a099f`) | [#25](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/25) |
| R3 | Landing | `feat/landing-redesign` | [R3-landing.md](redesign/R3-landing.md) | Live (merged `3f661bf`) | [#26](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/26) |
| R2 | Species & Plants | `feat/species-redesign` | [R2-species.md](redesign/R2-species.md) | Live (merged `5fe4881`) | [#27](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/27) |
| R1 | 3D map | `feat/map-3d` | [R1-map-3d.md](redesign/R1-map-3d.md) | Live (merged `ff078b7`) | [#28](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/28) |
| C1 | Plant content seed + production preview | `feat/content-seed` | [C1-content-seed.md](redesign/C1-content-seed.md) | Live (merged `490bfe4`; photo follow-up #30) | [#29](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/29) |
| — | Ship: `feat/redesign` → `main` | `feat/redesign` | | Live `ebe65a2` (2026-12-07) | [#31](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/31) |

Every milestone PR also needs: `npm run build` passing, a figma-fidelity audit with findings
resolved or recorded below, screenshots embedded in the PR, and this checklist updated.

### Planning

- [x] Plan agreed and written (this file); integration branch `feat/redesign` created
- [x] Progress checklist and per-milestone session workflow

### R0 — Foundation

- [x] Source assets moved to `assets/source/` and tracked in Git LFS (`map.glb`, `.blend` files)
- [x] ITC Flora (Flora Std Bold / Medium) in `app/fonts/` via `next/font/local`, woff2 only
- [x] Nav: "FAQ's" → `/faq`; `/inquiries` and `/dos-and-donts` 308-redirect to `/faq`
- [x] New footer (logo, Explore + Contact columns, wavy cream lines; newsletter + Privacy/Terms removed)
- [x] Shared forest backdrop and curved-title (`TEXT_PATH`) component *(the component was never used and was removed in R3, D4: curved headings ship as SVG exports)*

### R1 — 3D map

- [x] Asset pipeline in `scripts/assets/`: Draco/WebP `garden.glb` (≤ 5 MB target), top-down render (T2)
- [x] Migration `0010`: `map2_stations.number` (unique); 30 legend places seeded, replacing the 5 stations; unique `map2_station_species.species_id` (one place per plant) (T3)
- [x] `/map`: top-down 3D scene, drag to pan, wheel/pinch zoom, +/- zoom, clamped to the garden (T5)
- [x] Numbered DOM markers (only places are interactive): hover/tap shows the hover card (`646:4652`) and sets the preview; no-plant card; "View Description" → PlantDetails pop-up (T5, T6)
- [x] Legend below the map: guide only, sorted by number, no interaction (T5)
- [x] "3D plants" list (published plants with a model and a place, sorted by number, scrolls): click centres/zooms on the place and previews that plant (T5, T6)
- [x] Preview window: selected plant's 3D preview, name, area; View in 3D → PlantDetails pop-up (3D tab) (T6)
- [x] Phone layout (stacked; tap = hover) and no-WebGL poster fallback (T5, T6)
- [x] Admin: place name + number editable (duplicate number = field error), top-down placement picker (T4)
- [x] Admin: assign plants to a place and pick its featured plant (`is_featured`); one featured plant per place; adding a plant from another place moves it ("currently at #N" + toast); plant page gets a single "Place" select (T4)
- [x] Unity build, `MapEmbed.jsx`, nginx `/build/`, Dockerfile LFS check, PixiJS removed; `/map2` → `/map` (T5, T7)
- [x] `AGENTS.md` Unity/Map2 sections rewritten (T8)
- [x] Landing map picture replaced by the top-down render, linking to `/map` (T2, T7)
- [x] Species "Browse by area" re-checked against the 30 places (counts, empty places hidden) (T3, T6)
- [x] Sample plant models exported to `public/models/plants/`: Jade Vine, Medinilla, new Red Jade Vine and Rafflesia models, five hidden sample plants (R1 D6); places seeded with descriptions (R1 D30) (T2, T3, T6)
- [x] `/map?place=N` deep link; Species "Found at: <place> · Stop N" links to it (R1 D4, D18) (T6)
- [x] `/map2` code deleted; `ModelViewer` moved to `app/ModelViewer.jsx` (R1 D5) (T7)

### R2 — Species & Plants

- [x] Full-width search
- [x] "Browse by area" sidebar (All, 3D Plant Models, places with published plants + counts); places = existing `map2_stations` until R1
- [x] Results line + sort dropdown
- [x] New cards (photo, status pill, name, scientific name, area, "View Description →")
- [x] "View Description" opens the plant profile pop-up
- [x] Migration `0009_species_profile`: family, origin, uses, trivia, references; `species_photos` gallery (R2 D6, D9)
- [x] Admin: profile fields and photo gallery editor (up to 12, cover first) (R2 D6, D9)
- [x] PlantDetails pop-up: tabs, gallery, facts, sections, previous/next (Figma `648:6114`, R2 D5, D16–D20)
- [x] `SpeciesExplorer`, `PageHeader` and the old species CSS removed (R2 D24)

### R3 — Landing

- [x] Hero
- [x] "find your way…" section with the interim Figma map picture (`I550:770;530:409`) linking to the Explore Map target (`/map2` until R1)
- [x] "Get to know our featured plants" photo band
- [x] "Simple steps to plan your visit" (4 steps) + visitor group photo
- [x] `CurvedTitle` component and the unused Landing images (`garden-map.jpg`, `plant-band.jpg`) removed (R3 D4, D15)

### R4 — About

- [x] Curved hero title + intro with 2 photos
- [x] "MBG throughout the years" timeline (6 entries)
- [x] "MBG in numbers" (4 stats) + "…why we exist?" (3 items)
- [x] Team group photo + org chart image; partners section, team cards and "Our garden" row removed

### R5 — FAQ

- [x] `/faq` page: FAQ accordion, Do / Don't cards, Contact MBG card + holiday poster
- [x] Inquiry form, `POST /api/inquiries`, admin inbox and dashboard counts removed
- [x] Migration drops the `inquiries` table
- [x] Contact MBG card from site settings with the Figma defaults; Facebook linked in the card and the footer; `response_time` setting removed; `/admin/inquiries*` redirects to `/admin` (R5 D2, D3, D9, D14)

### C1 — Plant content seed and production preview

- [x] One `DEFAULT_PLANTS` list; plants seeded only into an empty table; `npm run db:reset-content` (T1)
- [x] Profiles for the 48 placed plants, every place with one featured plant (T2, T3)
- [x] Wikimedia Commons photos with credits in `public/images/plants/` (T4)
- [x] Docs, evidence, PR (T5)
- [x] Production wiped, Coolify branch `feat/redesign`, deployed and seeded (T6)

### Ship

- [x] Coolify `git_branch` set back to `main` (C1 D1)
- [x] `main` merged into `feat/redesign`, full build + smoke test of every page
- [x] Final PR `feat/redesign` → `main` merged with a merge commit; production checked
- [x] Old plans marked historical (`REBRAND_PLAN.md`, `MAP2_PLAN.md`); vault updated
- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About, FAQ and Landing title SVGs and the Landing captions, R4 D5, R5 D4, R3 D2)

### Accepted deviations

Recorded by each milestone's figma-fidelity audit. Each one cites the milestone plan that
details it.

**R0** ([R0-foundation.md](redesign/R0-foundation.md), *Figma node map* → *Intended deviations*):

1. **Backdrop overlay:** one formula, `rgba(0,0,0,s)` → `rgba(32,46,19,s)`, for Landing, Species, FAQ
   and both maps. The Map frame (`553:1284`) ends in near-black `rgba(1,1,0,.77)` and adds a faint
   `rgba(45,59,33,.16→.43)` rect (`300:681`); both maps use the green end and no rect until R1
   replaces them. About uses its own frame overlay (`forest-backdrop--about`), which matches Figma.
2. **Backdrop bottom edge:** a 240px fade into `--green-deep` instead of a hard edge, because
   the current page content does not cover the edge everywhere.
3. **Contact links:** Viber is `tel:`, Email is `mailto:`, and Facebook is plain text until MBG
   sends the page URL. *Closed by R5 (D3): Facebook links to the MBG page.*
4. **Responsive nav and footer:** Figma has only 1440 frames. The nav keeps its ≤1080 menu and
   uses `space-between` below 1440. The footer stacks at ≤1080 and ≤760.
5. **`/faq` content:** the page keeps the old Inquiries sections until R5 (interim; R0 D6). *Ended by R5.*
6. **Nav "Explore Map" → `/map2`** until R1.
7. **Book Now border:** the default state has a 1px transparent border (2px larger than Figma)
   so that the hover border does not shift the layout.
8. **Landing light overlay** `271:430` (`rgba(32,46,19,.01→.11)`): not built in R0. It is
   nearly invisible and belongs to the Landing hero (R3). *Ended by R3 (D10): built as
   `.landing-hero::before`.*
9. **Footer row height:** the brand block is 260 tall (Figma row 247), so the footer content
   sits about 6px higher in the 372px body. It comes from the logo frame and text spacing,
   which match Figma one by one.

**R4** ([R4-about.md](redesign/R4-about.md), *Figma node map* → *Intended deviations*):

1. **Curved headings are SVG images** (hero, timeline, numbers, why) with the heading text as
   `alt` (R4 D5): not selectable; a font swap must re-export them.
2. **Placeholder dash pattern:** CSS `1.5px dashed` instead of Figma's 6/4 dash.
3. **Stat copy** without the duplicated "was declared" (R4 D8).
4. **The org chart is a link** to the full-size image in a new tab, with a zoom-in cursor and a
   cream focus ring (R4 D4).
5. **Responsive layout** below 1440 (R4 D11, D12): Figma has only 1440 frames.
6. **Image alt texts and the page description** are new copy (Figma has none).

**R5** ([R5-faq.md](redesign/R5-faq.md), *Figma node map* → *Intended deviations*):

1. **Curved headings are SVG images** with the heading text as `alt` (D4): not selectable; a
   font swap must re-export them (`public/images/faq/titles/*.svg`).
2. **Content x is 80, not 76:** the Figma FAQ, Do's & Don'ts header and contact frames sit at
   x −4; the build uses the 80px shell gutter everywhere, as the Do / Don't cards in Figma do.
3. **Do / Don't rule texts** are the pre-R5 rules instead of "[Insert text here]" (D6).
4. **Links and states Figma does not draw:** the poster opens full size in a new tab (D7);
   Facebook and email values are links with hover underline and a cream focus ring (D8); the
   FAQ question gets a green focus ring.
5. **Responsive layout** below 1440 (D11, D12): Figma has only 1440 frames.
6. **Contact values come from the admin settings** (D2): a value MBG has saved can differ from
   the Figma copy.
7. **Alt texts** for the title images and the poster are new copy (Figma has none).

**R3** ([R3-landing.md](redesign/R3-landing.md), *Figma node map* → *Intended deviations*):

1. **Hero title is an SVG image** with the heading text as `alt` (D2): not selectable; a font
   swap must re-export it (`public/images/home/titles/hero.svg`).
2. **Hero buttons are 47 tall and centred** (D12): Figma's are 45 (R0 deviation 7's border) and
   its pair sits 2px right of centre.
3. **Steps band at x 0 and visitor photo 0–1440** (D17): Figma has them at x 3 and −2.
4. **Responsive layout** below 1440 (D7, D14): Figma has only the 1440 frame.
5. **States Figma does not draw:** the map picture link's cream focus ring and pointer; the
   buttons' hover and focus come from the shared `.btn` styles.
6. **Alt texts** for the title image and the map picture are new copy (Figma has none).
7. **The captions are decorative images** (`alt=""`, `aria-hidden`, D4): screen readers skip
   "find your way…" and "…explore the garden zone by zone"; the map link's label "Open the
   interactive map" carries the meaning.

**R2** ([R2-species.md](redesign/R2-species.md), *Figma node map* → *Intended deviations*):

1. **Header title is an SVG image** with the heading as `alt` (D21): not selectable; a font swap
   re-exports `public/images/species/titles/species.svg`.
2. **No letter headings:** one sorted grid between two 1px `#B9BEB3` lines, the cards 28px higher
   than in Figma's first group (Figma: letter groups whose `#21211C` letters are invisible on the
   backdrop) (D4, amended 2026-12-06).
3. **"All"** instead of "All (Sort by name)"; the sort dropdown has three options (D4, D11).
4. **Every card shows**: Figma clips the results to two rows in a prototype scroll frame (D4).
5. **Responsive layout** below 1440 for the page and the pop-up (D22): Figma has only 1440 frames.
6. **States and controls Figma does not draw:** hover/focus of area items, cards, sort, search and
   pop-up buttons; disabled Previous/Next; gallery ‹ › and counter (D19); empty-results message
   (D14); "No photo yet" placeholder copy (D15).
7. **Contrast and backdrop:** "Found at:" label `#8A9186`; pop-up backdrop `rgba(13,20,9,.78)`
   blurred (D23).
8. **Content from the admin:** places, counts, pills, facts and sections come from the database; a
   missing value hides its element (D10, D16); "Found at" has no stop number until R1 (D7).
9. **Alt texts and the page description** are new copy (Figma has none).
10. **Backdrop covers the whole page** and the page fill is flat `--green-deep` (D27): Figma's
    backdrop is 2250 tall over a light frame fill, which reaches the footer band only with its 6
    sample cards. The photo is scaled up more on long pages, as on About.
11. **Placeholder dash pattern:** CSS `1.5px dashed` instead of Figma's 6/4 dash on the card
    photo and pop-up gallery placeholders (as R4 deviation 2; R2 audit).
12. **Pop-up stroke radius:** one 1.5px `#2B2F2A` border at radius 20; Figma puts the stroke on an
    inner frame (`638:2753`) at radius 16 inside the radius-20 fill. An extra wrapper for a 4px
    corner difference is not worth it (R2 audit).

**R1** ([R1-map-3d.md](redesign/R1-map-3d.md), *Figma node map* → *Intended deviations*):

1. **No yellow wash over the map** (D27): Figma's `rgba(233,233,145,.2)` layer is not drawn; the
   lights are tuned to the top-down render instead.
2. **First view is the whole garden** (D1); Figma's map shows the west part enlarged.
3. **Landing picture** is the top-down render contained in Figma's slot with its shadow baked in
   (D28); the garden is narrower than Figma's illustrated picture, so the slot has transparent
   bands above and below it.
4. **Lede without brackets** and real data instead of `[Plant name]`/`[Area Name]` (D26).
5. **Preview fallbacks:** photo or "No 3D model yet" placeholder and a "View Description" button
   for plants without a model (D16).
6. **Placeholder dash pattern:** CSS `1.5px dashed` instead of 6/4 (as R2 deviation 11).
7. **Legend columns** are as wide as their longest label (`max-content`) instead of Figma's fixed
   277/178/217; with Figma's names the widths come out the same.
8. **Marker hit area** is 32 × 32 around Figma's 20 px pin, for touch.
9. **Breakpoint layouts, hover-card placement, the no-plant card and the poster fallback** have
   no Figma frame (D15, D19, D20).
10. **Backdrop covers the whole page** (R2 D27 pattern) instead of Figma's 2090-tall rect.

**A1** ([A1-foundation-consent.md](analytics/A1-foundation-consent.md), *Design source*):

1. **Footer " · Privacy"** on the © line (analytics D11, A1 AD1): one inline link in the brand
   block, after a middle dot, using the footer's link colours. Figma's footer has no such link; a
   line of its own would make the footer about 26px taller on every page and break the Landing's
   fixed 480px box. (withdrawn by A2, 2026-12-07: footer back to the design)
2. **Consent banner** has no Figma frame (analytics D12): a fixed bottom bar built from the nav's
   tokens (`--green-deep` surface, `--paper` text, `.nav__cta`-style buttons).
3. **`/privacy`** has no Figma frame (A1 AD13): it reuses the `/faq` skeleton and theme, with a
   plain-text ITC Flora title instead of an exported curved one. (withdrawn by A2: the notice is a
   dialog)

**A2** ([A2-events.md](analytics/A2-events.md), *Design source*):

1. The privacy dialog and the Cookie settings pill have no Figma frame (master plan D17, D18); they
   follow the consent banner's theme.

R4 D15 replaces R0 D7 (backdrop photo) on About, Species, FAQ, `/map` and `/map2`: they use
Figma's full-size fill `public/images/forest-full.webp` through `ForestBackdrop src`; Landing
keeps `hero.jpg`, centred like Figma's FILL (`variant="landing"`, R3 D8).

## Map interaction change (owner, 2026-12-06)

Replaced the 2026-12-05 interaction decisions before R1 was planned. **Was:** no drag, wheel or
scroll; hovering a legend item panned the camera and filled the info window; the stops list
listed places whose featured plant had a model and behaved like the legend; places could hold
many plants and a plant could be at many places. **Now:** see the *Decisions* rows from *Map
interaction* to *Zoom buttons*. The legend is only a guide, markers carry the interaction, the
right column lists plants (not places), and each plant has at most one place.

## Legend places (from Figma, spelling to confirm with MBG)

1–10: Entrance / Ticket booth, MBG Offices, Toyota Environment Education Theater, Water
Cascade / Location Map, Tree World, MBG Circle, Pavillion, Flora Filipiniana, Butterfly Garden,
Fructus. 11–20: Flora Medica, Viewing deck, Medinilla Garden, Hardin ni Maria, Philippinesis
Row, Zingiber Garden, Palmetum, Dipterocarp Arboretum, Bambusetum, MBG Natural Forest.
21–30: MBG Nursery, Toyota Palm Garden, Myrtles, Ficus and Breadfruits, Molave Forest, Birds of
Mount Makiling, Mini falls, Natural pool, Boardwalk, MBG Cafe and Souvenir Shop.

## Open items (content from MBG, not blockers)

- Resolved in the admin, not in code: the Species sidebar's **National Corner** /
  **Mt. Makiling Trail** and the **Toyota Palm Forest** / **Philippinensis Row** spellings,
  marker numbering, plant ↔ place assignments and featured plants. The seed follows the Figma
  legend; MBG corrects it in `/admin/map`.
- Timeline archive photos (six placeholders on `/about`); originals of the team photo and org chart (Figma copies ship since R4); org chart typos to confirm ("GENETAL ADMINISTRATIVE", "BOTANIC GARDESNS"); Do/Don't text; FAQ answers; the next FAQ holiday poster (the current one covers December–January 1).
- Real plant and house models (the current `.blend` files are samples).
- Plant profile content (family, origin, uses, trivia, references, photos) per plant, in the admin. C1 seeded all of it for the 48 placed plants (texts from POWO, IUCN, philippineplants.org, stuartxchange.org; photos from Wikimedia Commons, credits in References); **MBG reviews it in the admin**. Three plants have no photo (Balete, Antipolo, Palasan: no correctly identified free photo found).
- **Deferred (owner, 2026-12-06):** leftover upload files: deleting a plant keeps its 3D model and poster uploads, and photos uploaded on a never-saved form stay on disk (R2 *Open questions*). `/map2` is dropped in R1 (R1 D5).
- Sample plant models (R1 D6): Jade Vine, Medinilla and new Red Jade Vine and Rafflesia models
  ship from the sample `.blend` files; five unnamed samples are hidden plants "Sample plant
  1"–"Sample plant 5" for MBG to name and publish in the admin; the hut is not exported. Place
  descriptions are seeded by the planner (R1 D30); MBG confirms them.

## Risks

- **3D map performance on phones** (300k triangles). Mitigate with decimation, Draco, capped
  texture size, `dpr` cap, lazy loading behind the poster, and a no-WebGL poster fallback.
- **Font license (accepted for now):** the site is not licensed to serve ITC Flora, and the
  woff2 files are publicly downloadable once served. Resolve before or soon after the redesign
  ships: buy a web license or swap to a free display face (one-line change by design).
- **Re-placing every place** in admin after the switch to 3D coordinates; the seed provides
  starting positions.
