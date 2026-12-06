# R2 — Species & Plants (detailed plan)

Status: **approved by the owner (2026-12-06)**. Build starts with T1.

## Header

- **Delivers:** the Species page (`/species`) rebuilt to the RESULT frame `550:773`, and the plant
  pop-up from the Figma component set `648:6114` (variants `648:6113` "3d plant" and `648:6112`
  "plants", instance `673:7085`, pointed out by the owner on 2026-12-06):
  1. header: Figma's curved SVG title "EVERY PLANT HAS A NAME AND STORY!" and the lede;
  2. full-width yellow search pill;
  3. "Browse by area" sidebar: All, 3D Plant Models, then one entry per place with published
     plants and its count (places = the existing `map2_stations` until R1);
  4. results line + sort dropdown (3 sorts), cards grouped under first-letter headings;
  5. new cards (photo, status pill, name, scientific name, area, "View Description →");
  6. **PlantDetails pop-up**: tags, media (3D model / Photos tabs, or photos only), name,
     scientific name, Family / Origin / Status facts, About / Uses / Did you know? / References,
     "Found at: <area>", Previous · n of N · Next, Back to Gallery;
  7. data: migration **`0009_species_profile`** (five new text columns, the new
     `species_photos` table for a **photo gallery**, existing photos copied in);
  8. admin: the plant form gets the five new fields and a multi-photo gallery editor.
- **Dependencies:** R0 Foundation (nav, footer, `ForestBackdrop`, ITC Flora): **merged** `62e6944`
  (PR #23). R4, R5, R3 merged (`ae5cf22`, `95a099f`, `3f661bf`); R2 reuses their SVG-title pattern
  and the R3 test helpers (Appendix D–F of `R3-landing.md`). R3's row is already *Merged*
  (`b374b2e`). R1 (3D map) comes **after** R2 and finishes it (30 places, stop numbers).
- **Branch:** `feat/species-redesign`, cut from `origin/feat/redesign` at **`b374b2e`**.
  **PR target:** `feat/redesign`, never `main`.
- **Base commit for every `file:line` below:** `b374b2e`. Grunt inventoried every referenced file
  at that commit (2026-12-06, four inventories).
- **Read first (build session):** `AGENTS.md`, the vault project note's Traps and Handoff,
  `docs/REDESIGN_PLAN.md` (Decisions, R2 checklist, Risks, Accepted deviations), this file, and
  Appendices D–F of `docs/redesign/R3-landing.md` (the helper scripts this plan adapts).

## How to follow this plan (build session rules)

1. **Do the tasks in order, T1 → T6.** Each starts from the previous task's commit and ends when
   every box under its **Done when** is ticked.
2. **Specs are exact.** Unlike R3, this plan gives component contracts, data shapes, CSS values and
   copy instead of whole files (the work is mostly new React state, not fixed positioning). Every
   value, name, path and string in the spec tables is binding. **If the spec does not cover a case
   you meet, stop and ask the owner; do not invent behaviour.** The migration SQL (Appendix A) and
   the fixture SQL (Appendix B) are verbatim.
3. **Copy is exact** (Appendix C). Straight apostrophes (`'`) everywhere except the curly quotes
   the results line puts around a search term (`“…”`).
4. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) runs the mechanical steps: greps,
   `r2.sh` commands (build, serve, measure, states, regress, compare, admin shots), image
   conversions, `git status`/`git log` checks, the release upload. Each task's **Grunt** line names
   its prompts; start each prompt with: *"R2 Species build (docs/redesign/R2-species.md). The app
   under test runs on 127.0.0.1:3001 and the test database `r2-pg` on 127.0.0.1:5433, on purpose;
   the main session started the database. Run only what this prompt says, one command at a time,
   and return outputs unedited."* Grunt has no Figma MCP tools and its rules forbid Docker,
   `db:migrate` and `db:seed`: those steps are **(main)**. The main session writes all code, the
   evidence JSON and `.md` files other than command output, and judges screenshots and the audit.
5. **Every test command goes through `node_modules/.cache/r2/r2.sh`** (Appendix E), which sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` itself. Without it `next build`/`next start`
   read `.env.local` (another database; vault trap).
6. **Never** run `npm run dev`, never use port 3000 or Postgres 5432 (another project's). Never stop
   a server with `pkill -f` (vault trap): `r2.sh stop` kills only its own process group.
7. **Commits:** the subjects given, Conventional Commits, **no `Co-Authored-By` or other AI
   attribution line** (owner preference). Docs-only commits end with `[skip deploy]`. Stage only
   the files the task lists; check `git status --short` first. Do not push before T6.
8. **After each task:** write the code commit's short hash into the Progress row, then commit
   `docs(redesign): R2 T<k> done [skip deploy]` with the task's evidence and this file.

## Quick reference

**Helper:** `bash node_modules/.cache/r2/r2.sh <command>` (Appendix E). Run from the repo root.

| Command | Who | What it does |
|---------|-----|--------------|
| `db-up` | **main** | Start `r2-pg` (127.0.0.1:5433), migrate, seed (admin `admin@example.test` / `r2-test-pass`) |
| `fixture` | **main** | Apply Appendix B (test content: new fields, gallery photos, a second plant in Tree World) |
| `db-down` | **main** | Stop `r2-pg` (T6, last step) |
| `serve` | grunt | Build and start `next start` on 127.0.0.1:3001; ends `serving <hash> on http://127.0.0.1:3001` |
| `stop` | grunt | Stop the :3001 server `serve` started |
| `measure <width> [<png>\|-]` | grunt | Layout check of `/species` (Appendix F rows) |
| `states` | grunt | Behaviour checks of `/species` at 1440 (Appendix G); `PASS`/`FAIL` per line |
| `modal <png> <plant> [<tab>]` | grunt | Opens the pop-up of `<plant>` (common name) at 1440, optional tab `photos`, and saves a viewport shot |
| `admin <png> <path>` | grunt | Logs in as the test admin and saves a 1440 full-page shot of `<path>` |
| `regress <prefix>` | grunt | 1440 shots of `/`, `/about`, `/faq`, `/map2` for a side-effect check |
| `compare <old> <new> <dir> <task> [<figma-json>]` | grunt | `scripts/evidence/compare.sh` for `species=/species` |

**Stop and report to the owner** when: `serve` prints `STOP` or the build fails; a 1440
`measure` row prints `FAIL` after T4; `states` prints `FAIL`; a `regress` shot differs from T1's;
the migration fails; `git status --short` shows a file the task does not list.

## Progress

✅ done · 🟡 in progress · ⬜ not started. Evidence goes in `docs/evidence/r2/t<k>/`; the pre-R2
shots in `docs/evidence/r2/baseline/`.

| Task | Model | Status | Code commit | Outcome |
|------|-------|--------|-------------|---------|
| T1 Test setup, baseline shots, title asset | Haiku · low (grunt) + main | ⬜ | | |
| T2 Migration `0009_species_profile` + data layer | Opus · high | ⬜ | | |
| T3 Admin: new fields + photo gallery editor | Opus · high | ⬜ | | |
| T4 `/species` page (header, search, sidebar, sort, groups, cards) | Opus · high | ⬜ | | |
| T5 PlantDetails pop-up (tabs, gallery, prev/next) | Opus · high | ⬜ | | |
| T6 Docs, audit, evidence, PR | Opus · high | ⬜ | | |

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R2 Species & Plants** | Next in the build order R0 → R4 → R5 → R3 → R2 → R1 | Owner, 2026-12-06 (`/plan-milestone R2`) |
| D2 | `/species` lists **every published plant**, linked to a place or not. A plant with no published place has no area line and appears only under All / 3D Plant Models. The admin hint "Only plants linked to a station appear on the public Species page" (`app/admin/map/plants/page.jsx:56`–`59`, `SpeciesForm.jsx:185`) is reworded (Appendix C) | Cards no longer link to the map; MBG can publish before placing | Owner, 2026-12-06 (question "which plants should the new page list?"; answer *All published*, the recommended option) |
| D3 | The **category chips are dropped** from the public page. `species.categories` stays in the database and the admin form, unused publicly | Figma has no chips | Owner, 2026-12-06 (question "What happens to the chips?"; answer *Drop chips*, recommended) |
| D4 | **Sort dropdown with three options**: "Name (A to Z)" (default), "Name (Z to A)", "Scientific name (A to Z)". Cards are **grouped under first-letter headings** of the sort field; headings are **cream `#E9E991`** instead of Figma's `#21211C`, which is invisible on the dark backdrop. No "Load more": every match shows | Figma draws one option and invisible headings | Owner, 2026-12-06 (answer *3 sorts, letter groups*, recommended) |
| D5 | "View Description" opens the **new PlantDetails pop-up** (`648:6114`), not the existing `/map2` profile. Two variants: a plant **with** a model shows the "3D model" / "Photos" tabs (3D model selected first); a plant **without** a model shows the photos only (no tabs, no "3D model" pill) | The owner pointed to the Figma modal | Owner, 2026-12-06 (answer to the no-model question: "have you seen the pop up modal?" with link to `673:7085`) |
| D6 | Migration **`0009_species_profile`** adds `species.family`, `origin`, `uses`, `trivia`, `plant_references` (text, nullable; `uses` and `plant_references` one item per line). The admin form gets the five fields. **R1's migration becomes `0010`** | The pop-up needs them; R2 is built before R1 | Owner, 2026-12-06 (question "New fields"; answer *Add columns + admin*, recommended) |
| D7 | "Found at:" shows **the area name only** (no "· Stop N") until R1 adds `map2_stations.number`; plain text, no link. Hidden when the plant has no place | Stop numbers arrive with R1 | Owner, 2026-12-06 (answer *Area only until R1*, recommended) |
| D8 | `/map2` and `app/map2/SpeciesProfile.jsx` are **left unchanged**. The pop-up reuses `app/map2/ModelViewer.jsx` for its 3D tab | `/map2` retires in R1. Owner adds: "if this revision succeeds we may want to drop map2 completely" (recorded under *Open questions*) | Owner, 2026-12-06 (answer: "we leave map2, but if this revision succeeds we may want to drop map2 completely") |
| D9 | **Photo gallery:** new table `species_photos` (Appendix A), **up to 12 photos per plant**, ordered; the first is the **cover** used on the card and the admin list. Existing `species.photo_path`/`photo_alt` are copied in as each plant's first photo; the two columns **stay in the table, no longer read or written by the app**, so the pre-redesign `main` code still works against a migrated database (rollback safety); a later clean-up may drop them | Owner chose a gallery | Owner, 2026-12-06 (question "What should the Photos tab show?"; answer *Add a photo gallery*). Limit 12, cover = first, columns kept: planner |
| D10 | **Area of a plant** = its first published place by `is_featured desc, position asc` (today's order, `lib/species.js:61`). A **place filter** lists every plant linked to that place; while it is active, cards and the pop-up show **that** place as the area. **Sidebar places** = published `map2_stations` with ≥1 published plant, in station `position, id` order; count = published plants linked. **3D Plant Models** = published plants with `model_path` | REDESIGN_PLAN *Areas* and *Data*; showing the filtered place avoids a card that seems not to match the filter | Planner |
| D11 | Sidebar first entry reads **"All"**, not "All (Sort by name)" | Sorting now lives in the dropdown (D4) | Planner (accepted deviation 3) |
| D12 | **URL state:** on load, `?area=<station id>` or `?area=3d` selects that sidebar entry when it is listed (else All), and `?plant=<id>` opens that plant's pop-up when the plant is in the visible list. Selecting an area writes `?area=` (All removes it); opening/closing the pop-up adds/removes `?plant=`. All writes use `history.replaceState` (the Back button leaves the page, it does not step through filters). Search and sort are not in the URL | Shareable plant links; R1 can link a legend place to `/species?area=<id>` | Planner |
| D13 | **Search** matches the trimmed, case-insensitive query as a substring of the common or scientific name. **Sorting** uses `localeCompare(a, b, "en", { sensitivity: "base" })`; ties break by common name. **Group key** = the first character of the sort field, accents stripped (NFD), upper-cased; anything not A–Z, and an empty scientific name, goes to group **"#"**, always last | Deterministic order and headings | Planner |
| D14 | **Results line:** `Showing {N} plant{s} · {area}, sorted by {sort}` + ` · matching “{query}”` when the query is not empty. `{area}`: "All", "3D plant models" or the place title; `{sort}`: "name (A to Z)", "name (Z to A)", "scientific name (A to Z)". It is an `aria-live="polite"` region. No match: the groups are replaced by "No plants match your search. Try another name or area." | Figma `638:1576` gives the pattern | Planner |
| D15 | **Cards:** the whole card is clickable through one `<button>` ("View Description →") whose `::after` covers the card (one tab stop). The status pill shows `status_tag` and is hidden when empty; no 3D badge on cards (RESULT card `645:2948` has none). No photo: the dashed placeholder with "No photo yet" (Figma "[Plant photo]") | Figma lede "Tap cards to read the plant's profile" | Planner |
| D16 | **Pop-up facts:** FAMILY = `family`, ORIGIN = `origin`, STATUS = `conservation_status`. Pills: area (white), status = `status_tag` (yellow), "3D model" (lilac, only with a model). A fact, section or pill with no value is **not rendered**; the facts row is omitted when all three are empty. Bloom season (shown on `/map2`) is not in the pop-up (Figma has no slot). "About the plant" = `description` | Figma `648:6113` | Planner |
| D17 | **References:** each line of `plant_references` is one item; a line that is a bare `http(s)://` URL renders as a link (`target="_blank" rel="noopener noreferrer"`, text = the URL); any other line is plain text. **Uses:** each non-empty line is one bullet | Simple to enter in a textarea; no markup parser | Planner |
| D18 | **Pop-up behaviour:** `role="dialog"`, `aria-modal="true"`, labelled by the plant name; opening moves focus to the name heading (`tabIndex={-1}`); Tab is trapped inside; Escape, a click on the backdrop and "Back to Gallery" close it and return focus to the card's button; body scroll is locked while open. **Previous / Next** step through the current visible list (filter + search + sort), disabled at the ends (no wrap); "n of N" counts that list. When the pressed button becomes disabled, focus moves to the other one. Each step resets the tab to the plant's default and the gallery to photo 1 | Figma `648:6101`; accessible modal pattern | Planner |
| D19 | **Gallery viewer** (Photos tab and the no-model media): one photo at a time, `object-fit: cover`, radius 8; with ≥2 photos, round ‹ › buttons (36px) at the left/right middle and a "2 / 5" counter at the bottom right. No arrow-key bindings. Alt = the photo's alt, else the plant name | Figma does not draw the gallery controls | Planner (accepted deviation 6) |
| D20 | **Three.js loads only on demand:** `PlantDetails` imports `ModelViewer` with `next/dynamic` (`ssr: false`) and renders it only while the 3D tab of a modeled plant is shown. The `/species` first load ships no Three.js | Page weight | Planner |
| D21 | Header title ships as the **Figma SVG export** of `I550:773;572:922` (glyphs outlined, texture filter included) inside the `h1` as `<img alt="Every plant has a name and story!">`, like About, FAQ and Landing (R4 D5, R5 D4, R3 D2): `public/images/species/titles/species.svg`, 1098×79, at x 81, y 213 (located on the frame render: 1% of pixels differ on overlay). Figma's layout box for the title is 104 tall (vault trap: TEXT_PATH height), so the `h1` is 104 tall with the image 12px from its top | Consistency; exact | Planner (measured) |
| D22 | Layout: **≥1200** Figma's 1440 composition (gutters 56, sidebar 280, gap 32, 3 card columns of ≈325); **1081–1199** same structure, 2 card columns; **≤1080** the sidebar sits above the results at full width and its list becomes one horizontally scrolling row of pills; **≤760** 1 card column, header padding 48/20. Pop-up: ≥1081 a 1001×774 box; ≤1080 media on top (height 320), details below, the box scrolls (`max-height: calc(100vh - 32px)`); ≤760 full screen, footer buttons wrap (Previous · n of N · Next on one row, Back to Gallery full width below). **>1440** the page letterboxes (`.page { max-width: 1440px }`) | Figma has only 1440 frames | Planner (accepted deviation 5) |
| D23 | Contrast fixes: "Found at:" label `#8A9186` instead of Figma `#5A6058` (≈2.3:1 on the card gradient, below WCAG AA). The pop-up backdrop (Figma draws none) is `rgba(13,20,9,.78)` + `blur(4px)`, as the `/map2` profile | Accessibility | Planner (accepted deviation 7) |
| D24 | **Removed:** `app/SpeciesExplorer.jsx`, `app/PageHeader.jsx` (only `/species` imports either), `getPublicSpecies`/`toPublicSpecies` (`lib/species.js:16`–`77`), the old species CSS (`app/pages.css:222`–`434` and `:1888`–`1894`) and the shared chip/search/empty-state/media-ph rules (`pages.css:142`–`207`, only `SpeciesExplorer` uses them). `.page-header*` and `.map-placeholder` rules are deleted **only if** `git grep` finds no other user (T4 step 9 decides by the grep output) | Dead code after T4 | Planner (grep) |
| D25 | **Default content:** the seed and `db/content-defaults.mjs` get no values for the new fields (sections stay hidden). The no-database fallback (`DEFAULT_MAP2_SPECIES`, 4 plants, `DEFAULT_MAP2_STATIONS`) keeps working through the new data function | MBG writes real content in the admin | Planner |
| D26 | Test data for evidence comes from a **fixture** (Appendix B), applied only to `r2-pg`: Family/Origin/Uses/trivia/References and 3 gallery photos on Jade Vine, the same fields on Rafflesia manillana, and Jade Vine linked to Tree World. Photos point at shipped images (`/images/jade-vine.jpg`, `/images/home/gate-band.jpg`, `/images/forest-full.webp`), so worktree builds in `compare.sh` show them | The seed has no photos or new fields; `public/uploads` does not exist in worktrees | Planner |

**Departures from `docs/REDESIGN_PLAN.md`** (amended in T6, edits P.1–P.8):

- *Plant detail* Decision: "opens the existing plant profile as a pop-up" → the new PlantDetails
  pop-up (D5) with a photo gallery (D9).
- *Data* section and *Production deploys* row: R2 takes migration `0009`; R1's becomes `0010` (D6).
- R1 checklist item "Migration `0009`" → "`0010`"; R2 checklist gains four items (T6 P.6).
- `AGENTS.md` "one photo per plant" → gallery (T6 A.1–A.2); `README.md` likewise (R.1–R.2).

## Scope

In scope: the five R2 checklist items, the four added items (see Traceability), D2–D26.

**Excluded:**

- `/map2`, `app/map2/*` (D8): unchanged, including `SpeciesProfile.jsx`, its CSS and `profiles.js`.
- Nav and footer internals (R0). The footer keeps its mountain band (`SiteFooter` default).
- Station admin (`StationForm.jsx`, `/admin/map/stations*`): no change. The station photo stays
  single.
- Deleting model/poster uploads when a plant is deleted (`actions.js:385`–`386` deletes only the
  photo today): pre-existing gap, not R2's; recorded under *Open questions*.
- Category chips (D3), bloom season in the pop-up (D16), stop numbers (D7, R1).
- `docs/HANDOFF.md` (history; points to `docs/REDESIGN_PLAN.md`).

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`. Page: section `546:225` "RESULT", Species instance **`550:773`**
(main component `550:768` "Species and Plants"), 1440×2457. The instance renders identically to
the component (`magick compare -metric AE`: 3 px of 3.5 M differ). Pop-up: component set
**`648:6114`**, variants `648:6113` ("3d plant") and `648:6112` ("plants"), each 1001×774; an
instance is `673:7085`.

**Page (`550:768`)** — positions are page px at 1440.

| Item | Node(s) | Spec |
|------|---------|------|
| Page fill | `550:768` | `#212E14` under `linear-gradient(180deg, rgba(31,58,36,.09) 0%, rgba(233,233,145,.2) 100%)` |
| Backdrop | `553:1291` | 1440×2250, `linear-gradient(180deg, rgba(0,0,0,.69), rgba(32,46,19,.69))` over photo `77b8203e…` (= `forest-full.webp`). Already built: `app/species/page.jsx:25` `ForestBackdrop shade={0.69} height={2250} src="/images/forest-full.webp"` |
| Nav | `358:444` | R0, active "Species & Plants" |
| Header | `347:720` | x 0 (Figma −1), y 118, 1440×240, padding 83/80/0. Title `572:922`: TEXT_PATH, ITC Flora Bold 64 +0.01em upper `#E9E991`; export 1098×79 at x 81, y 213 (D21); layout box 104 tall + 16 padding below. Lede `347:723` "Browse any plant of Makiling Botanic Garden. Tap cards to read the plant's profile." Inter Regular 18 `#FFFFFF`, 1018 wide, box y 321, h 22 |
| Section | `638:1493` | y 358, 1440, padding 21/0 |
| Search | `638:1515` → `638:1516` | frame padding 28/56/12 (input x 56, y 407, 1328×48); fill `#E9E991`, border 1.5 `#21211C`, radius 24, padding 0 20; placeholder "Search by common or scientific name" Inter 14 `#2D3B21` |
| Browse layout | `638:1518` | y 507, padding 12/56/56, gap 32 |
| Area filter | `638:1519` | x 56, y 519, 280 wide, padding 16/12, gap 2; `linear-gradient(0deg, #435E27 0%, #1A250F 100%)`, border 1 `#B9BEB3`, radius 10. Title `638:1520` "Browse by area" Inter Semi Bold 16 `#E9E991`; spacer 6 (`638:1521`) |
| Area item | `638:1522` (active), `638:1525` (3D), `638:1532`… | row, padding 10/12, gap 8, radius 6. Active: fill `#2D3B21`, label Inter Semi Bold 14 `#FFFFFF`, count Inter 12 `#D3D7CF`. Other: label Inter 14 `#E9E991`, count Inter 12 `#FFFFFF`. 3D item has the 16×16 cube icon `638:1526` (stroke `#E9E991` 1.2). Divider `638:1531` 1px `#D3D7CF` after the 3D item. Figma's place list (Tree World … Mt. Makiling Trail) is sample data; the build lists the database's places (D10) |
| Results | `638:1574` | x 368, 1016 wide, gap 24 |
| Results line | `638:1576` | Inter 14 `#E1E4DE`, copy D14 |
| Sort | `638:1577` | right-aligned, padding 8/14, border 1 `#E9E991`, radius 6; "Name (A to Z)  ▾" Inter Semi Bold 13 `#E9E991` |
| Letter group | `638:1579`, `638:1587` | gap 14. Heading row `638:1580`: gap 12, letter Inter Bold 24 (`#21211C` in Figma → `#E9E991`, D4), rule 1px `#B9BEB3` filling the row |
| Card grid | `645:3424` | padding 10, gap 10 → 3 cards of 325; row gap 73 (card bottoms 436 → next top 509 in `645:3431`). Figma clips the group to 2 rows (`overflowScroll` prototype frame); the build shows every card (accepted deviation 4) |
| Card | `645:2948` (via `646:4651`) | 325×426 (`min-height`), padding 14, gap 17, radius 10, border 1 `#B9BEB3`, fill `rgba(0,0,0,.37)` + `linear-gradient(0deg, #435E27 0%, #1A250F 30%)`. Photo `638:2720`: 220 tall, radius 6, placeholder `#E1E4DE` with 1.5px dashed `#8A9186`, text Inter 13 `#4A5048`. Status pill `638:2723`: padding 3/10, radius 12, fill `#E1E4DE`, border 1 `#8A9186`, Inter Semi Bold 11 `#4A5048`. Text group gap 16: name `638:2730` ITC Flora Bold 24 `#E9E991`; then gap 10: scientific `638:2731` Inter 13 `#C9CDB5`, area `638:2732` Inter 12 `#C9CDB5`, action row right-aligned `638:2733` "View Description  →" Inter Semi Bold 13 `#BBBB78` |
| Footer | `662:6938` (mountain `662:6939` + New Footer `662:6942`) | y 1822 = 154 below the section's end (1668). R0 `SiteFooter` with band |

**Pop-up (`648:6113` / `648:6112`)** — positions inside the 1001×774 box.

| Item | Node(s) | Spec |
|------|---------|------|
| Box | `648:6113` / `638:2753` | 1001×774, radius 20, fill `rgba(0,0,0,.15)` + `linear-gradient(0deg, #435E27 0%, #1A250F 40%)`, border 1.5 `#2B2F2A`; padding 50, gap 30 |
| Tags | `638:2755` | padding 20/28/12, gap 8. Pills padding 4/12, radius 14, Inter Semi Bold 12: area fill `#FFFFFF` border+text `#2B2F2A`; status fill `#F7F7A8` border `#8A9186` text `#4A5048`; "3D model" fill `#EEE5FF` border `#F091AB` text `#410918` |
| Body | `638:2764` | padding 8/28/24, gap 32 |
| Media | `638:2765` | 380×447, gap 12. Tabs `638:2766` gap 8: chips padding 8/14, radius 20, border 1 `#2B2F2A`, Inter Semi Bold 13; selected fill `#2B2F2A` text `#FFFFFF`; other fill `#FFFFFF` text `#2B2F2A`. Viewer `638:2771`: 380×401, fill `#E1E4DE`, 1.5 dashed `#8A9186`, radius 8. No-model variant `648:6060`: 380×447 (Figma 448) photo area, no tabs |
| Details | `638:2790` | gap 14. Name ITC Flora Bold 32 `#E9E991`; scientific Inter 15 `#C9CDB5`. Facts `638:2793` gap 8, each fill `#F4F5F2`, border 1 `#D3D7CF`, radius 6, padding 8/10, gap 2: label Inter Bold 10 `#5A6058` (FAMILY, ORIGIN, STATUS), value Inter Semi Bold 13 `#202E13` |
| Scrolling details | `638:2806` | height 250, padding-right 16, gap 14, `overflow-y: auto` (Figma's scrollbar hint `638:2821` → a 6px `#B9BEB3` thumb, radius 3). Sections gap 6: heading Inter Semi Bold 16 `#E9E991` ("About the plant", "Uses and importance", "Did you know?", "References"); body Inter 13 `#C9CDB5`; uses as a bulleted list |
| Found at | `638:2822` | padding 10/12, border 1 `#B9BEB3`, radius 6, gap 8: "Found at:" Inter 12 (`#8A9186`, D23), value Inter Semi Bold 13 `#E9E991` (D7) |
| Footer actions | `638:2825` | padding 16/28, border-top 1 `#D3D7CF`, gap 12. Buttons padding 14/20, radius 6, border 1.5 `#2B2F2A`, Inter Semi Bold 14 `#2B2F2A`: "‹ Previous", "Next ›" fill `#FFFFFF`; counter "{n} of {N}" Inter 13 `#C9CDB5`; "Back to Gallery" fill `#F091AB`, right-aligned |

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T6):

1. **Header title is an SVG image** with the heading as `alt` (D21): not selectable; a font swap
   re-exports `public/images/species/titles/species.svg`.
2. **Letter headings are cream `#E9E991`** (Figma `#21211C`, invisible on the backdrop) (D4).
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

## Routes and redirects

| Path | Old path | Status | Access | Task |
|------|----------|--------|--------|------|
| `/species` (rebuilt; reads `?area=` and `?plant=`, D12) | — | 200, dynamic (`force-dynamic`, unchanged) | public | T4, T5 |
| `/images/species/titles/species.svg` (new static file) | — | 200 | public | T1 |
| `/admin/map/plants/new`, `/admin/map/plants/[id]` (form changed) | — | 200 | admin | T3 |
| `POST /api/media` (unchanged; called once per gallery file) | — | 201 | admin | T3 |

No redirect changes. `/map2` unchanged (D8).

## Data, migrations and seed

| Change | Where | Task |
|--------|-------|------|
| Migration **`0009_species_profile`** (Appendix A): `species` + `family`, `origin`, `uses`, `trivia`, `plant_references` (text, nullable); new table `species_photos` (`id`, `species_id` → `species` on delete cascade, `path`, `alt`, `position`, `created_at`) + index; existing `photo_path`/`photo_alt` copied as position 0 | `db/migrations.mjs`, appended after `0008_faq_redesign` (`:270`–`289`) | T2 |
| `species.photo_path`, `photo_alt` kept, no longer read or written (D9) | — | T2/T3 |
| Seed: none. `scripts/seed.mjs` and `db/content-defaults.mjs` unchanged (D25) | — | — |
| No `site_settings` key | — | — |

**Production:** the migration changes the production database when `feat/redesign` ships (or on a
preview deploy). It only adds columns and a table and copies rows; the pre-redesign code ignores
them. REDESIGN_PLAN's rule stands: `pg_dump` before any production preview.

## New dependencies and assets

- **npm packages:** none (`next/dynamic`, R3F and Three are already dependencies, `package.json:15`–`22`).
- **Local tools (not shipped):** ImageMagick, the Figma MCP server, Docker (throwaway Postgres),
  Playwright from the npx cache with `/usr/bin/chromium-browser`, `psql` inside the `r2-pg`
  container (`docker exec`).
- **Assets** from the owner's Figma file:

  | File | Source | Size |
  |------|--------|------|
  | `public/images/species/titles/species.svg` (new) | node `I550:773;572:922` | 1098×79 (one `feTurbulence`) |
  | `docs/evidence/r2/t4/figma-src/r2-figma-species.jpg` (evidence) | frame `550:773` at 1× | 1440×2457 |
  | `docs/evidence/r2/t5/figma-src/r2-figma-modal-3d.jpg`, `r2-figma-modal-plain.jpg` (evidence) | `648:6113`, `648:6112` at 1× | 1001×774 each |

  The two icons (sidebar cube `638:1526`, 16×16; viewer cube `638:2772`, 72×72) are inline SVG in
  JSX (Appendix D gives the paths), not files.
- **Services:** none.
- **Approval:** the gallery and the new columns follow the owner's answers of 2026-12-06 (D6, D9);
  the title SVG follows the pattern the owner chose for About (R4 D5). No third-party dependency.

## Files

**New:** `app/species/SpeciesBrowser.jsx`, `app/species/SpeciesCard.jsx`,
`app/species/PlantDetails.jsx`, `app/species/PlantGallery.jsx`, `app/admin/PhotoListField.jsx`,
`public/images/species/titles/species.svg`; evidence under `docs/evidence/r2/`.

**Changed:** `db/migrations.mjs` (T2), `lib/species.js` (T2, T4), `lib/map2.js` (T2: `export` on
`toModel` `:20` and `toHotspot` `:31`), `app/admin/SpeciesForm.jsx` (T3),
`app/admin/actions.js` (T3), `app/admin/PlantCard.jsx` (T3), `app/admin/map/plants/page.jsx` (T3,
hint copy), `app/species/page.jsx` (T4), `app/pages.css` (T3 admin rules, T4/T5 page and pop-up
block), `AGENTS.md`, `README.md`, `docs/REDESIGN_PLAN.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, this file (T6).

**Deleted (T4):** `app/SpeciesExplorer.jsx`, `app/PageHeader.jsx`.

**Local helpers** (git-ignored, under `node_modules/.cache/r2/`, never committed): `r2.sh`
(Appendix E), `measure.mjs` (Appendix F), `states.mjs` (Appendix G), `modal.mjs` and
`admin-shot.mjs` (T1 step 1), `fixture.sql` (Appendix B), logs, `server.pid`, regression shots,
`pr-body.md`. Figma downloads in `node_modules/.cache/figma-r2/` (vault trap: the Figma MCP only
writes inside the repo; the planning session already downloaded `species-frame.png`,
`species-title.svg`, `modal-3d.png`, `modal-plain.png` there).

## Facts the edits rely on (at `b374b2e`)

- `app/species/page.jsx` (39 lines): `SpeciesPage()` `:17` loads `getPublicSpecies()` and
  `getSiteSettings()`; renders `.page.species-page.page--forest` (`:24`), `ForestBackdrop`
  (`:25`), `SiteNav active="/species"` (`:26`), `PageHeader` (`:28`–`32`), `SpeciesExplorer`
  (`:34`), `SiteFooter` (`:36`). `metadata` `:11`–`15`, `dynamic = "force-dynamic"` `:9`.
- `lib/species.js` (167 lines): `toPublicSpecies` `:19`–`34`, `getPublicSpecies` `:39`–`77`
  (published plants **joined** to a published station: D2 drops that rule); `listSpeciesAdmin`
  `:81`; `getSpecies` `:99`; `createSpecies` `:105`–`123`; `updateSpecies` `:125`–`143`;
  `deleteSpecies` `:146`–`150` (returns `photo_path`); `moveSpecies` `:152`.
- `lib/map2.js` (412 lines): `toModel(row)` `:20`–`29` → `{ src, poster, scale, rotationY,
  cameraDistance }`; `toHotspot(row)` `:31`–`40` → `{ id, label, description, x, y, z }`; neither
  exported. `getPublicMap2Data` `:174` is not changed.
- `db/migrations.mjs` (290 lines): `export const migrations = [` `:7`; last entry
  `0008_faq_redesign` `:270`–`289`; closing `];` `:290`. Each entry is `{ id, statements: [...] }`,
  run in a transaction.
- Tables (`0002` `:65`–`79`, `0006` `:199`–`256`): `species(id, common_name, scientific_name,
  status_tag, description, categories, photo_path, photo_alt, position, published, …,
  bloom_season, conservation_status, model_path, model_poster_path, model_scale,
  model_rotation_y, model_camera_distance)`; `map2_stations(id, title, …, position, published)`;
  `map2_station_species(station_id, species_id, position, is_featured)`;
  `map2_hotspots(…, species_id, label, description, x, y, z, position)`.
- Seed (`scripts/seed.mjs`): `DEFAULT_SPECIES` (6) only into an empty table (`:41`–`57`), then the
  4 `DEFAULT_MAP2_SPECIES` upserted by lower-case name (`:59`–`119`; Rafflesia manillana exists in
  both), then 5 stations with one featured link each (`:121`–`171`, Forest Pavilion → Waling-Waling
  Orchid). A seeded database has **9 plants** (Jade Vine, Kabatete, Narra, Philippine Ground
  Orchid, Philippine Tree Fern, Rafflesia manillana, Red Jade Vine, Vanilla Orchid, Waling-Waling
  Orchid), **4 with a model** (Philippine Tree Fern, Rafflesia manillana, Red Jade Vine, Vanilla
  Orchid), **5 places with 1 plant each**, no photos.
- `app/admin/SpeciesForm.jsx` (275 lines): photo state `:26`–`30`, `handleFile` `:34`–`57`
  (`fetch("/api/media")`, sets `photoPath`), `clearPhoto` `:59`–`64`, hidden inputs `photo_path`
  `:69` and `remove_photo` `:70`, description field `:118`–`131`, bloom/conservation grid
  `:133`–`163`, categories `:165`–`180`, stations `MultiPicker` `:182`–`194` (hint `:185`), Photo
  fieldset `:196`–`245`, `ModelUpload` `:247`, submit disabled while uploading `:268`.
- `app/admin/actions.js` (551 lines): limits `:160`–`164`; `parseSpeciesForm` `:207`–`279`
  (photo `:229`–`230`, data object `:260`–`278`); `createSpeciesAction` `:281`–`304`;
  `updateSpeciesAction` `:306`–`375` (photo replace/remove `:330`–`339`); `deleteSpeciesAction`
  `:377`–`391` (`deleteUpload(photoPath)` `:385`–`386`). Imports from `lib/species` `:19`–`26`,
  `deleteUpload` `:37`.
- `lib/media.js`: `savePhoto(file, folder)` `:28` (8 MB, JPG/PNG/WEBP/GIF), `deleteUpload(path)`
  `:82` (ignores non-`/uploads/` paths). `POST /api/media` (`app/api/media/route.js:8`) returns
  `{ ok, path }` with status 201.
- `app/admin/PlantCard.jsx:21`–`23` shows `plant.photo_path` as the thumbnail;
  `app/admin/map/plants/page.jsx:56`–`59` holds the "Only plants linked to a station…" hint.
- `app/map2/ModelViewer.jsx` (313 lines): default export `ModelViewer({ model, hotspots })` `:173`,
  returns `null` without a model (`:187`); root `.map2-viewer` > `.map2-viewer__stage`. CSS
  `app/globals.css:1801`–`1864`: `.map2-viewer__stage { min-height: 560px; border-radius: 24px }`
  (`:1807`), 440 at ≤1250 (`:1990`), 360 at ≤880 (`:2026`).
- `app/pages.css`: shared chip/search/empty/media-ph/map-placeholder rules `:142`–`220`; species
  block `:222`–`434`, ending before `/* --- About page (UPDATED HI-FRAME) --- */` `:436`;
  `.info-card__media--photo` `:1888`–`1894`; admin species form `:1896`–`1962` with `.admin-photo`
  `:1931`–`1950`. `app/layout.jsx:4` imports `pages.css`.
- The FAQ header pattern to copy (R5): `app/faq/page.jsx:59`–`72` (`<h1>` wrapping the title
  `<img>`), CSS `pages.css:923`–`960`.
- `SiteFooter({ band = true })` `app/SiteFooter.jsx:25`.
- `<html data-scroll-behavior="smooth">` (`app/layout.jsx:32`): pointer tests scroll with
  `behavior: "instant"` (vault trap).

## Test environment (set up once, in T1)

**(main) Database.** After "R2 helpers" (T1 step 1): `bash node_modules/.cache/r2/r2.sh db-up`
(expected last lines: `site settings ensured`, `seeded 5 Map2 stations`, `created admin account
admin@example.test`). The **fixture is applied in T2 after the migration** (it writes the new
columns). If `r2-pg` already runs (a resumed session), skip `db-up`.

**Expected numbers** (seeded + fixture, used by `states`): All **9**; 3D Plant Models **4**;
places in order Philippine Plants Row 1, Tree World **2**, Bambusetum 1, Molave Forest 1, Forest
Pavilion 1. Name A–Z groups: J, K, N, P, R, V, W (7). Scientific A–Z groups: M, N, P, R, S, V, W, #
(Philippine Tree Fern has no scientific name).

## Tasks

### T1 — Test setup, baseline shots, title asset

**Model:** Haiku 5.5, low (grunt), plus **(main)** steps.

**Grunt:** "R2 helpers" (write the helper files), "R2 T1 baseline" (serve, baseline shots,
regress, admin shot), "R2 T1 assets" (title SVG check and copy, Figma JPEGs, evidence `.md`,
`git add`). **Main:** `db-up`, the Figma downloads, the commit.

**Files:** new `public/images/species/titles/species.svg`,
`docs/evidence/r2/baseline/before-species-1440.png`, `before-species-1080.png`,
`before-species-390.png`, `before-admin-plant-1440.png`, `docs/evidence/r2/t1/t1-assets-compare.md`.
Created now, committed in T4/T5: `docs/evidence/r2/t4/figma-src/r2-figma-species.jpg`,
`docs/evidence/r2/t5/figma-src/r2-figma-modal-3d.jpg`, `r2-figma-modal-plain.jpg`.

**Steps:**

1. **Grunt — "R2 helpers":** create `node_modules/.cache/r2/` and write, verbatim from this file:
   `r2.sh` (Appendix E), `measure.mjs` (Appendix F), `states.mjs` (Appendix G), `fixture.sql`
   (Appendix B), `admin-shot.mjs` (Appendix J), and `modal.mjs` from the spec in Appendix H. Report
   `wc -l node_modules/.cache/r2/*`, `ss -ltn 'sport = :3001'` (header only expected) and
   `bash node_modules/.cache/r2/r2.sh` (usage, exit 2).
2. **(main)** `bash node_modules/.cache/r2/r2.sh db-up`.
3. **Grunt — "R2 T1 baseline":** report `git log --oneline -3` (HEAD = the plan commit on top of
   `b374b2e`) and `git status --short` (empty); `mkdir -p docs/evidence/r2/baseline`;
   `r2.sh serve`; `r2.sh measure 1440 docs/evidence/r2/baseline/before-species-1440.png`;
   `r2.sh measure 1080 docs/evidence/r2/baseline/before-species-1080.png`;
   `r2.sh measure 390 docs/evidence/r2/baseline/before-species-390.png`;
   `r2.sh admin docs/evidence/r2/baseline/before-admin-plant-1440.png /admin/map/plants/1`;
   `r2.sh regress node_modules/.cache/r2/before` (four heights, `horizontal scroll: none` each).
   Record the printed page heights in the T1 Outcome.
4. **(main)** Figma downloads (`download_figma_images`, fileKey `rMr6PAgg6ZPWsDdQwbPGgk`):
   localPath `public/images/species/titles`, node `{nodeId: "I550:773;572:922", fileName:
   "species.svg"}`; localPath `node_modules/.cache/figma-r2`, `pngScale: 1`, nodes
   `550:773` → `species-frame.png`, `648:6113` → `modal-3d.png`, `648:6112` → `modal-plain.png`
   (skip any that already exist with the sizes in *New dependencies and assets*).
5. **Grunt — "R2 T1 assets":** `head -c 100 public/images/species/titles/species.svg; echo`
   (expect `width="1098" height="79"`), `grep -c feTurbulence public/images/species/titles/species.svg`
   (expect 1); `mkdir -p docs/evidence/r2/t1 docs/evidence/r2/t4/figma-src docs/evidence/r2/t5/figma-src`;
   `magick node_modules/.cache/figma-r2/species-frame.png -quality 85 docs/evidence/r2/t4/figma-src/r2-figma-species.jpg`;
   the same for `modal-3d.png` → `t5/figma-src/r2-figma-modal-3d.jpg` and `modal-plain.png` →
   `t5/figma-src/r2-figma-modal-plain.jpg`; `identify` the three JPEGs (1440x2457, 1001x774,
   1001x774). Write `docs/evidence/r2/t1/t1-assets-compare.md`: heading `# R2 T1 — assets`, a
   *Before* line ("`public/images/species/` does not exist at `b374b2e`"), an *After* block with
   `ls -l public/images/species/titles` and the `head -c 100` output, and "No layout change:
   nothing references the file yet." Then `git add public/images/species docs/evidence/r2/baseline docs/evidence/r2/t1`
   and report `git status --short`.
6. **(main)** Look at `before-species-1440.png` (the pre-R2 page: chips, big 612px cards) and
   commit.

**Test plan:** step 1 usage output; step 3 server and shots; step 5 SVG size/filter and JPEG
sizes.

**Done when:**
- [ ] `species.svg` is 1098×79 with one `feTurbulence`; three Figma JPEGs at the sizes above.
- [ ] Four baseline shots exist; `regress` prints four heights with no horizontal scroll.

**Evidence:** `t1-assets-compare.md` (nothing changes on screen) and the baseline shots.

**Commit:** `chore(species): RESULT Species title asset`

### T2 — Migration `0009_species_profile` and data layer

**Model:** Opus 5.5, high.

**Grunt:** "R2 T2 check" (serve, `regress`, `measure 1440` of the unchanged page). **Main:** the
code, `db:migrate` via `r2.sh db-up`, `fixture`, the `psql` queries into the evidence file, the
commit.

**Files:** `db/migrations.mjs`, `lib/species.js`, `lib/map2.js`; evidence
`docs/evidence/r2/t2/t2-data-compare.md`.

**Steps:**

1. `db/migrations.mjs`: insert the Appendix A entry after the `0008_faq_redesign` entry's closing
   `},` (`:289`), before `];` (`:290`).
2. `lib/map2.js`: add `export` to `function toModel` (`:20`) and `function toHotspot` (`:31`). No
   other change.
3. `lib/species.js` — add (do **not** remove `getPublicSpecies` yet; T4 does):
   - `splitLines(text)` (not exported): `String(text || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean)`.
   - `export async function getSpeciesPage()` → `{ plants, areas, source }` with the shapes in
     Appendix D (*Data contract*). Database path, four queries in one `try`:
     (a) `select * from species where published = true order by position asc, id asc`;
     (b) `select link.species_id, link.station_id, st.title, link.is_featured, link.position,
     st.position as station_position from map2_station_species link join map2_stations st on
     st.id = link.station_id join species sp on sp.id = link.species_id where st.published = true
     and sp.published = true order by link.species_id, link.is_featured desc, link.position asc`;
     (c) `select species_id, path, alt from species_photos order by species_id, position, id`;
     (d) `select * from map2_hotspots where species_id is not null order by position asc, id asc`.
     `plant.areas` = (b) rows of that plant in query order (`{ id: station_id, title }`);
     `areas` = distinct stations from (b) ordered by `station_position, station_id`, `count` =
     number of plants linked; `plant.model = toModel(row)`, `plant.hotspots` = (d) rows of the
     plant through `toHotspot` (only when `model` is not null, else `[]`); `photos` from (c) as
     `{ src: path, alt: alt || "" }`. `source: "database"`.
     Fallback (`!isDatabaseConfigured()` or the `catch`, which logs
     `getSpeciesPage failed; using defaults:` + message): plants from `DEFAULT_MAP2_SPECIES`
     (id `default-species-<n>`), each linked to the `DEFAULT_MAP2_STATIONS` entry whose `species`
     equals its `common_name` (id `default-station-<n>`), photos `[]`, new fields empty, model
     from `model_path`/`model_poster_path` with scale 1, rotationY 0, cameraDistance 2.4,
     hotspots from the default's `hotspots` with ids `hs-<plant index>-<i>`; `source: "defaults"`.
   - `export async function getSpeciesPhotos(speciesId)` → rows `{ id, path, alt, position }`
     ordered by `position, id`.
   - `export async function setSpeciesPhotos(speciesId, photos)` (photos = `[{ path, alt }]`):
     in `sql.begin`: `delete from species_photos where species_id = $1`, then insert each with
     `position` = its index.
   - `listSpeciesAdmin()` (`:81`): select `sp.*, (select p.path from species_photos p where
     p.species_id = sp.id order by p.position, p.id limit 1) as cover_path` from `species sp`,
     same order.
   - `createSpecies` / `updateSpecies` (`:105`, `:125`): add the five columns `family`, `origin`,
     `uses`, `trivia`, `plant_references` to the insert/update; **remove** `photo_path` and
     `photo_alt` from both (D9).
   - `deleteSpecies(id)` (`:146`): first `select path from species_photos where species_id = $1`,
     then delete the species; return the array of paths (was one `photo_path`).
4. **(main)** `bash node_modules/.cache/r2/r2.sh db-up` (re-runs `db:migrate` on the running
   `r2-pg`; expect `0009_species_profile` applied), then `r2.sh fixture` (expect the Appendix B
   counts).
5. **Grunt — "R2 T2 check":** `r2.sh serve`; `r2.sh measure 1440 -` (the old page still renders:
   same height as T1's baseline); `r2.sh regress node_modules/.cache/r2/after-t2` and
   `magick compare -metric AE` of each `before-<p>-1440.png` vs `after-t2-<p>-1440.png` for `home`,
   `about`, `faq`, `map2` (expect `0`).
6. **(main)** Write `docs/evidence/r2/t2/t2-data-compare.md` (grunt's rules forbid Docker) with
   `# R2 T2 — migration 0009 and data layer`, a *Before* block (the T1 `\d species` output is not
   available; write "`species` has no family/origin/uses/trivia/plant_references; no
   `species_photos` table (`db/migrations.mjs` at `b374b2e`)"), and an *After* block with the
   output of `docker exec r2-pg psql -U mbg -d mbg -c '\d species_photos'`,
   `docker exec r2-pg psql -U mbg -d mbg -c "select id from _migrations order by id desc limit 2"`
   and `docker exec r2-pg psql -U mbg -d mbg -c "select sp.common_name, count(p.*) from species sp left join species_photos p on p.species_id = sp.id group by 1 order by 1"`
   (run by the main session).

**Test plan:** migration applies once and re-running `db:migrate` is a no-op; `/species` (old page)
and the four other pages unchanged; `species_photos` counts: Jade Vine 3, Rafflesia manillana 1,
others 0 (after the fixture).

**Done when:**
- [ ] `_migrations` lists `0009_species_profile`; a second `db:migrate` prints nothing new.
- [ ] Build passes; old `/species` renders with T1's height; four `regress` comparisons print `0`.

**Evidence:** `t2-data-compare.md` (nothing changes on screen).

**Commit:** `feat(species): species profile fields and photo gallery table (migration 0009)`

### T3 — Admin: new fields and photo gallery editor

**Model:** Opus 5.5, high.

**Grunt:** "R2 T3 check" (serve, admin shots, `regress`, `measure 1440` of `/species`). **Main:**
the code, the manual admin flow, the side-by-side image, the commit.

**Files:** new `app/admin/PhotoListField.jsx`; `app/admin/SpeciesForm.jsx`,
`app/admin/actions.js`, `app/admin/PlantCard.jsx`, `app/admin/map/plants/page.jsx`,
`app/admin/map/plants/[id]/page.jsx`, `app/pages.css` (admin rules only); evidence
`docs/evidence/r2/t3/t3-after-admin-plant-1440.png`, `t3-admin-plant-compare.jpg`,
`t3-admin-flow.md`.

**Steps:**

1. **`app/admin/PhotoListField.jsx`** (new, `"use client"`), props
   `{ initial = [] }` (`[{ path, alt }]`). State: the list. Renders a `fieldset.admin-fieldset`
   with legend "Photos", the hint "Up to 12 photos. The first one is the cover shown on the
   Species card. Use the arrows to change the order.", then an `ol.admin-photos` with one
   `li.admin-photos__item` per photo: `<img class="admin-photos__thumb">` (120×120, cover), a
   "Cover" badge on index 0, an alt input (`name="photo_alt"`, label "Alt text", placeholder
   "Describe the photo for screen readers", `maxLength={200}`), a hidden `name="photo_path"`
   input, and buttons "Move earlier" / "Move later" (disabled at the ends) and "Remove"
   (`admin-btn admin-btn--danger`). Below: a file input (`multiple`,
   `accept="image/jpeg,image/png,image/webp,image/gif"`, `aria-label="Add photos"`), disabled
   while uploading or when 12 photos are listed. On change: upload the selected files **one after
   another** to `POST /api/media` (body `file`), append each returned path with alt `""`, stop
   adding at 12 and show "Only 12 photos per plant; the rest were skipped."; on an error show the
   message as `span.field__error` and keep the files already added. Exposes busy state through an
   `onBusyChange(boolean)` prop (like `ModelUpload`).
2. **`SpeciesForm.jsx`:** remove the photo state, `handleFile`, `clearPhoto`, the two hidden
   inputs (`:26`–`30`, `:34`–`64`, `:69`–`70`) and the Photo fieldset (`:196`–`245`); add prop
   `photos = []` and render `<PhotoListField initial={photos} onBusyChange={setPhotosBusy} />` in
   its place; the submit button is disabled while `photosBusy` too (`:268`). After the
   conservation grid (`:163`) add: a grid with **Family** (`name="family"`, placeholder
   "e.g. Fabaceae") and **Origin** (`name="origin"`, placeholder "e.g. Philippines (endemic)");
   then textareas **Uses and importance** (`name="uses"`, rows 4, hint "One use per line; each
   line becomes a bullet."), **Did you know?** (`name="trivia"`, rows 3) and **References**
   (`name="plant_references"`, rows 3, hint "One source per line. A line that is only a web
   address becomes a link."). Each field shows `state.errors.<name>` like the others. Rename the
   Description label to "About the plant (description)". Replace the stations hint `:185` with
   Appendix C *Admin hint (form)*.
3. **`actions.js`:** add `MAX_FAMILY = 120`, `MAX_ORIGIN = 120`, `MAX_LIST = 1200`,
   `MAX_TRIVIA = 600`, `MAX_PHOTOS = 12` next to `:160`–`164`. In `parseSpeciesForm`: read and trim
   `family`, `origin`, `uses`, `trivia`, `plant_references` (errors "That family is too long.",
   "That origin is too long.", "That list is too long.", "That text is too long.", "That list is
   too long."); read photos as `formData.getAll("photo_path")` zipped with
   `formData.getAll("photo_alt")`, keep only paths starting with `/uploads/species/`, trim alts to
   200, de-duplicate by path, at most 12 (more → error `photos: "Only 12 photos per plant."`);
   drop `photo_path`, `photo_alt`, `removePhoto` from `data`; return `photos` beside `stationIds`.
   `createSpeciesAction`: after `createSpecies`, `await setSpeciesPhotos(id, parsed.photos)`.
   `updateSpeciesAction`: replace the photo block `:330`–`339` with: `current =
   await getSpeciesPhotos(id)`; delete (`deleteUpload`) every current path not in the submitted
   list; `await setSpeciesPhotos(id, parsed.photos)`; drop `photo_path` from the `updateSpecies`
   call (`:362`–`367`). `deleteSpeciesAction` `:385`–`386`: `const paths = await
   deleteSpecies(id); for (const p of paths) await deleteUpload(p);`. Import `getSpeciesPhotos`,
   `setSpeciesPhotos` from `lib/species` (`:19`–`26`).
4. **`app/admin/map/plants/[id]/page.jsx`:** load `getSpeciesPhotos(numericId)` with the hotspots
   (`:33`–`36`) and pass `photos={photos.map(({ path, alt }) => ({ path, alt: alt || "" }))}`.
5. **`PlantCard.jsx:21`–`23`:** use `plant.cover_path` instead of `plant.photo_path`.
6. **`app/admin/map/plants/page.jsx:56`–`59`:** replace the hint with Appendix C *Admin hint
   (list)*.
7. **`app/pages.css`** after `.admin-photo__actions .admin-field__input` (`:1948`–`1950`): add
   `.admin-photos` (grid, `repeat(auto-fill, minmax(220px, 1fr))`, gap 16, list reset),
   `.admin-photos__item` (flex column, gap 8, padding 12, border 1px `#d9ddd3`, radius 10),
   `.admin-photos__thumb` (120×120, `object-fit: cover`, radius 8), `.admin-photos__cover` (badge:
   padding 2/8, radius 10, background `#1f3a24`, color `#fff`, 12px, weight 600, align-self
   flex-start), `.admin-photos__buttons` (flex, wrap, gap 8). Delete `.admin-photo`
   (`:1931`–`1938`), which nothing uses after step 2.
8. **(main) Admin flow** on :3001 (log in `admin@example.test` / `r2-test-pass`): edit Jade Vine →
   three photos listed, Cover on the first; move the third to first → Save → toast "Species
   saved." → reload: order kept; upload two PNGs → 5 listed → Save; remove one uploaded photo →
   Save → its file is gone (`ls public/uploads/species/`); fill Family "Fabaceae", Uses two lines →
   Save → values kept; a 121-character Family → inline error, nothing saved. Create a plant "R2
   test plant" with one photo → redirect + toast; delete it → its file is gone. Record each
   check with ✅/❌ in `t3-admin-flow.md`.
9. **Grunt — "R2 T3 check":** `r2.sh serve`; `r2.sh admin docs/evidence/r2/t3/t3-after-admin-plant-1440.png /admin/map/plants/1`;
   `magick docs/evidence/r2/baseline/before-admin-plant-1440.png docs/evidence/r2/t3/t3-after-admin-plant-1440.png -background '#ffffff' -gravity north +append -resize 2880x\> -quality 82 docs/evidence/r2/t3/t3-admin-plant-compare.jpg`;
   `r2.sh measure 1440 -` (old `/species`, T1 height); `r2.sh regress node_modules/.cache/r2/after-t3`
   + the four `magick compare` (expect `0`).

**Test plan:** step 8 flow; step 9 shots; `/species` and the other pages unchanged.

**Done when:**
- [ ] Every line of `t3-admin-flow.md` is ✅; build passes; `regress` prints `0` four times.

**Evidence:** `t3-admin-plant-compare.jpg` (Old | New, admin has no Figma design),
`t3-admin-flow.md`.

**Commit:** `feat(admin): plant profile fields and photo gallery editor`

### T4 — `/species` page

**Model:** Opus 5.5, high.

**Grunt:** "R2 T4 cleanup greps", "R2 T4 check" (serve, seven `measure` widths, `states`,
`regress`), "R2 T4 evidence" (`compare`). **Main:** the code, `t4-figma.json`, judging shots, the
commit.

**Files:** new `app/species/SpeciesBrowser.jsx`, `app/species/SpeciesCard.jsx`;
`app/species/page.jsx`, `lib/species.js`, `app/pages.css`; deleted `app/SpeciesExplorer.jsx`,
`app/PageHeader.jsx`; evidence `docs/evidence/r2/t4/figma-src/r2-figma-species.jpg` (from T1),
`t4-figma.json`, `t4-species-figma.jpg`, `t4-after-species-1080.png`, `t4-after-species-760.png`,
`t4-after-species-390.png`, `t4-states.md`.

**Steps:**

1. **`app/species/page.jsx`:** `getSpeciesPage()` replaces `getPublicSpecies()`; render, inside the
   existing `.page.species-page.page--forest` with `ForestBackdrop` (`:25`) and `SiteNav` (`:26`):
   `<header className="species-head">` > `.species-head__inner` > `<h1 className="species-head__title">`
   wrapping `<img className="species-head__title-img" src="/images/species/titles/species.svg"
   width={1098} height={79} alt="Every plant has a name and story!">` and
   `<p className="species-head__lede">` (Appendix C); then
   `<SpeciesBrowser plants={plants} areas={areas} />`; then `<SiteFooter />`. `metadata.description`
   becomes Appendix C *Meta description*. Drop the `PageHeader`, `SpeciesExplorer` and
   `SPECIES_CATEGORIES` imports.
2. **`app/species/SpeciesCard.jsx`** (no state; rendered by the client browser): props
   `{ plant, area, onOpen }`. Markup: `<article className="species-card">` > photo
   (`plant.photos[0]` → `<img className="species-card__photo" loading="lazy" src alt>`, else
   `<div className="species-card__photo species-card__photo--empty"><span>No photo yet</span></div>`),
   `<span className="species-card__status">` (only with `plant.tag`), `<div className="species-card__text">`
   > `<h3 className="species-card__name">` + `<div className="species-card__meta">` >
   `<p className="species-card__sci">` (only with `plant.scientific`) +
   `<p className="species-card__area">` (only with `area`) + `<div className="species-card__actions">`
   > `<button type="button" className="species-card__open" aria-label={\`View description of ${plant.name}\`} onClick={onOpen}>View Description <span aria-hidden="true">→</span></button>`.
3. **`app/species/SpeciesBrowser.jsx`** (`"use client"`), props `{ plants, areas }`. State:
   `query`, `areaKey` (`"all"`, `"3d"` or a station id as string), `sort` (`"name-asc"`,
   `"name-desc"`, `"sci-asc"`), `openId` (plant id or `null`). Derive the visible list (filter by
   area, D10; search, D13; sort, D13), the groups (D13) and the results line (D14). Markup:
   `<section className="species-browse" aria-label="Species and plants">` >
   `<div className="species-search">` with `<label className="visually-hidden" htmlFor="species-q">Search plants</label>`
   + `<input id="species-q" type="search" placeholder="Search by common or scientific name">`;
   `<div className="species-browse__layout">` > `<nav className="species-areas" aria-label="Browse by area">`
   (`<h2 className="species-areas__title">Browse by area</h2>`, `<ul className="species-areas__list">`
   with `<li><button type="button" className="species-area" aria-pressed>` label + `<span className="species-area__count">` for All (`plants.length`), 3D Plant Models
   (icon from Appendix D + "3D Plant Models", count of plants with a model; the item is **not
   rendered when that count is 0**), a `<li className="species-areas__divider" aria-hidden="true">`,
   then one per `areas` entry) and `<div className="species-results">` > `.species-results__head`
   (`<p className="species-results__line" aria-live="polite">` + `<label className="species-sort">`
   with `<span className="visually-hidden">Sort by</span>` and a `<select>` of the three options,
   labels Appendix C) > one `<section className="species-group" aria-labelledby="group-<key>">`
   per group (`<h2 className="species-group__head" id="group-<key>"><span className="species-group__letter">{key}</span></h2>` — the rule is the heading's `::after` — and
   `<ul className="species-grid">` of `<li>` + `SpeciesCard`), or `<p className="species-empty">`.
   URL (D12): read `?area=` and `?plant=` once in a mount effect (`URLSearchParams(location.search)`);
   write with `history.replaceState(null, "", url)`. In T4 `onOpen` only sets `openId` and writes
   `?plant=`; the pop-up arrives in T5 (until then the button changes nothing visible).
4. **`lib/species.js`:** delete `toPublicSpecies` and `getPublicSpecies` (`:16`–`77`) and the
   `SPECIES_CATEGORIES` re-export only if no file imports it after step 1 (the admin pages import
   it from `lib/species` — `[id]/page.jsx:4`, `new/page.jsx:3` — so **keep** the re-export).
5. **CSS** (`app/pages.css`): replace the species block `:222`–`434` (from
   `/* --- Species cards (UPDATED HI-FRAME) --- */` up to, not including,
   `/* --- About page (UPDATED HI-FRAME) --- */`) with a block starting
   `/* --- Species page (RESULT 550:773) — docs/redesign/R2-species.md --- */` holding the rules of
   Appendix D *CSS spec (page)*; delete `:1888`–`1894` (the "Species page: uploaded photos" comment and `.info-card__media--photo`).
6. Delete `app/SpeciesExplorer.jsx` and `app/PageHeader.jsx` (`git rm`).
7. **Grunt — "R2 T4 cleanup greps":** `git grep -n -E "PageHeader|page-header|SpeciesExplorer|info-card|chip-row|\"chip\"|className=\"search\"|empty-state|media-ph|map-placeholder|btn--load-more|help-strip|getPublicSpecies" -- app lib`
   and return the output.
8. **(main)** From step 7's output: delete from `pages.css` each of these rules that the grep shows
   **only in CSS files** (no `.jsx`/`.js` user): `.chip-row`, `.chip`, `.chip[aria-pressed]`,
   `.search`, `.search input`, `.search input::placeholder`, `.empty-state`, `.media-ph`,
   `.map-placeholder` (`:142`–`220`), and every `.page-header*` rule. A rule with a JS user stays.
   Re-run the step 7 grep: only kept rules with a user may remain.
9. **Grunt — "R2 T4 check":** `r2.sh serve`; `r2.sh measure 1440 -` (expect every Appendix F row
   `PASS`); `r2.sh measure 1280 -`; `r2.sh measure 1200 -`; `r2.sh measure 1199 -`;
   `r2.sh measure 1080 docs/evidence/r2/t4/t4-after-species-1080.png`;
   `r2.sh measure 760 docs/evidence/r2/t4/t4-after-species-760.png`;
   `r2.sh measure 390 docs/evidence/r2/t4/t4-after-species-390.png` (each: `horizontal scroll: none`,
   `overflow past the viewport: none`); write `docs/evidence/r2/t4/t4-states.md` as
   `# R2 T4 — /species states (1440)` + the `r2.sh states` output in a `text` block, **T4 rows
   only** (`states.mjs` skips the pop-up rows while no `.plant-modal` appears: they print `SKIP`);
   `r2.sh regress node_modules/.cache/r2/after-t4` + four `magick compare` (expect `0`).
10. **(main)** Check the 1080/760/390 shots: sidebar pills scroll horizontally at ≤1080; 2 card
    columns at 1080, 1 at 390; no clipped text; the title image scales down.
11. Commit the code; then **(main)** write `docs/evidence/r2/t4/t4-figma.json` from Appendix I
    (`<T3>` = T3 code commit, `<T4>` = T4 code commit).
12. **Grunt — "R2 T4 evidence":** `r2.sh compare <T3> <T4> docs/evidence/r2/t4 t4 docs/evidence/r2/t4/t4-figma.json`;
    report its last 10 lines and `ls -l docs/evidence/r2/t4`.
13. **(main)** Open `t4-species-figma.jpg`: regions line up between New and Figma.

**Test plan:** step 9 (rows, widths, states, other pages), step 10 (shots), step 13. States
covered (Appendix G, T4 rows): counts (9 / 4 / 1,2,1,1,1); area filter + results line; search
"vine" → **3** (Jade Vine and Red Jade Vine by common name, Kabatete by its scientific name
"Woody vine"; status tags are not searched); search "zzz" → empty message; sort Z–A first card Waling-Waling Orchid; scientific sort
last group "#"; `?area=<Tree World id>` preselects it; keyboard: Tab reaches search, sidebar
buttons, sort, first card button with a visible focus ring.

**Done when:**
- [ ] 1440: every Appendix F row `PASS`; footer gap row `PASS`.
- [ ] 1280…390: no horizontal scroll, no overflow; step 10 checks pass.
- [ ] `t4-states.md`: every T4 row `PASS`; `regress` prints `0` four times.
- [ ] Step 8's re-grep shows no dead selector.

**Evidence:** `t4-species-figma.jpg` (Old | New | Figma), the 1080/760/390 shots, `t4-states.md`.

**Commit:** `feat(species): Species page to the RESULT design`

### T5 — PlantDetails pop-up

**Model:** Opus 5.5, high.

**Grunt:** "R2 T5 check" (serve, `states` full, `modal` shots at 1440/1080/390, side-by-side
images, `regress`). **Main:** the code, judging the shots, the commit.

**Files:** new `app/species/PlantDetails.jsx`, `app/species/PlantGallery.jsx`;
`app/species/SpeciesBrowser.jsx`, `app/pages.css`; evidence
`docs/evidence/r2/t5/t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg`,
`t5-modal-photos-1440.png`, `t5-modal-1080.png`, `t5-modal-390.png`, `t5-states.md`.

**Steps:**

1. **`PlantGallery.jsx`** (`"use client"`), props `{ photos, name, tall }`: D19. Root
   `div.plant-gallery` (`.plant-gallery--tall` when `tall`: 447 high, else 401). Empty →
   `.plant-gallery__empty` with "No photo yet". Buttons `button.plant-gallery__nav--prev`
   (`aria-label="Previous photo"`, "‹") / `--next` (`aria-label="Next photo"`, "›") and
   `p.plant-gallery__count` ("{i} / {n}"), all only when `photos.length > 1`. Index resets to 0
   when `photos` changes.
2. **`PlantDetails.jsx`** (`"use client"`), props `{ plant, area, index, total, onPrev, onNext,
   onClose }`. `const ModelViewer = dynamic(() => import("../map2/ModelViewer"), { ssr: false })`.
   State `tab` (`"model"` when `plant.model`, else `"photos"`), reset on `plant.id` change. Markup
   (classes in Appendix D *CSS spec (pop-up)*): backdrop `div.plant-modal-backdrop` (closes on
   pointer-down on itself) > `div.plant-modal` `role="dialog" aria-modal="true"
   aria-labelledby="plant-modal-title"` > `.plant-modal__tags` (pills: area, `plant.tag`,
   "3D model" with a model; the row is omitted when all three are absent) > `.plant-modal__body` >
   `.plant-modal__media` (with a model: `div.plant-modal__tabs` of two `button.plant-modal__tab`
   with `aria-pressed`, labels "3D model" / "Photos"; then the 3D tab
   `div.plant-modal__viewer` > `<ModelViewer model hotspots>`, or `<PlantGallery photos name />`;
   without a model: `<PlantGallery photos name tall />`) + `.plant-modal__details` > `<h2
   id="plant-modal-title" className="plant-modal__name" tabIndex={-1}>`, `p.plant-modal__sci`,
   `dl.plant-modal__facts` (each `div.plant-modal__fact` > `dt` + `dd`, D16),
   `div.plant-modal__scroll` (sections `section.plant-modal__section` > `h3` + `p` or
   `ul`, D16, D17), `p.plant-modal__found` (`<span className="plant-modal__found-label">Found
   at:</span> <span className="plant-modal__found-value">{area}</span>`, only with `area`) >
   `.plant-modal__actions` > `.plant-modal__steps` (`button` "‹ Previous" `disabled={index === 0}`,
   `span.plant-modal__count` "{index + 1} of {total}", `button` "Next ›"
   `disabled={index === total - 1}`) + `button.plant-modal__back` "Back to Gallery". Behaviour:
   D18 (focus, trap, Escape, scroll lock, focus return handled by the browser component through a
   ref to the card button it opened from).
3. **`SpeciesBrowser.jsx`:** render `<PlantDetails>` when `openId` is in the visible list (index =
   its position there; `area` per D10); `onPrev`/`onNext` move `openId` and rewrite `?plant=`;
   `onClose` clears `openId`, removes `?plant=`, focuses the card button of the plant that was
   open. If the visible list changes while open (not possible from inside the modal, which covers
   the page) nothing else is needed.
4. **CSS** (`app/pages.css`, end of the species block from T4): Appendix D *CSS spec (pop-up)*,
   including the `ModelViewer` overrides inside `.plant-modal__viewer`
   (`.map2-viewer__stage { min-height: 0; height: 401px; border-radius: 8px }`).
5. **Grunt — "R2 T5 check":** `r2.sh serve`; write `docs/evidence/r2/t5/t5-states.md` as
   `# R2 T5 — /species states incl. pop-up (1440)` + full `r2.sh states` output (every row `PASS`,
   none `SKIP`); `r2.sh modal node_modules/.cache/r2/modal-3d.png "Rafflesia manillana"`;
   `r2.sh modal docs/evidence/r2/t5/t5-modal-photos-1440.png "Jade Vine"` (Jade Vine has no model:
   the photos-only variant with the 3 fixture photos);
   `r2.sh modal node_modules/.cache/r2/modal-plain.png "Narra"` (no model, no photo, no new fields);
   then crop each pop-up box (`modal.mjs` prints its box `x,y,w,h`) and append the Figma render:
   `magick <shot> -crop <w>x<h>+<x>+<y> +repage node_modules/.cache/figma-r2/modal-3d.png -background '#111' -gravity north +append docs/evidence/r2/t5/t5-modal-3d-compare.jpg`
   (for Rafflesia) and the same with `modal-plain.png` for Jade Vine →
   `t5-modal-plain-compare.jpg`; `r2.sh modal docs/evidence/r2/t5/t5-modal-1080.png "Rafflesia manillana"`
   at 1080 and `t5-modal-390.png` at 390 (the `modal` command takes the width as env
   `W=1080`); `r2.sh regress node_modules/.cache/r2/after-t5` + four `magick compare` (`0`).
6. **(main)** Check the compares: tags, tabs, media size, name, facts, sections, Found at and the
   footer bar line up with Figma; the 1080/390 shots stack per D22 with nothing clipped.

**Test plan:** `states` pop-up rows (Appendix G): opens on card click with focus on the name;
`?plant=` set; Escape closes and returns focus to the card button; Next/Previous and "n of N"; ends
disabled; 3D tab shows `.map2-viewer`, Photos tab shows the gallery; a no-model plant has no tabs
and no "3D model" pill; empty sections hidden for Narra; References line with a URL is a link; Tab
stays inside; backdrop click closes; `/species?plant=<Jade Vine id>` opens on load; no `three`
chunk requested before the 3D tab opens (network check).

**Done when:**
- [ ] `t5-states.md`: every row `PASS`.
- [ ] Compares checked (step 6); `regress` prints `0` four times; build passes.

**Evidence:** `t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg` (New | Figma: the pop-up is
new, there is no old state), `t5-modal-photos-1440.png`, `t5-modal-1080.png`, `t5-modal-390.png`,
`t5-states.md`.

**Commit:** `feat(species): plant details pop-up with 3D model and photo gallery`

### T6 — Docs, audit, evidence, PR

**Model:** Opus 5.5, high (audit and fixes); grunt runs evidence, build and upload.

**Grunt:** "R2 T6 evidence" (`compare` from `b374b2e`, `measure` widths), "R2 T6 publish" (push,
release, PR edit, ready, view). **Main:** the audit and fixes, doc edits, `t6-figma.json`, PR body,
commits, `stop`/`db-down`, the vault.

**Files:** `docs/REDESIGN_PLAN.md`, `AGENTS.md`, `README.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, this file; evidence `docs/evidence/r2/t6/t6-figma.json`,
`t6-species-figma.jpg`; code files only for audit fixes.

**Steps:**

1. **(main) Audit.** Run the `figma-fidelity` agent:
   > Audit `/species` (code: `app/species/*.jsx`, the block starting
   > `/* --- Species page (RESULT 550:773)` in `app/pages.css`) against the RESULT Species frame
   > `550:773` and the plant pop-up component set `648:6114` (variants `648:6113`, `648:6112`) in
   > file `rMr6PAgg6ZPWsDdQwbPGgk`. Nav and footer are R0: check only the footer's position. The
   > milestone plan `docs/redesign/R2-species.md` is the spec: its node map, *Intended deviations*
   > 1–9 and Decisions D2–D26 are accepted, not mismatches. Report MATCH / MISMATCH / PARTIAL /
   > ACCEPTED in one table per section (header, search, sidebar, results head, groups and cards,
   > pop-up 3D variant, pop-up photos variant, footer position), one row per item, with file:line.
2. **(main)** Each `MISMATCH`/`PARTIAL`: fix (then grunt `r2.sh serve`, `measure 1440 -`,
   `states`: all `PASS`) and commit `fix(species): <what> (R2 audit)`; or, when a fix would
   contradict a decision here, add intended deviation 10, 11, … with its reason. Record the counts
   and outcomes in this task's Status line.
3. **(main)** Doc edits (below), then commit `docs(r2): Species docs, agents and accepted deviations [skip deploy]`.
   - **F.1/F.2** `.claude/agents/figma-fidelity.md` and `.opencode/agents/figma-fidelity.md`: in
     the sentence ending "…which stays the interim Figma picture until R1." (added by R3 T4.1/T4.2)
     append " The Species page and its plant pop-up (`648:6114`) follow RESULT since R2."
   - **A.1** the *Uploads* bullet starting at `AGENTS.md:65`: "(one photo per plant)" → "(a gallery of up to 12
     photos per plant in `species_photos`, migration `0009`; the first is the cover)"; "The public
     `/species` page reads from `lib/species.js` (published only, display order)" → "The public
     `/species` page reads `getSpeciesPage()` in `lib/species.js` (every published plant; areas
     are published `map2_stations`; the plant pop-up is `app/species/PlantDetails.jsx`)".
   - **A.2** `AGENTS.md` *Map2* section, after the *Station popup* bullet (`:92`–`95`): add
     "- **Species pop-up:** `/species` opens `app/species/PlantDetails.jsx` (RESULT `648:6114`),
     which lazy-loads `ModelViewer` for plants with a model. `/map2` keeps `SpeciesProfile.jsx`."
   - **R.1/R.2** `README.md:79` "photo, 3D model" → "photo gallery, profile fields, 3D model";
     `README.md:93` "(one photo per plant)" → "(up to 12 photos per plant)".
   - **P.1–P.8** `docs/REDESIGN_PLAN.md` (line numbers at `b374b2e`; the approval commit adds lines
     after `:214`, so lines below are higher):
     - P.1 `:36` *Plant detail* row → `| Plant detail | "View Description" opens the **PlantDetails pop-up** (Figma `648:6114`: 3D model / Photos tabs, facts, sections, previous/next) with a **photo gallery** per plant (R2 D5, D9). No new page. |`
     - P.2 `:49` *Production deploys*: "(R1 `0009`, R5's `0008` `inquiries` drop; R5 D13)" →
       "(R2 `0009`, R1 `0010`, R5's `0008` `inquiries` drop; R5 D13, R2 D6)".
     - P.3 `:105` → `**Data (migration `0010`; R5 took `0008`, R2 `0009`)**`.
     - P.4 `:111` "Species \"area\" = first linked place" line → append "; every published plant
       is listed, linked or not (R2 D2, D10)".
     - P.5 `:195` "Migration `0009`" → "Migration `0010`".
     - P.6 tick the R2 boxes (the five original and the four added at approval).
     - P.7 the R2 Progress row → `In PR #<n>` with the link.
     - P.8 *Accepted deviations*: before the line starting `R4 D15 replaces R0 D7`, add
       `**R2** ([R2-species.md](redesign/R2-species.md), *Figma node map* → *Intended deviations*):`,
       a blank line, deviations 1–9 (plus any from step 2), a blank line. In *Open items* add
       "Plant profile content (family, origin, uses, trivia, references, photos) per plant, in
       the admin."
4. **(main)** Write `docs/evidence/r2/t6/t6-figma.json` from Appendix I with `"task": "t6"`, the
   Figma path `../t4/figma-src/r2-figma-species.jpg` (paths resolve against the config's folder:
   R3 Handoff note) and `<LAST>` = the last code commit.
5. **Grunt — "R2 T6 evidence":** `r2.sh compare b374b2e <LAST> docs/evidence/r2/t6 t6 docs/evidence/r2/t6/t6-figma.json`
   (last 10 lines); `r2.sh serve`; `r2.sh measure 1440 -`; `r2.sh states`; `ls -l docs/evidence/r2/*/`.
6. **(main)** Commit `docs/REDESIGN_PLAN.md`, this file, `docs/evidence/r2/t6/`:
   `docs(redesign): R2 docs, accepted deviations and evidence [skip deploy]`.
7. **Grunt — "R2 T6 publish"** (main writes `node_modules/.cache/r2/pr-body.md` first; image URLs
   `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file>`):
   `git push -u origin feat/species-redesign`;
   `gh release create pr-<n>-evidence docs/evidence/r2/*/*.png docs/evidence/r2/*/*.jpg --prerelease --target feat/species-redesign --title "PR #<n> evidence (R2)" --notes "Screenshots for PR #<n>."`;
   `gh pr edit <n> --title "feat(r2): Species page and plant pop-up to the RESULT design" --body-file node_modules/.cache/r2/pr-body.md`;
   `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName,title`.
   PR body (shape of PR #26): `## What and why` (deliverables; D2, D4, D5, D6, D9 one line each),
   `## Test steps` (the milestone test plan as numbered steps on `npm run build && npm start` with
   a migrated database, including the admin gallery flow), `## Test evidence`
   (**Automated / command output**: build tail, final `measure 1440`, `states`, migration output,
   regress results, audit summary; `### Old | New | Figma`: `t6-species-figma.jpg` inline,
   `t4-species-figma.jpg` in `<details>`; the two pop-up compares; the 1080/760/390 and pop-up
   shots; the admin compare), `## Production` (migration `0009` adds columns and a table and copies
   photo rows; old code unaffected; nothing reaches production before Ship). **No AI attribution
   line.** Do not merge.
8. **(main)** Fill in Progress rows and Status lines with the PR link; commit
   `docs(redesign): R2 PR open [skip deploy]`; grunt `git push`.
9. **(main)** `r2.sh stop`, `r2.sh db-down`; vault Handoff (PR link; next: R1 3D map,
   `/plan-milestone R1`; R1's migration is `0010`; the owner may drop `/map2` entirely after R1).

**Test plan:** audit resolved; final `measure 1440` all `PASS`, `states` all `PASS`; the PR page
shows every image inline.

**Done when:**
- [ ] Every audit finding fixed or recorded.
- [ ] `docs/REDESIGN_PLAN.md` diff: P.1–P.8; `AGENTS.md` A.1–A.2; `README.md` R.1–R.2; agents F.1–F.2.
- [ ] `gh pr view`: `isDraft: false`, base `feat/redesign`; images render inline.

**Evidence:** `t6-species-figma.jpg` (Old | New | Figma, `b374b2e` → last code commit).

**Commits:** `fix(species): <what> (R2 audit)` (only for fixes);
`docs(r2): Species docs, agents and accepted deviations [skip deploy]`;
`docs(redesign): R2 docs, accepted deviations and evidence [skip deploy]`;
`docs(redesign): R2 PR open [skip deploy]`.

## Test plan (milestone)

1. Every task's test plan, in order, on the production build (`r2.sh serve`) against `r2-pg`
   with the fixture.
2. `/species` at 1440: every Appendix F row `PASS`, footer 154 below the browse section.
3. `/species` at 1280, 1200, 1199, 1080, 760, 390: no horizontal scroll or overflow; layout per D22.
4. Behaviour (`states`, Appendix G): counts, area filter, search, empty state, three sorts and
   their groups, results line, URL `?area=`/`?plant=`, pop-up open/close/focus/trap, prev/next and
   ends, tabs, gallery, hidden empty fields, reference links, lazy Three.js.
5. Admin (T3 flow): new fields saved and validated; gallery upload (multiple), reorder, remove
   (file deleted), 12-photo limit, cover on the admin list; plant delete removes its photo files.
6. Migration: `0009` applies once; existing photos appear as the first gallery photo.
7. Accessibility: `h1` "Every plant has a name and story!"; `h2` "Browse by area" and one per
   letter group; `h3` per card; every control reachable by Tab with a visible focus ring; the
   pop-up is a labelled modal dialog; images have alts.
8. Regression: `/`, `/about`, `/faq`, `/map2` at 1440 pixel-identical to the baseline after each
   task; `/map2`'s own profile still opens (manual: `/map2?species=<Rafflesia id>`).
9. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding fixed
   or recorded, the Old | New | Figma image and the pop-up compares plus the 1080/760/390 shots
   inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| ITC Flora unlicensed for web use | REDESIGN_PLAN Risks (accepted) | The title SVG has outlined glyphs; the Ship item's re-export list gains it (P.8 deviation 1) | T1, T6 |
| Migration on production | REDESIGN_PLAN *Production deploys* | Additive only; old code ignores new columns and keeps `photo_path`; `pg_dump` rule unchanged | T2, PR *Production* |
| Migration number clash with R1 | New (D6) | R2 takes `0009`; P.2/P.3/P.5 renumber R1 to `0010` in the plan | T6 |
| Old code reading a migrated DB loses photos | New (D9) | Columns kept and copied, not moved | T2 |
| Orphaned upload files (removed photos, deleted plants) | New (gallery) | Update deletes paths no longer listed; delete removes all; flow test checks the files | T3 step 8 |
| Abandoned form leaves uploaded files | Pre-existing (single photo had it too) | Accepted; recorded under *Open questions* | — |
| Three.js inflates `/species` | New (D20) | `next/dynamic` + render only on the 3D tab; `states` checks no `three` chunk before | T5 |
| `ModelViewer` sized for the `/map2` dialog (min-height 560) | Fact | Scoped overrides under `.plant-modal__viewer` | T5 step 4 |
| Title export placed from its node box lands off | Vault trap (TEXT_PATH) | Located on the render (x 81, y 213); `h1` padded to Figma's 104 layout box; measure rows | T4 |
| Modal focus/scroll bugs | New | D18 spec; `states` checks focus, trap, Escape, return | T5 |
| Removing shared CSS breaks another page | New (D24) | Grep-decided deletes; `regress` zero-pixel checks of four pages | T4 steps 7–9 |
| Area naming from sample data (National Corner, Toyota Palm Forest…) | REDESIGN_PLAN Open items | Areas come from the database; R1 reseeds 30 places; MBG edits in the admin | — |
| Lazy images blank in full-page shots | Vault trap | `measure.mjs` forces eager loading | T4 |
| A stray dev server or another DB answers | Vault trap | `r2.sh` only; :3001 and :5433 | Test environment |
| `pkill -f` kills the calling shell | Vault trap | `r2.sh stop` by process group | rule 6 |
| Smooth scroll breaks pointer tests | Vault trap | `states.mjs` scrolls with `behavior: "instant"` | T4, T5 |
| 3D map performance / re-placing places | REDESIGN_PLAN Risks | Not touched by R2 (R1) | — |

## Traceability

| R2 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| Full-width search | T4 | `t4-species-figma.jpg` region 2; measure row `.species-search input` PASS; `states` search rows; audit search table |
| "Browse by area" sidebar (All, 3D Plant Models, places with published plants + counts); places = existing `map2_stations` until R1 | T2 (data), T4 | Region 3; rows sidebar/items PASS; `states` counts 9/4/1,2,1,1,1 and filter rows; audit sidebar table |
| Results line + sort dropdown | T4 | Region 4; rows results line/sort PASS; `states` sort/group/results-line rows |
| New cards (photo, status pill, name, scientific name, area, "View Description →") | T4 | Region 5; rows card PASS; audit cards table; 1080/760/390 shots |
| "View Description" opens the plant profile pop-up | T5 | `t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg`; `states` pop-up rows; audit pop-up tables |
| *(added at approval)* Migration `0009_species_profile`: family, origin, uses, trivia, references; `species_photos` gallery (R2 D6, D9) | T2 | `t2-data-compare.md`; build pass |
| *(added at approval)* Admin: profile fields and photo gallery editor (up to 12, cover first) (R2 D6, D9) | T3 | `t3-admin-plant-compare.jpg`, `t3-admin-flow.md` |
| *(added at approval)* PlantDetails pop-up: tabs, gallery, facts, sections, previous/next (Figma `648:6114`, R2 D5, D16–D20) | T5 | `t5-states.md`, pop-up compares and shots |
| *(added at approval)* `SpeciesExplorer`, `PageHeader` and the old species CSS removed (R2 D24) | T4 | step 8 re-grep; `regress` 0 px |

## Open questions

- **For the owner:** none blocking beyond plan approval; answers are in D2–D9 (2026-12-06).
  Worth a second look: **D9** (gallery details: 12 photos, first = cover, old columns kept),
  **D10** (a place filter shows that place as the card's area) and **D12** (`?area=`/`?plant=` in
  the URL via `replaceState`).
- **Dropping `/map2` (owner, 2026-12-06):** decided **after R1 is done** (D8). Deleting
  `app/map2/*` must keep `ModelViewer`, which the pop-up uses.
- **Leftover upload files (owner, 2026-12-06: deferred, noted):** deleting a plant does not delete
  its model/poster uploads (`actions.js:385`–`386`); uploads of a form that is never saved stay on
  disk. Not fixed in R2; recorded in `docs/REDESIGN_PLAN.md` *Open items* at approval (AP.3).
- **For MBG (not blocking):** per-plant content for the new fields and photos.

## After approval (planning session, not the build)

On `feat/species-redesign`, one commit `docs(redesign): R2 Species plan [skip deploy]` with this
file (Status → "approved by the owner (<date>)") and these `docs/REDESIGN_PLAN.md` edits:

**AP.1** (line 172 at `b374b2e`). Find:

````text
| R2 | Species & Plants | `feat/species-redesign` | | Not started | |
````

Replace with:

````text
| R2 | Species & Plants | `feat/species-redesign` | [R2-species.md](redesign/R2-species.md) | In progress | |
````

**AP.2** (line 214 at `b374b2e`). Find:

````text
- [ ] "View Description" opens the plant profile pop-up
````

Replace with:

````text
- [ ] "View Description" opens the plant profile pop-up
- [ ] Migration `0009_species_profile`: family, origin, uses, trivia, references; `species_photos` gallery (R2 D6, D9)
- [ ] Admin: profile fields and photo gallery editor (up to 12, cover first) (R2 D6, D9)
- [ ] PlantDetails pop-up: tabs, gallery, facts, sections, previous/next (Figma `648:6114`, R2 D5, D16–D20)
- [ ] `SpeciesExplorer`, `PageHeader` and the old species CSS removed (R2 D24)
````

**AP.3** (*Open items*, after the line starting `- Real plant and house models`). Add:

````text
- **Deferred (owner, 2026-12-06):** leftover upload files: deleting a plant keeps its 3D model and poster uploads, and photos uploaded on a never-saved form stay on disk (R2 *Open questions*). Decide whether to drop `/map2` completely after R1 (R2 D8).
````

Then push, open a **draft** PR into `feat/redesign` (body linking this plan, no AI attribution),
and update the vault Handoff ("Next: R2 T1", PR link).

## Appendix A — migration `0009_species_profile` (verbatim, T2 step 1)

```js
  {
    id: "0009_species_profile",
    statements: [
      // R2 (docs/redesign/R2-species.md): the plant pop-up (Figma 648:6114) shows family,
      // origin, uses, trivia and references; uses and plant_references hold one item per line.
      `alter table species add column if not exists family text`,
      `alter table species add column if not exists origin text`,
      `alter table species add column if not exists uses text`,
      `alter table species add column if not exists trivia text`,
      `alter table species add column if not exists plant_references text`,
      // Photo gallery (R2 D9): ordered photos per plant; the first is the cover.
      `create table if not exists species_photos (
        id serial primary key,
        species_id integer not null references species(id) on delete cascade,
        path text not null,
        alt text,
        position integer not null default 0,
        created_at timestamptz not null default now()
      )`,
      `create index if not exists species_photos_species_idx
        on species_photos (species_id, position, id)`,
      // Existing single photos become each plant's first gallery photo. photo_path and
      // photo_alt stay (unused by the app) so older code still works on this database.
      `insert into species_photos (species_id, path, alt, position)
        select sp.id, sp.photo_path, sp.photo_alt, 0
        from species sp
        where sp.photo_path is not null
          and not exists (select 1 from species_photos p where p.species_id = sp.id)`,
    ],
  },
```

## Appendix B — `node_modules/.cache/r2/fixture.sql` (verbatim, test database only)

```sql
-- R2 test content (docs/redesign/R2-species.md, Appendix B). r2-pg only; never production.
begin;
update species set
  family = 'Fabaceae',
  origin = 'Philippines (endemic)',
  uses = E'Ornamental vine for pergolas\nPollinated by bats\nSymbol of Philippine flora',
  trivia = 'Its turquoise colour comes from a rare pigment mix in the petals.',
  plant_references = E'https://en.wikipedia.org/wiki/Strongylodon_macrobotrys\nMBG field notes, 2024'
where common_name = 'Jade Vine';
update species set
  family = 'Rafflesiaceae',
  origin = 'Luzon, Philippines',
  uses = E'Flagship species for forest conservation',
  trivia = 'It has no leaves, stems or roots of its own.',
  plant_references = E'https://en.wikipedia.org/wiki/Rafflesia_manillana'
where common_name = 'Rafflesia manillana';
delete from species_photos where species_id in
  (select id from species where common_name in ('Jade Vine', 'Rafflesia manillana'));
insert into species_photos (species_id, path, alt, position)
  select id, v.path, v.alt, v.pos from species,
  (values ('/images/jade-vine.jpg', 'Jade vine flowers', 0),
          ('/images/home/gate-band.jpg', 'Visitors at the garden gate', 1),
          ('/images/forest-full.webp', 'Forest canopy', 2)) as v(path, alt, pos)
  where common_name = 'Jade Vine';
insert into species_photos (species_id, path, alt, position)
  select id, '/images/forest-full.webp', 'Forest floor', 0 from species
  where common_name = 'Rafflesia manillana';
insert into map2_station_species (station_id, species_id, position, is_featured)
  select st.id, sp.id, 1, false from map2_stations st, species sp
  where st.title = 'Tree World' and sp.common_name = 'Jade Vine'
  on conflict do nothing;
commit;
select common_name, count(p.*) as photos from species sp
  left join species_photos p on p.species_id = sp.id
  where common_name in ('Jade Vine', 'Rafflesia manillana') group by 1 order by 1;
```

Expected last output: `Jade Vine | 3`, `Rafflesia manillana | 1`.

## Appendix C — copy (exact)

| Where | Text |
|-------|------|
| Title `alt` | Every plant has a name and story! |
| Lede | Browse any plant of Makiling Botanic Garden. Tap cards to read the plant's profile. |
| Meta description | Browse the plants of Makiling Botanic Garden by area, open each plant's profile, and explore modeled plants in 3D. |
| Search placeholder / label | Search by common or scientific name / Search plants |
| Sidebar | Browse by area · All · 3D Plant Models |
| Sort label (hidden) / options | Sort by / Name (A to Z) · Name (Z to A) · Scientific name (A to Z) |
| Results line | D14 |
| Empty results | No plants match your search. Try another name or area. |
| Card | No photo yet · View Description → (aria-label "View description of {name}") |
| Pop-up | 3D model · Photos · FAMILY · ORIGIN · STATUS · About the plant · Uses and importance · Did you know? · References · Found at: · ‹ Previous · {n} of {N} · Next › · Back to Gallery · No photo yet · Previous photo · Next photo |
| Admin hint (list), `plants/page.jsx:56`–`59` | Every published plant appears on the public Species page. Link a plant to a station to list it under that area. |
| Admin hint (form), `SpeciesForm.jsx:185` | Search and tick the stations where this plant grows. The plant is listed under these areas on the Species page and appears on the map. |

## Appendix D — contracts and CSS spec

**Data contract** (`getSpeciesPage()`):

```text
plants: [{
  id, name, scientific, tag,            // common_name, scientific_name || "", status_tag || ""
  description, family, origin,          // || ""
  conservationStatus,                   // conservation_status || ""
  uses: string[], references: string[], // splitLines(uses), splitLines(plant_references)
  trivia,                               // || ""
  photos: [{ src, alt }],               // species_photos by position
  areas: [{ id, title }],               // published places, is_featured desc, position asc
  model: { src, poster, scale, rotationY, cameraDistance } | null,
  hotspots: [{ id, label, description, x, y, z }],
}]
areas: [{ id, title, count }]           // places with ≥1 published plant, station order
source: "database" | "defaults"
```

**Icons (inline SVG):** sidebar cube, 16×16, `viewBox="0 0 16 16" fill="none" aria-hidden="true"`,
two paths with `stroke="#E9E991" stroke-width="1.2" stroke-linejoin="round"`:
`M8 1.334L2 4.667V11.334L8 14.667L14 11.334V4.667L8 1.334Z` and
`M2 4.666L8 8M8 8L14 4.666M8 8V14.666`.

**CSS spec (page)** — all inside `.species-page`; values at ≥1200 unless a breakpoint is named.

| Selector | Rules |
|----------|-------|
| `.species-page` | `background: linear-gradient(180deg, rgba(31,58,36,.09) 0%, rgba(233,233,145,.2) 100%), #212e14` |
| `.species-head` | `position: relative; z-index: 1; height: 240px; padding: 83px 80px 0` |
| `.species-head__title` | `margin: 0; height: 104px; line-height: 0` |
| `.species-head__title-img` | `display: block; width: 1098px; max-width: 100%; height: auto; margin: 12px 0 0 1px` |
| `.species-head__lede` | `margin: 16px 0 0; max-width: 1018px; color: #fff; font-size: 18px; line-height: 22px` |
| `.species-browse` | `position: relative; z-index: 1; padding: 21px 0 56px; margin-bottom: 154px` |
| `.species-search` | `padding: 28px 56px 12px` |
| `.species-search input` | `width: 100%; height: 48px; padding: 0 20px; border: 1.5px solid #21211c; border-radius: 24px; background: #e9e991; color: #2d3b21; font: inherit; font-size: 14px`; `::placeholder { color: #2d3b21; opacity: 1 }`; `:focus-visible { outline: 2px solid #f2eedd; outline-offset: 2px }` |
| `.species-browse__layout` | `display: flex; align-items: flex-start; gap: 32px; padding: 12px 56px 0` |
| `.species-areas` | `flex: 0 0 280px; padding: 16px 12px; border: 1px solid #b9beb3; border-radius: 10px; background: linear-gradient(0deg, #435e27 0%, #1a250f 100%)` |
| `.species-areas__title` | `margin: 0 0 9px; color: #e9e991; font-size: 16px; font-weight: 600; line-height: 19px` |
| `.species-areas__list` | `display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none` |
| `.species-area` | `display: flex; align-items: center; gap: 8px; width: 100%; padding: 10px 12px; border: 0; border-radius: 6px; background: none; color: #e9e991; font: inherit; font-size: 14px; line-height: 17px; text-align: left; cursor: pointer`; `:hover { background: rgba(45,59,33,.6) }`; `:focus-visible { outline: 2px solid #e9e991; outline-offset: -2px }`; `[aria-pressed="true"] { background: #2d3b21; color: #fff; font-weight: 600 }` |
| `.species-area__label` | `flex: 1` |
| `.species-area__count` | `color: #fff; font-size: 12px; font-weight: 400`; inside `[aria-pressed="true"]`: `color: #d3d7cf` |
| `.species-areas__divider` | `height: 1px; background: #d3d7cf` |
| `.species-results` | `flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 24px` |
| `.species-results__head` | `display: flex; align-items: center; gap: 12px; justify-content: space-between` |
| `.species-results__line` | `margin: 0; color: #e1e4de; font-size: 14px; line-height: 17px` |
| `.species-sort` | `position: relative`; `::after { content: "▾"; position: absolute; right: 14px; top: 50%; transform: translateY(-50%); color: #e9e991; font-size: 10px; pointer-events: none }` |
| `.species-sort select` | `appearance: none; padding: 8px 30px 8px 14px; border: 1px solid #e9e991; border-radius: 6px; background: transparent; color: #e9e991; font: inherit; font-size: 13px; font-weight: 600; line-height: 16px; cursor: pointer`; `option { color: #21211c }`; `:focus-visible { outline: 2px solid #f2eedd; outline-offset: 2px }` |
| `.species-group` | `display: flex; flex-direction: column; gap: 14px` |
| `.species-group__head` | `display: flex; align-items: center; gap: 12px; margin: 0; color: #e9e991; font-size: 24px; font-weight: 700; line-height: 29px`; `::after { content: ""; flex: 1; height: 1px; background: #b9beb3 }` |
| `.species-grid` | `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 10px; row-gap: 73px; margin: 0; padding: 10px; list-style: none` |
| `.species-card` | `position: relative; display: flex; flex-direction: column; gap: 17px; min-height: 426px; padding: 14px; border: 1px solid #b9beb3; border-radius: 10px; background: linear-gradient(rgba(0,0,0,.37), rgba(0,0,0,.37)), linear-gradient(0deg, #435e27 0%, #1a250f 30%)`; `:hover { border-color: #e9e991 }`; `:has(.species-card__open:focus-visible) { outline: 2px solid #e9e991; outline-offset: 2px }` |
| `.species-card__photo` | `display: block; width: 100%; height: 220px; border-radius: 6px; object-fit: cover` |
| `.species-card__photo--empty` | `display: grid; place-items: center; background: #e1e4de; border: 1.5px dashed #8a9186; color: #4a5048; font-size: 13px` |
| `.species-card__status` | `align-self: flex-start; padding: 3px 10px; border: 1px solid #8a9186; border-radius: 12px; background: #e1e4de; color: #4a5048; font-size: 11px; font-weight: 600; line-height: 13px` |
| `.species-card__text` | `display: flex; flex-direction: column; gap: 16px` |
| `.species-card__name` | `margin: 0; color: #e9e991; font-family: var(--font-flora); font-size: 24px; font-weight: 700; line-height: 29px` |
| `.species-card__meta` | `display: flex; flex-direction: column; gap: 10px` |
| `.species-card__sci` | `margin: 0; color: #c9cdb5; font-size: 13px; line-height: 16px` |
| `.species-card__area` | `margin: 0; color: #c9cdb5; font-size: 12px; line-height: 15px` |
| `.species-card__actions` | `display: flex; justify-content: flex-end` |
| `.species-card__open` | `padding: 0; border: 0; background: none; color: #bbbb78; font: inherit; font-size: 13px; font-weight: 600; line-height: 16px; cursor: pointer`; `::after { content: ""; position: absolute; inset: 0; border-radius: 10px }`; `:hover { text-decoration: underline; text-underline-offset: 3px }`; `:focus-visible { outline: none }` |
| `.species-empty` | `margin: 0; padding: 40px 0; color: #e1e4de; font-size: 16px; text-align: center` |
| `@media (max-width: 1199px)` | `.species-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 32px }` |
| `@media (max-width: 1080px)` | `.species-head { height: auto; padding: 72px 40px 24px }`; `.species-search { padding: 16px 40px 12px }`; `.species-browse__layout { flex-direction: column; align-items: stretch; padding: 12px 40px 0 }`; `.species-areas { flex: none }`; `.species-areas__list { flex-direction: row; gap: 8px; overflow-x: auto; padding-bottom: 4px }`; `.species-area { white-space: nowrap; width: auto; border: 1px solid rgba(233,233,145,.4) }`; `.species-areas__divider { width: 1px; height: auto; align-self: stretch }`; `.species-browse { margin-bottom: 80px }` |
| `@media (max-width: 760px)` | `.species-head { padding: 48px 20px 20px }`; `.species-search, .species-browse__layout { padding-inline: 20px }`; `.species-grid { grid-template-columns: 1fr; padding: 0 }`; `.species-results__head { flex-direction: column; align-items: flex-start }` |

**CSS spec (pop-up)**

| Selector | Rules |
|----------|-------|
| `.plant-modal-backdrop` | `position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 16px; background: rgba(13,20,9,.78); backdrop-filter: blur(4px)` |
| `.plant-modal` | `position: relative; display: flex; flex-direction: column; gap: 30px; width: min(1001px, 100%); height: 774px; max-height: calc(100vh - 32px); padding: 50px; overflow: auto; border: 1.5px solid #2b2f2a; border-radius: 20px; background: linear-gradient(rgba(0,0,0,.15), rgba(0,0,0,.15)), linear-gradient(0deg, #435e27 0%, #1a250f 40%); color: #c9cdb5` |
| `.plant-modal__tags` | `display: flex; flex-wrap: wrap; gap: 8px; padding: 20px 28px 12px` |
| `.plant-modal__pill` | `padding: 4px 12px; border: 1px solid; border-radius: 14px; font-size: 12px; font-weight: 600; line-height: 15px`; `--area { background: #fff; border-color: #2b2f2a; color: #2b2f2a }`; `--status { background: #f7f7a8; border-color: #8a9186; color: #4a5048 }`; `--model { background: #eee5ff; border-color: #f091ab; color: #410918 }` |
| `.plant-modal__body` | `display: flex; gap: 32px; padding: 8px 28px 24px` |
| `.plant-modal__media` | `flex: 0 0 380px; display: flex; flex-direction: column; gap: 12px` |
| `.plant-modal__tabs` | `display: flex; gap: 8px` |
| `.plant-modal__tab` | `padding: 8px 14px; border: 1px solid #2b2f2a; border-radius: 20px; background: #fff; color: #2b2f2a; font: inherit; font-size: 13px; font-weight: 600; line-height: 16px; cursor: pointer`; `[aria-pressed="true"] { background: #2b2f2a; color: #fff }`; `:focus-visible { outline: 2px solid #e9e991; outline-offset: 2px }` |
| `.plant-modal__viewer` | `height: 401px; border-radius: 8px; overflow: hidden`; `.plant-modal__viewer .map2-viewer__stage { min-height: 0; height: 401px; border-radius: 8px }` (two classes beat the one-class `.map2-viewer__stage` rules of `globals.css` at every breakpoint) |
| `.plant-gallery` | `position: relative; height: 401px; border-radius: 8px; overflow: hidden; background: #e1e4de`; `--tall { height: 447px }` |
| `.plant-gallery img` | `display: block; width: 100%; height: 100%; object-fit: cover` |
| `.plant-gallery__empty` | `display: grid; place-items: center; height: 100%; border: 1.5px dashed #8a9186; border-radius: 8px; color: #4a5048; font-size: 13px` |
| `.plant-gallery__nav` | `position: absolute; top: 50%; transform: translateY(-50%); width: 36px; height: 36px; border: 0; border-radius: 50%; background: rgba(32,46,19,.8); color: #f2eedd; font-size: 20px; line-height: 1; cursor: pointer`; `--prev { left: 10px }`; `--next { right: 10px }`; `:focus-visible { outline: 2px solid #e9e991 }` |
| `.plant-gallery__count` | `position: absolute; right: 10px; bottom: 10px; margin: 0; padding: 2px 8px; border-radius: 10px; background: rgba(32,46,19,.8); color: #f2eedd; font-size: 12px` |
| `.plant-modal__details` | `flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 14px` |
| `.plant-modal__name` | `margin: 0; color: #e9e991; font-family: var(--font-flora); font-size: 32px; font-weight: 700; line-height: 39px`; `:focus { outline: none }` |
| `.plant-modal__sci` | `margin: 0; font-size: 15px; line-height: 18px` |
| `.plant-modal__facts` | `display: flex; gap: 8px; margin: 0` |
| `.plant-modal__fact` | `flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border: 1px solid #d3d7cf; border-radius: 6px; background: #f4f5f2`; `dt { color: #5a6058; font-size: 10px; font-weight: 700; line-height: 12px }`; `dd { margin: 0; color: #202e13; font-size: 13px; font-weight: 600; line-height: 16px }` |
| `.plant-modal__scroll` | `height: 250px; padding-right: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; scrollbar-width: thin; scrollbar-color: #b9beb3 transparent` |
| `.plant-modal__section` | `display: flex; flex-direction: column; gap: 6px`; `h3 { margin: 0; color: #e9e991; font-size: 16px; font-weight: 600; line-height: 19px }`; `p, li { margin: 0; font-size: 13px; line-height: 16px }`; `ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px }`; `a { color: #e9e991; text-decoration: underline; overflow-wrap: anywhere }` |
| `.plant-modal__found` | `display: flex; gap: 8px; align-items: center; margin: 0; padding: 10px 12px; border: 1px solid #b9beb3; border-radius: 6px` |
| `.plant-modal__found-label` | `color: #8a9186; font-size: 12px` |
| `.plant-modal__found-value` | `color: #e9e991; font-size: 13px; font-weight: 600` |
| `.plant-modal__actions` | `display: flex; align-items: center; gap: 12px; margin-top: auto; padding: 16px 28px; border-top: 1px solid #d3d7cf` |
| `.plant-modal__steps` | `flex: 1; display: flex; align-items: center; gap: 12px` |
| `.plant-modal__btn` (Previous, Next, Back) | `padding: 14px 20px; border: 1.5px solid #2b2f2a; border-radius: 6px; background: #fff; color: #2b2f2a; font: inherit; font-size: 14px; font-weight: 600; line-height: 17px; cursor: pointer`; `:disabled { opacity: .45; cursor: default }`; `:hover:not(:disabled) { background: #f2eedd }`; `:focus-visible { outline: 2px solid #e9e991; outline-offset: 2px }` |
| `.plant-modal__back` | `background: #f091ab`; `:hover { background: #f4a9bd }` |
| `.plant-modal__count` | `font-size: 13px` |
| `@media (max-width: 1080px)` | `.plant-modal { height: auto; padding: 24px; gap: 16px }`; `.plant-modal__tags { padding: 0 }`; `.plant-modal__body { flex-direction: column; padding: 0 }`; `.plant-modal__media { flex: none }`; `.plant-gallery, .plant-gallery--tall, .plant-modal__viewer, .plant-modal__viewer .map2-viewer__stage { height: 320px }`; `.plant-modal__scroll { height: auto; overflow: visible }`; `.plant-modal__actions { padding: 16px 0 0 }` |
| `@media (max-width: 760px)` | `.plant-modal-backdrop { padding: 0 }`; `.plant-modal { max-height: 100vh; height: 100vh; border-radius: 0 }`; `.plant-modal__actions { flex-wrap: wrap }`; `.plant-modal__steps { flex-basis: 100%; justify-content: space-between }`; `.plant-modal__back { flex-basis: 100% }`; `.plant-modal__facts { flex-direction: column }` |

## Appendix E — `node_modules/.cache/r2/r2.sh`

Copy `docs/redesign/R3-landing.md` Appendix F with these changes (grunt applies them; each is a
whole-line replacement, and the result must contain no `r3`):

| Line in R3's `r3.sh` | R2 line |
|----------------------|---------|
| `# R3 test helper (docs/redesign/R3-landing.md, Appendix F). Not committed: it lives in` | `# R2 test helper (docs/redesign/R2-species.md, Appendix E). Not committed: it lives in` |
| `# node_modules/.cache/r3/. Every Bash tool call …` | `# node_modules/.cache/r2/. Every Bash tool call starts a new shell, so this script sets the` |
| `#   bash node_modules/.cache/r3/r3.sh <command> [args]` | `#   bash node_modules/.cache/r2/r2.sh <command> [args]` |
| `#   measure <width> [<png>\|-] [<path>]   layout check (default path /); <png> = full-page shot` | `#   measure <width> [<png>\|-]  layout check of /species; <png> = full-page shot` |
| `#   states                     hover, focus and link checks on / at 1440 (PASS/FAIL)` | `#   states                     /species behaviour checks at 1440 (PASS/FAIL/SKIP)` |
| `#   regress <prefix>           1440 shots of /about, /faq, /species, /map2 for a side-effect check` | `#   regress <prefix>           1440 shots of /, /about, /faq, /map2; modal <png> <plant>; admin <png> <path>` |
| `#   compare <old> <new> <task-dir> <task> [<figma-json>]   scripts/evidence/compare.sh for /` | `#   compare <old> <new> <task-dir> <task> [<figma-json>]   compare.sh for /species; db-up, fixture, db-down (main)` |
| `#   db-up                      start r3-pg on 127.0.0.1:5433, migrate, seed` | `#   db-up                      start r2-pg on 127.0.0.1:5433, migrate, seed` |
| `#   db-down                    stop r3-pg (it was started with --rm, so it is deleted)` | `#   db-down                    stop r2-pg (it was started with --rm, so it is deleted)` |
| `H=node_modules/.cache/r3` | `H=node_modules/.cache/r2` |

and in the `case`:

- `measure)`: `node "$H/measure.mjs" "$BASE/species" "${1:?width}" $shot`
- `states)`: `node "$H/states.mjs" "$BASE/species"`
- `regress)`: loop `for p in home about faq map2; do u=/$p; [ $p = home ] && u=/; node "$H/measure.mjs" "$BASE$u" 1440 "${1:?prefix}-$p-1440.png" | grep -E '^(width|horizontal|overflow|screenshot)'; done`
- new `modal)`: `node "$H/modal.mjs" "$BASE/species" "${W:-1440}" "${1:?png}" "${2:?plant}" "${3:-}"`
- new `admin)`: `node "$H/admin-shot.mjs" "$BASE" admin@example.test r2-test-pass "${1:?png}" "${2:?path}"`
- `compare)`: `home=/` → `species=/species` (both lines)
- new `fixture)`: `docker exec -i r2-pg psql -U mbg -d mbg -v ON_ERROR_STOP=1 <"$H/fixture.sql"`
- `db-up)` / `db-down)`: every `r3-pg` → `r2-pg`; `ADMIN_PASSWORD=r3-test-pass ADMIN_NAME="R3 test"` → `ADMIN_PASSWORD=r2-test-pass ADMIN_NAME="R2 test"`
- the usage `sed -n 2,17p` stays.

## Appendix F — `measure.mjs` rows (1440, seeded + fixture)

Copy `docs/redesign/R3-landing.md` Appendix D and change: the header comment (`R2 layout check
for /species … Appendix F`); `EXPECT` = the table below; the page-height line prints the height
without PASS/FAIL; the overflow filter excludes `.forest-backdrop` only; `links` lists
`.species-browse button` texts instead of `.landing a`; after the rows print
`footer gap <footer.top - (species-browse bottom)> PASS|FAIL (want 154±2)` (from
`document.querySelector(".footer")` and `.species-browse` plus its `margin-bottom`, i.e. the
footer's top minus the section's border-box bottom).

| Selector | x | y | w | h | tol |
|----------|---|---|---|---|-----|
| `.nav` | 0 | 0 | 1440 | 118 | 2 |
| `.species-head` | 0 | 118 | 1440 | 240 | 1 |
| `.species-head__title` | 80 | 201 | null | 104 | 1 |
| `.species-head__title-img` | 81 | 213 | 1098 | 79 | 1 |
| `.species-head__lede` | 80 | 321 | null | 22 | 2 |
| `.species-search input` | 56 | 407 | 1328 | 48 | 1 |
| `.species-areas` | 56 | 519 | 280 | null | 1 |
| `.species-area` (first = All) | 68 | 564 | 256 | 37 | 2 |
| `.species-results` | 368 | 519 | 1016 | null | 1 |
| `.species-sort select` | null | 519 | null | 33 | 2 |
| `.species-group__head` | 368 | 576 | 1016 | 29 | 2 |
| `.species-grid` | 368 | 619 | 1016 | null | 2 |
| `.species-card` (first) | 378 | 629 | 325 | 426 | 2 |
| `.species-group:nth-of-type(4) .species-grid > li:nth-child(2) .species-card` (P: 2nd card) | 713 | null | 325 | null | 2 |
| `.species-card__photo` (first) | 393 | 644 | 295 | 220 | 2 |

15 rows. The All item's box: x 56 + border 1 + padding 12 = 69, y 519 + 1 + 16 + title 19 +
margin 9 = 564, width 280 − 2 − 24 = 254; Figma (inside strokes) has 68, 564, 256: within 2px.

## Appendix G — `states.mjs` checks (1440)

Copy the skeleton of `docs/redesign/R3-landing.md` Appendix E (launch, `check()`, output, PASS
count) and implement these checks in order. A row whose element does not exist yet prints
`SKIP` (T4: rows 15–30). Names come from the fixture database (*Test environment*).

1. All count `9`; 3D Plant Models count `4`; place counts in order `1, 2, 1, 1, 1`.
2. Results line `Showing 9 plants · All, sorted by name (A to Z)`.
3. Group letters `J K N P R V W`; first card name `Jade Vine`.
4. Click Tree World → 2 cards (Jade Vine, Philippine Tree Fern); both card areas `Tree World`;
   URL has `area=<id>`; line `Showing 2 plants · Tree World, sorted by name (A to Z)`.
5. Click 3D Plant Models → 4 cards; URL `area=3d`; click All → URL has no `area`.
6. Type `vine` → 3 cards; line ends ` · matching “vine”`.
7. Type `zzz` → `.species-empty` text exact; clear the search.
8. Sort Z–A → first card `Waling-Waling Orchid`, first group `W`.
9. Sort scientific → groups `M N P R S V W #`; last group's card `Philippine Tree Fern`; reset sort.
10. Load `/species?area=<Tree World id>` → Tree World `aria-pressed="true"`.
11. Keyboard: focus the search, Tab → first area button focused (`:focus-visible`), Tab ×N reaches
    the sort select, then the first card button; its card shows outline `solid 2px rgb(233, 233, 145)`.
12. Hover an area button → background `rgba(45, 59, 33, 0.6)`.
13. Card hover → border colour `rgb(233, 233, 145)`.
14. Every card button's `aria-label` starts `View description of `.
15. Click Rafflesia manillana's card (centre of the card, not the button) → `.plant-modal` visible;
    `document.activeElement` is `#plant-modal-title`; URL has `plant=<id>`.
16. Pills: `Molave Forest`, `RARE · PARASITIC`, `3D model`; tabs `3D model` (pressed), `Photos`.
17. `.plant-modal__viewer .map2-viewer` exists; before step 15 no request URL contained `three`
    (collect `page.on("request")` from the start).
18. Facts `FAMILY Rafflesiaceae`, `ORIGIN Luzon, Philippines`, `STATUS` (conservation status from
    the seed); section headings `About the plant, Uses and importance, Did you know?, References`;
    the References link `href` = `https://en.wikipedia.org/wiki/Rafflesia_manillana`.
19. `Found at: Molave Forest`; counter `6 of 9`.
20. Click Photos → `.plant-gallery img` alt `Forest floor`; no nav buttons (1 photo).
21. Next → name `Red Jade Vine`, counter `7 of 9`, tab reset to `3D model`.
22. Escape → modal gone; focus on Red Jade Vine's card button; URL has no `plant`.
23. Open Jade Vine → no tabs, no `3D model` pill; gallery count `1 / 3`; Next photo → `2 / 3`.
24. Previous disabled on Jade Vine (`1 of 9`); press Next ×8 → `9 of 9`, Next disabled and focus on
    Previous.
25. Tab ×20 inside the modal → focus never leaves `.plant-modal`.
26. Backdrop click (corner of the backdrop) → modal closes.
27. Open Narra → no facts row, no sections except About the plant (seed description), no
    `Found at` (Narra has no place).
28. Load `/species?plant=<Jade Vine id>` → modal open with `Jade Vine`.
29. While open, `document.body.style.overflow` is `hidden`; after close it is restored.
30. Back to Gallery closes and returns focus.

Expected: T4 `14/14 PASS` + 16 `SKIP`; T5 `30/30 PASS`.

## Appendix H — `node_modules/.cache/r2/modal.mjs`

Arguments: `<url> <width> <png> <plant common name> [photos]`. Launch Chromium like Appendix D,
viewport `<width>`×900, `reducedMotion: "reduce"`, go to `<url>`, wait for network idle, click the
card button whose `aria-label` is `View description of <plant>`, wait for `.plant-modal`; when the
fifth argument is `photos`, click the `Photos` tab; wait 1500 ms (model load); save a **viewport**
screenshot to `<png>`; print `modal box x,y,w,h` from `.plant-modal`'s bounding box (rounded).

## Appendix I — `docs/evidence/r2/t4/t4-figma.json` (T4 step 11)

Follow the format in `scripts/evidence/figma-compare.mjs:6`–`12` and the R3 example
(`docs/evidence/r3/t2/t2-figma.json`): `"task": "t4"`, one page `{ "name": "species", "old":
"/species", "new": "/species", "figma": "figma-src/r2-figma-species.jpg", "regions": [...] }`, refs
in the legend `<T3>` → `<T4>`, regions (numbered in this order):

| # | Label | old `sel` | new `sel` | figma `rect` | Legend (what was / was built / Figma has) |
|---|-------|-----------|-----------|--------------|-------------------------------------------|
| 1 | Header | `.page-header` | `.species-head` | `[0, 118, 1440, 240]` | flat "Species & Plants" heading / curved SVG title + lede / same |
| 2 | Search | `.search` | `.species-search` | `[0, 379, 1440, 88]` | white pill above chips / yellow full-width pill / same |
| 3 | Sidebar | `.chip-row` | `.species-areas` | `[56, 519, 280, 688]` | category chips / Browse by area with counts / same, sample places |
| 4 | Results head | `.species__grid` (y0 0, y1 60) | `.species-results__head` | `[368, 519, 1016, 33]` | none / results line + sort / same |
| 5 | Cards | `.species__grid` | `.species-group` (first) | `[368, 576, 1016, 945]` | 612px photo cards, map links / letter groups, 426px cards / same, invisible letters |

For T6 (`t6-figma.json`): the same file with `"task": "t6"`, `"figma":
"../t4/figma-src/r2-figma-species.jpg"`, legend refs `b374b2e` → `<LAST>`.

## Appendix J — `node_modules/.cache/r2/admin-shot.mjs` (verbatim)

```js
// R2 admin shot: sign in as the test admin and save a 1440 full-page shot of one admin path.
// Not committed. Run it through r2.sh: bash node_modules/.cache/r2/r2.sh admin <png> <path>
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [base, email, password, png, path] = process.argv.slice(2);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${base}/admin/login`, { waitUntil: "networkidle" });
await page.fill('input[name="email"]', email);
await page.fill('input[name="password"]', password);
await Promise.all([page.waitForURL((u) => !u.pathname.startsWith("/admin/login")), page.click('button[type="submit"]')]);
await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
const labels = await page.$$eval(".admin-field__label", (s) => s.map((e) => e.textContent.trim()));
console.log(`${path} fields: ${labels.join(" | ")}`);
await page.screenshot({ path: png, fullPage: true });
console.log(`screenshot ${png}`);
await browser.close();
```

`/admin/map/plants/1` is Jade Vine: the seed inserts `DEFAULT_SPECIES` first into an empty table
(`scripts/seed.mjs:41`–`57`).
