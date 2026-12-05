# R4 — About (detailed plan)

Status: **approved by the owner** (2026-12-06). **Built:** T1–T6 done; in [PR #24](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/24) into `feat/redesign` (2026-12-06).

## Header

- **Delivers:** the About page (`/about`) rebuilt to the RESULT frame `550:772`:
  1. curved hero title "Want to know about MBG?" and the intro (two-column copy, two photos);
  2. **new** "MBG throughout the years" timeline (1910, 1920, 1960, 1963, 1987, 2013), each card
     with the Figma "[Archive photo]" placeholder;
  3. **new** "MBG in numbers" (300 ha, 1963, 2013, 65 km) and the restyled "…Why we exist?" (3 items);
  4. "Meet the MBG management team" as one group photo, and the "Hierarchy of Makiling
     Association" org chart image, which opens full size in a new tab. The partners section, the
     four team cards and the "Our garden" photo row are removed.
- **Dependencies:** R0 Foundation (nav, footer, `ForestBackdrop variant="about"`, ITC Flora):
  **merged** into `feat/redesign` as `62e6944` (PR #23); its Progress row is already *Merged*
  (`b699c5b`). Nothing else.
- **Branch:** `feat/about-redesign`, cut from `origin/feat/redesign` at **`b699c5b`**.
  **PR target:** `feat/redesign`, never `main`.
- **Base commit for every `file:line` and every "find" text below:** `b699c5b`. grunt printed and
  confirmed every referenced line at that commit during planning (2026-12-06).
- **Dry run (2026-12-06):** grunt applied every T2–T5 find/replace pair, in order, to a
  throwaway worktree at `b699c5b`. Every find text matched exactly once; the resulting
  `app/about/page.jsx` is identical to Appendix A; `npm run build` completed with no errors. The
  T6 find strings in `docs/REDESIGN_PLAN.md` (lines 42, 169, 241, 285) each occur once.
- **Read first (build session):** `AGENTS.md`, the vault project note's Traps and Handoff,
  `docs/REDESIGN_PLAN.md` (Decisions, R4 checklist, Risks, Accepted deviations) and this file.

## How to follow this plan (build session rules)

1. **Do the tasks in order, T1 → T6.** Each task starts from the previous task's commit.
2. **Code edits are exact find → replace pairs.** "Find" text is copied from the base commit,
   whitespace included. Apply each pair with the Edit tool (`old_string` = Find,
   `new_string` = Replace). Line numbers are given only to help you locate the text; the
   find text is what counts. **If a find text does not match exactly once, stop and report
   it to the owner. Do not improvise a different edit.**
3. **After T5, `app/about/page.jsx` must equal Appendix A** exactly, and the About CSS must
   contain exactly the rules inventoried in Appendix B. At the end of each task, compare the
   parts that task touched.
4. **Indentation in code blocks:** a code block inside a numbered step is indented by the list
   (3–4 spaces in this Markdown file). That list indent is not part of the code; the code's own
   indentation starts after it. Rules inside `@media` blocks are indented 2 spaces and their
   declarations 4; JSX in `page.jsx` uses 2 spaces per level (a `<section>` sits at 6).
5. **Use the grunt agent (`.claude/agents/grunt.md`, Haiku) for every mechanical step:** Figma
   exports, image encoding, greps, `npm run build`, starting and stopping servers, the
   measuring script, screenshots, `compare.sh`, `git status`/`git log` checks and the release
   upload. Each task's **Grunt** block is the prompt to give it, verbatim. The main session makes
   the code edits, reads grunt's output, and judges visual results and audit findings.
6. **Copy is exact.** All visible text is quoted in this plan; do not retype it from Figma.
   Apostrophes in copy are straight (`'`) unless shown otherwise.
7. **Commits:** Conventional Commits subjects as given in each task. **No `Co-Authored-By` or
   any AI attribution line** (owner preference, overrides tool defaults). Docs-only commits end
   their subject with `[skip deploy]` (repo convention). Commit only the files the task lists;
   check `git status --short` first. Do not push before T6.
8. **After each task:** run its tests, then a second commit `docs(redesign): R4 T<k> done
   [skip deploy]` with that task's evidence files and this file's Progress row and **Status**
   line updated (commit hash, one-line outcome). The **code commit** hash (not the docs commit)
   is the old ref for the next task's comparison.
9. **Never** run `npm run dev` for the tests (a stray dev server answers on :3000 with another
   database — vault trap). Always use the production server on `127.0.0.1:3001` from *Test
   environment*.

## Progress

✅ done · 🟡 in progress · ⬜ not started. Evidence goes in `docs/evidence/r4/t<k>/`
(`AGENTS.md` → *Git workflow*); the pre-R4 shots go in `docs/evidence/r4/baseline/`. **Model** is
the recommended Claude model and effort for the build session (Haiku 5.5: mechanical, fully
specified; Sonnet 5.5: multi-file edits with routine checks; Opus 5.5: layout and visual
fidelity judgment).

| Task | Model | Status | Code commit | Outcome |
|------|-------|--------|-------------|---------|
| T1 Baseline shots + new image assets | Haiku · low | ✅ Done | `2ace211` | Four title SVGs, `team-group.jpg` and `org-chart.webp` added (no layout change); baseline shots at 1440 and 390 in `docs/evidence/r4/baseline/` |
| T2 Hero title + intro | Opus · high | ✅ Done | `4b689e7`, `8e51f75`, `35a983a` | Curved SVG hero title and intro (white title, .78 fade, red-berry photo 1); full-size Figma backdrop on About, Species, FAQ and both maps (D15); hero, intro, title image and photos PASS at 1440 (photos y 713 vs 727); no overflow at 1440/1080/390 |
| T3 "MBG throughout the years" timeline | Sonnet · medium | ✅ Done | `32fa496` | Six-card timeline with archive-photo placeholders; hero, intro, timeline, title image and card x PASS at 1440; photo slot tested; no overflow at 1440/1080/390 |
| T4 "MBG in numbers" + "…Why we exist?" | Sonnet · medium | ✅ Done | `9c92db5` | Four stat cards and the restyled, transparent "Why we exist?"; every section above the team PASSes at 1440; no overflow at 1440/1080/390; old mission-title.svg removed |
| T5 Team photo + org chart; remove partners, team cards, garden row | Sonnet · medium | ✅ Done | `f931fa8` | Group photo and org chart (opens full size in a new tab); partners, team cards and garden row removed; every measure row PASS, page 5118 (Figma 5119); page.jsx equals Appendix A. **For T6:** against the Figma export, stat cards sit ≈30px and mission items ≈16px high (timeline cards ≈11px) although section boxes PASS |
| T6 Docs, audit, evidence, PR | Opus · high | ✅ Done | `927433f` | Audit: 4 MISMATCH + 3 PARTIAL, all fixed in `927433f` (title layout boxes, Inter/Flora `normal` line-heights, mission-number stroke); no new deviation. Every measure row PASS (numbers heading expectation corrected to y 1735), page 5118; no overflow at 1440/1080/390; [PR #24](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/24) |

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R4 About** | Next in the build order R0 → R4 → R5 → R3 → R2 → R1 | Owner, 2026-12-06 (`/plan-milestone R4`) |
| D2 | Timeline cards show the **Figma dashed "[Archive photo]" placeholder** until MBG sends the photos. Each entry has `photo` and `photoAlt`; when `photo` is a path, the image fills the same 90px slot instead | Matches Figma; one data change per photo later | Owner, 2026-12-06 (question: "What should the live page show until they arrive?"; answer: *Dashed placeholder*; recommended was *Hide slot*) |
| D3 | The **team group photo and the org chart are the Figma image fills**, shipped now as `public/images/about/team-group.jpg` and `public/images/about/org-chart.webp`. MBG's originals replace them later under the same file names | They are real MBG images; no reason to wait | Owner, 2026-12-06 (answer: *Use Figma images*, the recommended option) |
| D4 | The org chart is **an image wrapped in a link that opens the full-size image in a new browser tab** (`target="_blank"`, zoom-in cursor). No lightbox, no JavaScript | Its staff-name text is small at 1286px; the browser's own zoom handles the rest | Owner, 2026-12-06 (answer: "image + clickable will show the full size when click"; follow-up "Where should the full-size chart open?" → *New browser tab*, the recommended option) |
| D5 | The four curved headings (hero, timeline, numbers, why) ship as **Figma SVG exports** (glyphs outlined, Figma's texture filter included) inside the heading element as `<img alt="…">`, not as `CurvedTitle` live text | Pixel-exact to Figma, including the rough-edge texture | Owner, 2026-12-06 (answer: *Figma SVG exports*; recommended was *CurvedTitle + texture filter*). **Departs from R0 D3** ("R4 uses `CurvedTitle` first"): `CurvedTitle` stays unused until R5. **Affects the REDESIGN_PLAN *Heading font* decision** ("swappable in one change"): a font swap must also re-export these four SVGs. T6 records both in `docs/REDESIGN_PLAN.md` |
| D6 | About content (timeline, numbers, mission, image paths) stays **hard-coded in `app/about/page.jsx`** as arrays | REDESIGN_PLAN Decision *About content* | REDESIGN_PLAN, 2026-12-05 |
| D7 | Figma intro photo 1 (`300:148`, red berries) is **not** the current `intro-1.jpg`; the file is replaced in place by the Figma fill (2000×1333 JPEG). Photo 2 (`300:150`, white flowers) **is** the current `intro-2.jpg` (RMSE 0.013 at 200px; photo 1 vs ours: 0.295) and stays | Match Figma with no path change | Planner (measured 2026-12-06) |
| D8 | Stat copy: Figma's "MBG was declared was declared an ASEAN Heritage Park" ships as "MBG was declared an ASEAN Heritage Park" | Obvious duplication in the design | Planner (accepted deviation 3) |
| D9 | Images are resized before commit because `next.config.mjs:5` sets `images: { unoptimized: true }` (files ship as-is): `intro-1.jpg` 2000×1333 q82 (≈332 KB), `team-group.jpg` 1440×1080 q78 (≈600 KB), `org-chart.webp` 1800×1012 q90 (≈201 KB; every name legible at 100%). Sizes measured during planning | Page weight; the org chart stays full resolution for the new-tab view | Planner |
| D10 | Removed with their images and CSS: partners (3 logos), the four `TEAM` cards (stand-in names), the "Our garden" row (`garden-1..3.png`), the old `mission-title.svg` | Not in the RESULT frame (REDESIGN_PLAN R4 checklist item 4; the garden row is not in Figma either) | REDESIGN_PLAN; planner for the garden row |
| D11 | Figma section heights become `min-height` at **≥1081px only** (hero 279, intro 806, timeline 512, numbers 429, mission 423, team 1917); below that, sections size to their content. Each section's content is shorter than its Figma height at 1440 (checked: intro ≈792, timeline ≈422, numbers ≈405, mission ≈290, team 1781), so the min-heights hold exactly | Figma has only 1440 frames; fixed heights clip at narrow widths | Planner |
| D12 | Breakpoints: **≤1080** timeline 3 columns, stats 2 columns, mission 3 columns with 40px gaps, team photo keeps the 1286:480 ratio, team gaps 48. **≤760** timeline 2 columns, stats 1 column, mission 1 column, team photo 4:3, hero top padding 48 | Readable 12–15px card text at every width | Planner (accepted deviation 5) |
| D13 | Title image offsets measured on the Figma render, because the SVG export boxes are larger than the text-path node boxes (vault trap: "Figma SVG exports are larger than the node's layout box"): hero `padding-top: 177px` (no vertical centring); mission title `margin-right: 18px`. With these, every heading image lands within 8px of Figma (see the expected boxes in *Test environment*) | Centring the 95px export the way Figma centres the 47.6px node puts the hero title 20px too high | Planner (measured 2026-12-06) |
| D14 | The two section gutters that differ from About's 64px (timeline 56, numbers 80) use `.about-page .about-timeline .shell` / `.about-page .about-numbers .shell` | `.about-page .shell` (pages.css:2243) has the same specificity as `.about-timeline .shell` and comes later in the file, so it would win | Planner |
| D15 | Pages whose backdrop is taller than the photo use **Figma's full-size fill** (`77b8203e…`, 3024×4032) as `public/images/forest-full.webp` (q72, ≈1.4 MB) through a new `src` prop on `ForestBackdrop` (default `/images/hero.jpg`): **About, Species, FAQ, `/map`, `/map2`**. `hero.jpg` is the same photo at 1440×1920; `cover` stretches it 1.17× (Species), 1.3× (maps), 1.68× (FAQ) and ≈2.7× (About, 5119px), and the canopy goes soft and dark next to Figma. **Landing keeps `hero.jpg`**: its 1508px box shows the photo at 1:1, so the full-size file gains nothing (100% crops: `docs/evidence/r4/t2/t2-backdrop-crops.jpg`). Overlays unchanged (they match the frame fills) | Owner after T2: "Fix the backdrop now", then "if this will make the page more accurate with the figma … do so" (other pages). Touches R0-owned pages; only the photo source changes | Owner, 2026-12-06; About hero brightness 0.218 vs Figma 0.232 |

Departures from `docs/REDESIGN_PLAN.md`: none from its Decisions table. D5 adds a note to the
*Heading font* decision and to the Ship checklist (T6 step 4).

## Scope

In scope: the four R4 checklist items (see Traceability) plus D7–D15.

**Excluded:**

- Nav, footer and backdrop (R0; unchanged, including `.forest-backdrop--about` at `app/globals.css:170`–`177`), except the photo source (D15: a `src` prop on `ForestBackdrop`, used by About, Species, FAQ and both maps).
- `app/CurvedTitle.jsx` (R5 becomes its first user).
- Admin editing of About content (REDESIGN_PLAN: built into code).
- Real archive photos and MBG's original team/org-chart files (open items for MBG).
- Every other page. `app/globals.css`, `AGENTS.md`, `README.md` and `next.config.mjs` are not changed.

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`, section `546:225` "RESULT", About instance **`550:772`** (main
component `550:767`), 1440×5119. Instance nodes are `I550:772;<component node>`; component ids
are listed. Frame y offsets from the top of `550:772`: nav 0, hero 118, intro 397, timeline 1203,
numbers 1715, mission 2144, team 2567, footer 4484 (sum of the frame heights, = 5119).

| Item | Node(s) | Spec |
|------|---------|------|
| Page fill | `550:772` | Built in R0 (`forest-backdrop--about`); unchanged |
| Hero | `300:135` | 1440×279, column, `justify-content: center`, padding 131/64/0, no fill |
| Hero title | `572:918` (TEXT_PATH, node box 887×47.6) | "WANT TO KNOW ABOUT MBG?" ITC Flora Bold 64, +0.01em, upper, `#E9E991`, texture effect (`feTurbulence` + `feDisplacementMap` scale 4). SVG export 856×95; text pixels at x 73, y 305, 846×75 in the frame |
| Intro | `300:139` | 1440×806, padding 96/64, gap 48, fill `linear-gradient(180deg, rgba(103,148,61,0) 0%, rgba(32,46,19,.78) 60%)` |
| Intro row | `300:140` (gap 64); `300:141` left, `300:144` right (each column gap 16) | Title `300:143` "Crafting a living museum from a forestry teaching plot": **Inter** Bold 40/46, upper, `#FFFFFF`. Body `300:145`, `300:146`: Inter 24/26, justified, `#F5F5EE`; copy = current page (lines 80–88) |
| Intro photos | `300:147` row (gap 24); `300:148` (fill `7cce302c…`), `300:150` (fill `9aeefe4e…`) | Each half width, height 380, radius 10, cover |
| Timeline | `633:3433` | 1440×512, padding 48/56, column, centred both ways, gap 20, no fill |
| Timeline title | `646:5507` (TEXT_PATH) | "MBG THROUGHOUT THE YEARS", Flora Bold 64 style, `#E9E991`, texture. SVG export 863×71; centred; text pixels at y 1299 |
| Timeline row | `633:3436` | Row, gap 12, cards stretch (≈211 wide each at 1440) |
| Timeline card | `633:3437` (1910), `633:3444` (1920), `633:3451` (1960), `633:3458` (1963), `633:3465` (1987), `633:3472` (2013) | Fill `#202E13`, 1px `#B9BEB3`, radius 8, padding 16/14, gap 8. Year Inter Bold 26 `#F7F7A8`; rule 40×3 `#F7F7A8`; title Inter Semi Bold 14 `#F7F7A8`; text Inter Regular 12 `#FFFFFF`; placeholder (e.g. `633:3442`) height 90, padding 8, fill `#E1E4DE`, 1.5px dashed `#8A9186` (dash 6/4), radius 4, text "[Archive photo]" Inter 13 `#2B2F2A` centred. The placeholder follows the text (it is not pushed to the card bottom) |
| Timeline copy | per card | See `TIMELINE` in T3 (exact Figma text) |
| Numbers | `520:980` | 1440×429, padding 5/80/100, column, gap 40, no fill |
| Numbers title | `646:5510` (TEXT_PATH) | "MBG IN NUMBERS….", same style. SVG export 573×89; left; text pixels at x 88, y 1740 |
| Stats row | `520:984` (gap 24); cards `520:985`, `520:988`, `520:991`, `520:994` | Fill `#F7F7A8`, radius 16, padding 28/24, column, centred, gap 8. Value Inter Semi Bold 44 `#2C5A36`; text Inter Regular 15, centred, `#202E13`. Copy: see `NUMBERS` in T4 |
| Mission | `300:152` | 1440×423, padding 10/64/42, column, `align-items: flex-end`, centred vertically, gap 16, no fill |
| Mission title | `337:175` group, `337:176` TEXT_PATH | "…WHY WE EXIST?" Flora Bold 60, +0.04em, upper, `#F2EEDD`, texture. SVG export 505×68; text pixels at x 847, y 2222, 497 wide (right edge 1344) |
| Mission items | `339:243` row (width 1288, padding 0/13, gap 125, right-aligned → x 88–1376); `339:244`, `339:245`, `339:246` (widths 304 / 351 / 304) | Top border 1px `#3E5C43`, padding-top 24, gap 12. Number Flora Bold 36, +0.06em, `#C9CDB5`; title Flora Bold 32 `#F2EEDD`; text Inter 14/20 `#C9CDB5`. Copy = current `MISSION` array (page.jsx:16–32), unchanged |
| Team | `300:184` | 1440×1917, padding 0/64/96, column, centred both ways, gap 80, fill `linear-gradient(180deg, rgba(32,46,19,.66) 36%, rgba(201,205,181,0) 100%)`. Content 1685 tall → starts 68px below the section top |
| Team header | `634:3695` (full width, height 121), text `634:3697` | "MEET THE MBG MANAGEMENT TEAM", Flora Bold 40/46, upper, `#E9E991`, left, vertically centred |
| Team photo | `519:971` (fill `0368f856…`) | 1286×480, radius 24, cover, centred (x 77) |
| Org chart header | `568:876` (height 121), text `568:878` | "hierarchy of makiling ASSOCIATION" (rendered upper), same style |
| Org chart | `530:434` (fill `7ef07470…`) | 1286×723, `object-fit: contain`; the image is 1800×1012, the same ratio |
| Footer | `662:6865` | R0; unchanged |

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T6):

1. **Curved headings are SVG images** with the heading text as `alt` (D5): not selectable; a
   font swap must re-export them.
2. **Placeholder dash pattern:** CSS `1.5px dashed` instead of Figma's 6/4 dash.
3. **Stat copy** without the duplicated "was declared" (D8).
4. **The org chart is a link** to the full-size image in a new tab, with a zoom-in cursor and a
   cream focus ring (D4).
5. **Responsive layout** below 1440 (D11, D12): Figma has only 1440 frames.
6. **Image alt texts and the page description** are new copy (Figma has none).

## Routes and redirects

| Path | Old path | Status | Access | Task |
|------|----------|--------|--------|------|
| `/about` (content changes only) | — | 200, dynamic (unchanged) | public | T2–T5 |
| `/images/about/org-chart.webp` (new static file, link target) | — | 200 | public | T1, T5 |

No redirect is added or changed. `/about` keeps `export const dynamic = "force-dynamic"` (needed
for `getSiteSettings()` → `booking_url`, which Book Now uses).

## Data, migrations and seed

**None.** No migration, no `site_settings` key, no change to `db/content-defaults.mjs` or
`scripts/seed.mjs`. grunt found no About data in `lib/`, `db/`, `scripts/` or `app/admin` (only
`booking_url` is read, `lib/content.js:21`).

## New dependencies and assets

- **npm packages:** none.
- **Local tools (not shipped):** ImageMagick (`/usr/bin/magick`), the Figma MCP server, Docker
  (throwaway Postgres), Playwright from the npx cache (as `scripts/evidence/compare.sh:44`–`52`
  finds it) with `/usr/bin/chromium-browser`.
- **Assets (new or replaced),** all from the owner's Figma file (D3, D5, D7):

  | File | Source | Size |
  |------|--------|------|
  | `public/images/about/titles/hero.svg` | node `572:918` | 856×95, ≈13 KB |
  | `public/images/about/titles/timeline.svg` | node `646:5507` | 863×71, ≈13 KB |
  | `public/images/about/titles/numbers.svg` | node `646:5510` | 573×89, ≈10 KB |
  | `public/images/about/titles/why.svg` | node `337:176` | 505×68, ≈9 KB |
  | `public/images/about/team-group.jpg` | fill `0368f8561207f6eb7bd143a1d0342ff8bcfdf5b1` | 1440×1080, ≈600 KB |
  | `public/images/about/org-chart.webp` | fill `7ef07470d9e8bebf2184c0cd0408232a88c51da5` | 1800×1012, ≈201 KB |
  | `public/images/forest-full.webp` (T2 follow-ups, D15) | fill `77b8203ef6766d950b4875251cf2b862f9d10c25` | 3024×4032, ≈1.4 MB |
  | `public/images/about/intro-1.jpg` (replaced) | fill `7cce302c68d38eb18445bdae416987d503b5e937` | 2000×1333, ≈332 KB |
- **Services:** none.

## Files

New: the six asset files above; `docs/evidence/r4/baseline/*`; `docs/evidence/r4/t<k>/*`
(including `t2/figma-src/r4-figma-about.jpg` and `t2/t2-figma.json` … `t6/t6-figma.json`).

Changed: `app/about/page.jsx`, `app/pages.css`, `public/images/about/intro-1.jpg`,
`docs/REDESIGN_PLAN.md`, this file; for D15 also `app/ForestBackdrop.jsx`, `app/species/page.jsx`,
`app/faq/page.jsx`, `app/map/page.jsx`, `app/map2/page.jsx`.

Deleted (T4, T5): `public/images/about/mission-title.svg`, `partner-0.svg`, `partner-1.png`,
`partner-2.png`, `team-1.png`, `team-2.png`, `team-3.png`, `team-4.png`, `garden-1.png`,
`garden-2.png`, `garden-3.png`. grunt: each is referenced only by `app/about/page.jsx`; the
mentions in `docs/REBRAND_PLAN.md` and `docs/HANDOFF.md` are history and stay.

Untouched local helper (ignored, never committed): `node_modules/.cache/r4/measure.mjs` and
`node_modules/.cache/figma-r4/*` (Figma downloads; `node_modules` is in `.gitignore:1`).

## Facts the edits rely on (grunt, at `b699c5b`)

- `app/layout.jsx:3`–`4` imports `globals.css` and `pages.css` for every route.
- **There is no global reset for `h1`–`h4`, `p`, `ol`, `ul`** (`app/globals.css` has only `body`
  45–54, `a` 56–59, `img { display: block; max-width: 100%; }` 61–64). Browser defaults apply, so
  **every new heading, paragraph and list in this plan sets `margin: 0`** (and lists
  `padding: 0; list-style: none`), and every heading sets its own `font-size`.
- `body` is Inter (`globals.css:51`) and `color: var(--ink)` (dark): every new text rule sets its
  own colour. Flora only where a rule says `font-family: var(--font-display)`.
- `.page` has `overflow: hidden` (`globals.css:126`–`133`), so horizontal overflow is clipped, not
  scrollable: the measuring script checks element right edges instead of `scrollWidth`.
- `.shell` = `max-width: 1440px; padding-inline: var(--pad-x)` (`globals.css:82`–`87`);
  `.about-page .shell` overrides it to 64px (`pages.css:2243`–`2245`) and 20px at ≤760
  (`pages.css:2251`–`2259`). These stay.
- CSS variables used: `--white #fff`, `--paper #f2eedd`, `--green-deep #202e13`,
  `--green-mid #3e5c43`, `--cream #e9e991`, `--sage #c9cdb5`, `--font-display` (Flora).
- `pages.css` media blocks holding About rules: `@media (max-width: 1080px)` 1378–1426 and
  `@media (max-width: 760px)` 1428–1480. Both come after the About block (436–717), so their
  rules override base rules of the same specificity.
- `SiteNav` uses `active` for `aria-current` (`app/SiteNav.jsx:101`) and `bookingUrl` for Book Now
  (`:24`, `:59`). Unchanged.

## Test environment (set up once per build session)

**Grunt prompt — "R4 test environment up":**

> In `/home/eydamson/projects/Makiling Botanic Garden Website`, do exactly this and report each
> command's last lines:
> 1. `docker ps --format '{{.Names}} {{.Ports}}'`. Port 5432 belongs to another project
>    (`kayna-postgres`); do not touch it. If a container named `r4-pg` already runs, skip step 2.
> 2. `docker run -d --rm --name r4-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine`
>    then `timeout 60 bash -c 'until docker exec r4-pg pg_isready -U mbg -q; do sleep 1; done'`.
> 3. `export DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg` and run
>    `npm run db:migrate && npm run db:seed`.
> 4. Check nothing listens on 3001: `ss -ltn 'sport = :3001'`. If something does, stop and report.
> 5. Write the measuring script below to `node_modules/.cache/r4/measure.mjs` (create the folder).
> 6. Report the Playwright module path:
>    `dirname "$(find ~/.npm/_npx -path '*/node_modules/playwright/package.json' | head -1)"`
>    (if empty, run `npx -y playwright --version` once and repeat).

**Grunt prompt — "R4 serve current commit"** (run after every code change, before tests):

> In the repo, with `DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg` exported: stop any
> previous `next start` on 3001 (`pkill -f 'next start -p 3001'`), run `npm run build` and report
> its last 15 lines (it must end without errors), then start
> `npx next start -p 3001 -H 127.0.0.1` in the background and wait until
> `curl -sf -o /dev/null http://127.0.0.1:3001/about` succeeds (60 s max).

**Grunt prompt — "R4 measure <width> [<shot-file>]":**

> With `PLAYWRIGHT_MODULE=<the path from setup>` and `CHROMIUM=/usr/bin/chromium-browser`, run
> `node node_modules/.cache/r4/measure.mjs http://127.0.0.1:3001/about <width> [<shot-file>]`
> and return its whole output unedited.

**Measuring script** (`node_modules/.cache/r4/measure.mjs`, verbatim; never committed):

```js
// R4 layout check for /about. Not committed (lives in node_modules/.cache/r4/).
// PLAYWRIGHT_MODULE=<dir> CHROMIUM=<path> node measure.mjs <url> <width> [<fullpage-shot.png>]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", shot] = process.argv.slice(2);
const width = Number(widthArg);

// Expected boxes at 1440 (Figma frame 550:772): [selector, x, y, w, h, tolerance]. null = not checked.
const EXPECT = [
  [".about-hero", 0, 118, 1440, 279, 4],
  [".about-intro", 0, 397, 1440, 806, 8],
  [".about-timeline", 0, 1203, 1440, 512, 8],
  [".about-numbers", 0, 1715, 1440, 429, 8],
  [".about-mission", 0, 2144, 1440, 423, 8],
  [".about-team", 0, 2567, 1440, 1917, 16],
  [".about-hero .about-heading-img", 64, 295, 856, 95, 8],
  [".about-timeline .about-heading-img", 289, 1296, 863, 71, 12],
  [".about-numbers .about-heading-img", 80, 1735, 573, 89, 8],
  [".about-mission .about-heading-img", 853, 2222, 505, 68, 12],
  [".about-intro__media img", 64, 727, 644, 380, 16],
  [".timeline-card", 56, null, null, null, 8],
  [".stat-card", 80, null, null, null, 8],
  [".about-team__photo", 77, 2836, 1286, 480, 8],
  [".about-team__chart img", 77, 3597, 1286, 723, 8],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
const data = await page.evaluate((sels) => {
  const box = (el) => {
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height) };
  };
  const boxes = {};
  for (const s of sels) {
    const el = document.querySelector(s);
    boxes[s] = el ? box(el) : null;
  }
  const overflow = [...document.querySelectorAll(".page *")]
    .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && el.getClientRects().length)
    .filter((el) => !el.closest(".forest-backdrop, .footer__band"))
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`)
    .slice(0, 20);
  const headings = [...document.querySelectorAll("h1, h2, h3")].map((h) => {
    const img = h.querySelector("img");
    return `${h.tagName}: ${(h.textContent.trim() || (img && img.alt) || "").replace(/\s+/g, " ")}`;
  });
  const images = [...document.querySelectorAll(".page img")]
    .filter((i) => !i.closest(".forest-backdrop"))
    .map((i) => `${i.getAttribute("src")} alt="${i.alt}" ok=${i.complete && i.naturalWidth > 0}`);
  return { pageHeight: document.documentElement.scrollHeight, boxes, overflow, headings, images };
}, EXPECT.map((e) => e[0]));

console.log(`width ${width}, page height ${data.pageHeight} (Figma 5119 at 1440)`);
for (const [sel, x, y, w, h, tol] of EXPECT) {
  const b = data.boxes[sel];
  if (!b) { console.log(`MISSING ${sel}`); continue; }
  if (width !== 1440) { console.log(`  ${sel} ${JSON.stringify(b)}`); continue; }
  const bad = [["x", x], ["y", y], ["w", w], ["h", h]]
    .filter(([k, v]) => v !== null && Math.abs(b[k] - v) > tol)
    .map(([k, v]) => `${k}=${b[k]} (want ${v}±${tol})`);
  console.log(`${bad.length ? "FAIL" : "PASS"} ${sel} ${JSON.stringify(b)} ${bad.join(" ")}`);
}
console.log(`overflow past the viewport: ${data.overflow.length ? data.overflow.join(", ") : "none"}`);
console.log("headings:\n  " + data.headings.join("\n  "));
console.log("images:\n  " + data.images.join("\n  "));
if (shot) { await page.screenshot({ path: shot, fullPage: true }); console.log(`screenshot ${shot}`); }
await browser.close();
```

Expected values come from the Figma frame. The y of the timeline and mission titles and of the
intro photos depends on text heights that the browser computes (card and paragraph wrapping), so
those rows have a wider tolerance (12–16px). Reading the output: before T5, sections that do not exist yet print `MISSING`, and sections
below a changed one print `FAIL` on `y` only because the page above them is still the old one.
Each task lists the rows that must `PASS`. Every task needs `overflow past the viewport: none`
at 1440, 1080 and 390.

## Tasks

### T1 — Baseline shots and new image assets

**Model:** Haiku 5.5, low effort (grunt). Exports, encodes and fixed checks.

**Status: ✅ Done** (code commit `2ace211`; evidence in `docs/evidence/r4/t1/`).

Files: new `docs/evidence/r4/baseline/before-about-1440.png`, `before-about-390.png`,
`public/images/about/titles/hero.svg`, `timeline.svg`, `numbers.svg`, `why.svg`,
`public/images/about/team-group.jpg`, `public/images/about/org-chart.webp`,
`docs/evidence/r4/t1/t1-assets-compare.md`. The new intro photo stays in the ignored cache until
T2 (so T1 changes nothing on screen).

**Grunt prompt — "R4 T1":**

> Repo `/home/eydamson/projects/Makiling Botanic Garden Website`, branch `feat/about-redesign`,
> HEAD must be `b699c5b` plus only this plan's commit; report `git log --oneline -3` first.
> 1. Run "R4 test environment up" and "R4 serve current commit". Then "R4 measure 1440
>    docs/evidence/r4/baseline/before-about-1440.png" and "R4 measure 390
>    docs/evidence/r4/baseline/before-about-390.png".
> 2. With the Figma MCP `download_figma_images` (fileKey `rMr6PAgg6ZPWsDdQwbPGgk`, localPath
>    `public/images/about/titles`), export SVGs: nodeId `572:918` fileName `hero.svg`;
>    `646:5507` → `timeline.svg`; `646:5510` → `numbers.svg`; `337:176` → `why.svg`.
>    For each, report the `<svg width height>` (expect 856×95, 863×71, 573×89, 505×68), and
>    `grep -c '<path' <file>` (≥ 1) and `grep -c feTurbulence <file>` (= 1).
> 3. With the same tool, `pngScale` 1, localPath `node_modules/.cache/figma-r4`, download image
>    fills: nodeId `300:148` imageRef `7cce302c68d38eb18445bdae416987d503b5e937` fileName
>    `intro-1.png`; nodeId `519:971` imageRef `0368f8561207f6eb7bd143a1d0342ff8bcfdf5b1`
>    fileName `team.png`; nodeId `530:434` imageRef `7ef07470d9e8bebf2184c0cd0408232a88c51da5`
>    fileName `orgchart.png`. (Skip a file that already exists there.)
> 4. Encode, from the repo root:
>    `magick node_modules/.cache/figma-r4/intro-1.png -resize '2000x1333!' -strip -quality 82 -interlace JPEG node_modules/.cache/figma-r4/intro-1.jpg`
>    `magick node_modules/.cache/figma-r4/team.png -resize 1440x1080 -strip -quality 78 -interlace JPEG public/images/about/team-group.jpg`
>    `magick node_modules/.cache/figma-r4/orgchart.png -quality 90 public/images/about/org-chart.webp`
>    Report `identify` (expect 2000x1333, 1440x1080, 1800x1012) and `ls -l` sizes.
> 5. Write `docs/evidence/r4/t1/t1-assets-compare.md`: a heading "R4 T1 — assets", then
>    `ls -l public/images/about/` before (from `git show b699c5b --stat` is not enough: use
>    `git ls-tree -l b699c5b public/images/about/`) and after (`ls -l public/images/about/ public/images/about/titles/`),
>    and the `identify` output for the three raster files. No layout change; say so.
> 6. `git add public/images/about/titles public/images/about/team-group.jpg public/images/about/org-chart.webp docs/evidence/r4/baseline docs/evidence/r4/t1`
>    and report `git status --short` (expect only those paths staged, nothing else changed).

Main session checks: open `public/images/about/org-chart.webp` at 100% (Read tool) and confirm
"Lerma SJ. Maldia" and "Rich M. Opulencia" are legible; open `team-group.jpg` and the cached
`intro-1.jpg` and confirm they show the purple-shirt team on a lawn and red berries.

Test plan:
- Sizes within ±15% of D9; dimensions as above; the four SVGs contain paths and one texture
  filter each.
- `git status --short` lists only the staged paths from step 6.
- **Evidence:** `docs/evidence/r4/t1/t1-assets-compare.md` (nothing changes on screen) and the two
  baseline screenshots.

Commit: `chore(about): RESULT About assets (curved titles, team photo, org chart)`

### T2 — Hero title and intro

**Model:** Opus 5.5, high effort. Sets the heading-image pattern and the desktop min-height block;
visual match against the frame.

**Status: ✅ Done** (code commit `4b689e7`; backdrop follow-ups `8e51f75` (About) and `35a983a` (Species, FAQ, maps; file moved to `public/images/forest-full.webp`), D15. Evidence in `docs/evidence/r4/t2/`: `t2-about-figma.jpg` (`2ace211`→`8e51f75`); `t2-species-figma.jpg`, `t2-faq-figma.jpg`, `t2-map2-figma.jpg`, `t2-map-compare.jpg` (`8e51f75`→`35a983a`, config `t2-backdrop-figma.json`); `t2-backdrop-crops.jpg`). **Old ref for T3:** `35a983a`.

Files: `app/about/page.jsx`, `app/pages.css`, `public/images/about/intro-1.jpg` (replaced), new
`docs/evidence/r4/t2/figma-src/r4-figma-about.jpg`, `docs/evidence/r4/t2/t2-figma.json`,
`docs/evidence/r4/t2/t2-about-figma.jpg`.

**Edits** (Find → Replace, exact):

1. `app/about/page.jsx:12`–`13` (metadata description). Find:
   ```
       "The story, the mission, the people, and the partners behind the Makiling Botanic Garden.",
   ```
   Replace:
   ```
       "The story of Makiling Botanic Gardens: its history, its numbers, why it exists and the team behind it.",
   ```
2. `app/about/page.jsx:67`–`69` (hero heading). Find:
   ```
             <h1 className="about-hero__title" id="about-title">
               About us
             </h1>
   ```
   Replace:
   ```
             <h1 className="about-hero__title" id="about-title">
               {/* Figma 572:918 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                 className="about-heading-img"
                 src="/images/about/titles/hero.svg"
                 alt="Want to know about MBG?"
                 width={856}
                 height={95}
               />
             </h1>
   ```
3. `app/about/page.jsx:95` (intro photo 1 alt). Find:
   ```
                 alt="Gardeners tending the MBG collection"
   ```
   Replace:
   ```
                 alt="Red berries on a shrub in the MBG collection"
   ```
4. `app/about/page.jsx:103` (intro photo 2 alt; the old alt does not describe the photo). Find:
   ```
                 alt="A path through the Makiling Botanic Gardens"
   ```
   Replace:
   ```
                 alt="White flower clusters among dark leaves at MBG"
   ```
5. `app/pages.css:443`–`464`. Find:
   ```
   .about-hero {
     display: flex;
     align-items: flex-end;
     min-height: 347px;
     padding-block: 64px;
     background-image: linear-gradient(
       180deg,
       rgba(31, 58, 36, 0.82) 0%,
       rgba(31, 58, 36, 0) 40%
     );
   }

   .about-hero__title {
     margin: 0;
     color: var(--cream);
     font-family: var(--font-display);
     font-size: clamp(64px, 9vw, 128px);
     font-weight: 700;
     line-height: 60px;
     text-transform: uppercase;
     text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
   }
   ```
   Replace:
   ```
   /* Figma 300:135: 131px top padding plus the centring of the 47.6px text-path box.
      The SVG export is 95px tall, so the offset is fixed (R4 D13), not centred. */
   .about-hero {
     padding-top: 177px;
   }

   .about-hero__title {
     margin: 0;
   }

   /* Curved headings are Figma SVG exports inside the heading element (R4 D5). */
   .about-heading-img {
     display: block;
     max-width: 100%;
     height: auto;
   }
   ```
6. `app/pages.css:466`–`474`. Find:
   ```
   .about-intro {
     height: 774px;
     padding: 96px 0;
     background: linear-gradient(
       180deg,
       rgba(103, 148, 61, 0) 0%,
       var(--green-deep) 60%
     );
   }
   ```
   Replace:
   ```
   .about-intro {
     padding: 96px 0;
     background: linear-gradient(
       180deg,
       rgba(103, 148, 61, 0) 0%,
       rgba(32, 46, 19, 0.78) 60%
     );
   }
   ```
7. `app/pages.css:483`–`485` (intro title colour; Figma `300:143` is white). Find:
   ```
   .about-intro__title {
     margin: 0;
     color: var(--cream);
   ```
   Replace:
   ```
   .about-intro__title {
     margin: 0;
     color: var(--white);
   ```
8. `app/pages.css:582`–`587`: insert the desktop block **after** the `.mission-step__body` rule.
   Find:
   ```
   .mission-step__body {
     margin: 0;
     color: var(--sage);
     font-size: 14px;
     line-height: 20px;
   }
   ```
   Replace:
   ```
   .mission-step__body {
     margin: 0;
     color: var(--sage);
     font-size: 14px;
     line-height: 20px;
   }

   /* Figma frame heights (550:772) at desktop only; below 1081 sections size to
      their content (R4 D11). */
   @media (min-width: 1081px) {
     .about-hero {
       min-height: 279px;
     }

     .about-intro {
       min-height: 806px;
     }
   }
   ```
9. `app/pages.css:1402`–`1407` (≤1080: `.about-intro` no longer has a fixed height). Find:
   ```
     .about-intro,
     .about-mission,
   ```
   Replace:
   ```
     .about-mission,
   ```
10. `app/pages.css:1455`–`1457` (≤760). Find:
    ```
      .about-hero__title {
        line-height: 0.9;
      }
    ```
    Replace:
    ```
      .about-hero {
        padding-top: 48px;
      }
    ```
11. `cp node_modules/.cache/figma-r4/intro-1.jpg public/images/about/intro-1.jpg` (grunt; the
    file from T1 step 4).

**Grunt prompt — "R4 T2 checks":**

> 1. If `docs/evidence/r4/t2/figma-src/r4-figma-about.jpg` is missing: Figma MCP
>    `download_figma_images`, fileKey `rMr6PAgg6ZPWsDdQwbPGgk`, nodeId `550:772`, fileName
>    `r4-figma-about.png`, `pngScale` 1, localPath `docs/evidence/r4/t2/figma-src`; then
>    `magick docs/evidence/r4/t2/figma-src/r4-figma-about.png -quality 85 docs/evidence/r4/t2/figma-src/r4-figma-about.jpg`
>    and delete the PNG. Report `identify` (expect 1440x5119).
> 2. `grep -rn "about-hero__title\|mission-title.svg" app/` and report every hit.
> 3. "R4 serve current commit", then "R4 measure 1440", "R4 measure 1080", "R4 measure 390";
>    return the three outputs unedited.

Test plan:
- 1440 measure: **PASS** for `.about-hero`, `.about-intro`, `.about-hero .about-heading-img` and
  `.about-intro__media img` (Figma y 727 = 397 + 96 + a 186px text row + 48; if only this `y`
  fails, by more than 16px, report the measured row height to the owner instead of changing CSS).
- Headings list starts with `H1: Want to know about MBG?` and still contains
  `H2: Crafting a living museum from a forestry teaching plot`.
- Images list: `hero.svg` and both intro photos `ok=true`; intro photo 1 shows the red berries.
- Intro title computed colour `rgb(255, 255, 255)` (check in the screenshot; the text is white,
  not yellow).
- `overflow past the viewport: none` at 1440, 1080 and 390; at 390 the hero title image is ≤350px
  wide and the intro stacks.
- **Evidence:** write `docs/evidence/r4/t2/t2-figma.json`:
  ```json
  {
    "task": "t2",
    "title": "About hero title and intro",
    "oldRef": "<T1 code commit>",
    "newRef": "<T2 code commit>",
    "pages": [
      {
        "name": "about",
        "old": "/about",
        "new": "/about",
        "label": "/about",
        "figma": "figma-src/r4-figma-about.jpg",
        "figmaNode": "About Us 550:772",
        "regions": [
          {
            "title": "Hero title",
            "old": { "sel": ".about-hero" },
            "new": { "sel": ".about-hero" },
            "figma": { "rect": [0, 118, 1440, 279] },
            "oldText": "\"ABOUT US\" in Flora 128, bottom-aligned, dark top gradient.",
            "newText": "Figma SVG export of \"Want to know about MBG?\" (curved, textured), 177px top padding.",
            "figmaText": "TEXT_PATH 572:918, Flora Bold 64, #E9E991, texture effect."
          },
          {
            "title": "Intro",
            "old": { "sel": ".about-intro" },
            "new": { "sel": ".about-intro" },
            "figma": { "rect": [0, 397, 1440, 806] },
            "oldText": "Cream title, 774px tall, fade to solid green; photo 1 = gardeners.",
            "newText": "White title, 806px min-height, fade to rgba(32,46,19,.78); photo 1 = red berries (Figma fill).",
            "figmaText": "300:139: white Inter Bold 40/46 title, fade to .78 at 60%, photos 380 tall, radius 10."
          }
        ]
      }
    ]
  }
  ```
  (fill in the two commit hashes), then grunt runs
  `DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg FIGMA_CONFIG=docs/evidence/r4/t2/t2-figma.json scripts/evidence/compare.sh <T1 code commit> <T2 code commit> docs/evidence/r4/t2 t2 about=/about`
  → `docs/evidence/r4/t2/t2-about-figma.jpg`. The main session opens the image and checks that
  both boxes sit on the right regions in all three panels.

Commit: `feat(about): curved hero title and intro to the RESULT frame`

### T3 — "MBG throughout the years" timeline

**Model:** Sonnet 5.5, medium effort. New section from a fully specified spec.

**Status: ✅ Done** (`32fa496`).

Files: `app/about/page.jsx`, `app/pages.css`, new `docs/evidence/r4/t3/t3-figma.json`,
`docs/evidence/r4/t3/t3-about-figma.jpg`, `docs/evidence/r4/t3/t3-after-about-390.png`.

**Edits:**

1. `app/about/page.jsx:32`–`34` (add the data after `MISSION`). Find:
   ```
   ];

   const TEAM = [
   ```
   Replace:
   ```
   ];

   // "MBG throughout the years" (Figma 633:3433). `photo` stays null until MBG sends the
   // archive photos (docs/redesign/R4-about.md D2); then set photo to
   // "/images/about/timeline/<year>.jpg" and photoAlt to a description of the photo.
   const TIMELINE = [
     {
       year: "1910",
       title: "Forest reserve established",
       body: "Makiling Forest Reserve is set aside.",
       photo: null,
       photoAlt: "",
     },
     {
       year: "1920",
       title: "National Botanic Gardens",
       body: "Declared a field laboratory for the Forestry School.",
       photo: null,
       photoAlt: "",
     },
     {
       year: "1960",
       title: "Transfer to UP",
       body: "Administration moves to the University of the Philippines.",
       photo: null,
       photoAlt: "",
     },
     {
       year: "1963",
       title: "RA 3523",
       body: "Public education on forestry becomes the reserve's purpose.",
       photo: null,
       photoAlt: "",
     },
     {
       year: "1987",
       title: "Brief NAPOCOR period",
       body: "Jurisdiction shifts, then returns to UPLB-CFNR.",
       photo: null,
       photoAlt: "",
     },
     {
       year: "2013",
       title: "ASEAN Heritage Park",
       body: "Named the 33rd ASEAN Heritage Park.",
       photo: null,
       photoAlt: "",
     },
   ];

   const TEAM = [
   ```
2. `app/about/page.jsx:110`–`112` (insert the section between intro and mission). Find:
   ```
         </section>

         <section className="about-mission" aria-labelledby="mission-title">
   ```
   Replace:
   ```
         </section>

         <section className="about-timeline" aria-labelledby="timeline-title">
           <div className="shell">
             <h2 className="about-timeline__title" id="timeline-title">
               {/* Figma 646:5507 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                 className="about-heading-img"
                 src="/images/about/titles/timeline.svg"
                 alt="MBG throughout the years"
                 width={863}
                 height={71}
               />
             </h2>
             <ol className="about-timeline__list">
               {TIMELINE.map((entry) => (
                 <li className="timeline-card" key={entry.year}>
                   <p className="timeline-card__year">{entry.year}</p>
                   <span className="timeline-card__rule" aria-hidden="true" />
                   <h3 className="timeline-card__title">{entry.title}</h3>
                   <p className="timeline-card__body">{entry.body}</p>
                   {entry.photo ? (
                     <Image
                       className="timeline-card__photo"
                       src={entry.photo}
                       alt={entry.photoAlt}
                       width={400}
                       height={180}
                       sizes="(max-width: 760px) 50vw, 220px"
                     />
                   ) : (
                     <div className="timeline-card__placeholder" aria-hidden="true">
                       [Archive photo]
                     </div>
                   )}
                 </li>
               ))}
             </ol>
           </div>
         </section>

         <section className="about-mission" aria-labelledby="mission-title">
   ```
3. `app/pages.css:512`–`517` (add the base rules after the intro photo rule). Find:
   ```
   .about-intro__media img {
     width: 100%;
     height: 380px;
     object-fit: cover;
     border-radius: 10px;
   }
   ```
   Replace:
   ```
   .about-intro__media img {
     width: 100%;
     height: 380px;
     object-fit: cover;
     border-radius: 10px;
   }

   /* "MBG throughout the years" (Figma 633:3433). */
   .about-timeline {
     padding: 48px 0;
   }

   .about-timeline .shell {
     display: flex;
     flex-direction: column;
     align-items: center;
     gap: 20px;
   }

   .about-timeline__title {
     margin: 0;
   }

   .about-timeline__list {
     display: grid;
     grid-template-columns: repeat(6, minmax(0, 1fr));
     gap: 12px;
     width: 100%;
     margin: 0;
     padding: 0;
     list-style: none;
   }

   .timeline-card {
     display: flex;
     flex-direction: column;
     gap: 8px;
     padding: 16px 14px;
     background: var(--green-deep);
     border: 1px solid #b9beb3;
     border-radius: 8px;
   }

   .timeline-card__year {
     margin: 0;
     color: #f7f7a8;
     font-size: 26px;
     font-weight: 700;
     line-height: 1.2;
   }

   .timeline-card__rule {
     width: 40px;
     height: 3px;
     background: #f7f7a8;
   }

   .timeline-card__title {
     margin: 0;
     color: #f7f7a8;
     font-size: 14px;
     font-weight: 600;
     line-height: 1.2;
   }

   .timeline-card__body {
     margin: 0;
     color: var(--white);
     font-size: 12px;
     line-height: 1.25;
   }

   .timeline-card__placeholder {
     display: flex;
     align-items: center;
     justify-content: center;
     height: 90px;
     padding: 8px;
     background: #e1e4de;
     border: 1.5px dashed #8a9186;
     border-radius: 4px;
     color: #2b2f2a;
     font-size: 13px;
   }

   .timeline-card__photo {
     width: 100%;
     height: 90px;
     object-fit: cover;
     border-radius: 4px;
   }
   ```
4. Desktop block (added in T2). Find:
   ```
     .about-intro {
       min-height: 806px;
     }
   }
   ```
   Replace:
   ```
     .about-intro {
       min-height: 806px;
     }

     .about-timeline {
       display: flex;
       flex-direction: column;
       justify-content: center;
       min-height: 512px;
     }

     /* Figma 633:3433 uses a 56px gutter; `.about-page .shell` (64px) comes later
        in this file, so this selector needs the extra class (R4 D14). */
     .about-page .about-timeline .shell {
       padding-inline: 56px;
     }
   }
   ```
5. ≤1080 block, `app/pages.css:1397`–`1400`. Find:
   ```
     .about-intro__row {
       grid-template-columns: 1fr;
       gap: 32px;
     }
   ```
   Replace:
   ```
     .about-intro__row {
       grid-template-columns: 1fr;
       gap: 32px;
     }

     .about-timeline__list {
       grid-template-columns: repeat(3, minmax(0, 1fr));
     }
   ```
6. ≤760 block, `app/pages.css:1450`–`1453`. Find:
   ```
     .about-mission__grid,
     .about-team__grid {
       grid-template-columns: 1fr;
     }
   ```
   Replace:
   ```
     .about-mission__grid,
     .about-team__grid {
       grid-template-columns: 1fr;
     }

     .about-timeline__list {
       grid-template-columns: repeat(2, minmax(0, 1fr));
     }
   ```

**Grunt prompt — "R4 T3 checks":** "R4 serve current commit", then "R4 measure 1440", "R4 measure
1080", "R4 measure 390 docs/evidence/r4/t3/t3-after-about-390.png"; return the outputs unedited.

Test plan:
- 1440 measure: **PASS** for `.about-hero`, `.about-intro`, `.about-timeline`,
  `.about-timeline .about-heading-img`, `.timeline-card` (x 56).
- Headings: `H2: MBG throughout the years` followed by six `H3` lines with the titles in
  `TIMELINE` order. The "[Archive photo]" text is in the page but `aria-hidden`.
- Screenshot check (main session, 1440): six cards in one row of equal width and height; years
  yellow; the 40×3 rule under each year; placeholders 90px, light grey, dashed.
- Photo path check, **before committing T3**: with the Edit tool, change the 1910 entry's
  `photo: null,` to `photo: "/images/about/intro-2.jpg",` and its `photoAlt: "",` to
  `photoAlt: "test",`; run "R4 serve current commit" and screenshot the timeline; the photo must
  fill the 90px slot with radius 4. Then undo both edits with the Edit tool and confirm
  `grep -c 'photo: null' app/about/page.jsx` prints `6` before committing.
- 1080: 3 columns × 2 rows; 390: 2 columns × 3 rows; `overflow past the viewport: none` at all
  three widths.
- **Evidence:** `docs/evidence/r4/t3/t3-figma.json` = the T2 JSON with `"task": "t3"`,
  `"title": "About timeline"`, the T2/T3 code commits as `oldRef`/`newRef`,
  `"figma": "../t2/figma-src/r4-figma-about.jpg"`, and one region:
  ```json
  {
    "title": "Timeline (new section)",
    "new": { "sel": ".about-timeline" },
    "figma": { "rect": [0, 1203, 1440, 512] },
    "oldText": "No timeline.",
    "newText": "Curved title (SVG export) and six cards 1910–2013 with archive-photo placeholders.",
    "figmaText": "633:3433: six #202E13 cards, yellow years and titles, dashed [Archive photo] boxes."
  }
  ```
  then `DATABASE_URL=… FIGMA_CONFIG=docs/evidence/r4/t3/t3-figma.json scripts/evidence/compare.sh <T2 code commit> <T3 code commit> docs/evidence/r4/t3 t3 about=/about`.

Commit: `feat(about): "MBG throughout the years" timeline`

### T4 — "MBG in numbers" and "…Why we exist?"

**Model:** Sonnet 5.5, medium effort.

**Status: ✅ Done** (`9c92db5`).

Files: `app/about/page.jsx`, `app/pages.css`, deleted `public/images/about/mission-title.svg`, new
`docs/evidence/r4/t4/t4-figma.json`, `t4-about-figma.jpg`, `t4-after-about-390.png`.

**Edits:**

1. `app/about/page.jsx` (data after `TIMELINE`). Find:
   ```
   ];

   const TEAM = [
   ```
   Replace:
   ```
   ];

   // "MBG in numbers" (Figma 520:984). The 2013 text drops Figma's repeated
   // "was declared" (docs/redesign/R4-about.md D8).
   const NUMBERS = [
     {
       value: "300 ha",
       label: "Total area of Makiling Botanic Gardens on Mount Makiling's northeastern slope.",
     },
     { value: "1963", label: "The year when MBG was established." },
     {
       value: "2013",
       label: "As part of MFFR, MBG was declared an ASEAN Heritage Park on October 3, 2013.",
     },
     {
       value: "65 km",
       label: "The rough distance from Manila to MBG at Los Baños, Laguna.",
     },
   ];

   const TEAM = [
   ```
2. `app/about/page.jsx` (insert the numbers section between the timeline and the mission, and
   swap the mission heading). Find:
   ```
         <section className="about-mission" aria-labelledby="mission-title">
           <div className="shell">
             <h2
               className="about-mission__title"
               id="mission-title"
               aria-label="Why we exist?"
             >
               {/* Exact Figma vector of the curved heading (frame 300:152). */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src="/images/about/mission-title.svg" alt="" aria-hidden="true" />
             </h2>
   ```
   Replace:
   ```
         <section className="about-numbers" aria-labelledby="numbers-title">
           <div className="shell">
             <h2 className="about-numbers__title" id="numbers-title">
               {/* Figma 646:5510 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                 className="about-heading-img"
                 src="/images/about/titles/numbers.svg"
                 alt="MBG in numbers"
                 width={573}
                 height={89}
               />
             </h2>
             <ul className="about-numbers__list">
               {NUMBERS.map((stat) => (
                 <li className="stat-card" key={stat.value}>
                   <p className="stat-card__value">{stat.value}</p>
                   <p className="stat-card__label">{stat.label}</p>
                 </li>
               ))}
             </ul>
           </div>
         </section>

         <section className="about-mission" aria-labelledby="mission-title">
           <div className="shell">
             <h2 className="about-mission__title" id="mission-title">
               {/* Figma 337:176 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                 className="about-heading-img"
                 src="/images/about/titles/why.svg"
                 alt="Why we exist?"
                 width={505}
                 height={68}
               />
             </h2>
   ```
3. `app/pages.css:519`–`558` (mission base rules). Find:
   ```
   .about-mission {
     height: 423px;
     padding: 10px 0 42px;
     background: var(--green-deep);
   }

   .about-mission .shell {
     display: flex;
     flex-direction: column;
     justify-content: center;
     height: 100%;
   }

   .about-mission__title {
     margin: 0 0 16px;
     color: var(--paper);
     font-family: var(--font-display);
     font-size: clamp(40px, 4.6vw, 60px);
     font-weight: 700;
     letter-spacing: 0.04em;
     text-transform: uppercase;
   }

   /* The frame sets this heading on a curved path; the SVG is the exact Figma
      vector export (626px wide in the 1440 frame). */
   .about-mission__title img {
     display: block;
     width: 626px;
     max-width: 100%;
     height: auto;
   }

   .about-mission__grid {
     display: grid;
     grid-template-columns: repeat(3, minmax(0, 1fr));
     gap: 125px;
     margin: 0;
     padding: 0 13px;
     list-style: none;
   }
   ```
   Replace:
   ```
   /* "MBG in numbers" (Figma 520:980). */
   .about-numbers {
     padding: 5px 0 100px;
   }

   .about-numbers .shell {
     display: flex;
     flex-direction: column;
     gap: 40px;
   }

   .about-numbers__title {
     margin: 0;
   }

   .about-numbers__list {
     display: grid;
     grid-template-columns: repeat(4, minmax(0, 1fr));
     gap: 24px;
     margin: 0;
     padding: 0;
     list-style: none;
   }

   .stat-card {
     display: flex;
     flex-direction: column;
     align-items: center;
     gap: 8px;
     padding: 28px 24px;
     background: #f7f7a8;
     border-radius: 16px;
     text-align: center;
   }

   .stat-card__value {
     margin: 0;
     color: #2c5a36;
     font-size: 44px;
     font-weight: 600;
     line-height: 1.2;
   }

   .stat-card__label {
     margin: 0;
     color: var(--green-deep);
     font-size: 15px;
     line-height: 1.25;
   }

   /* "…Why we exist?" (Figma 300:152): no fill, content right-aligned. */
   .about-mission {
     padding: 10px 0 42px;
   }

   .about-mission .shell {
     display: flex;
     flex-direction: column;
     align-items: flex-end;
     gap: 16px;
   }

   /* The text inside the SVG export ends 14px before the image edge; 18px puts it
      at Figma's x 1344 (R4 D13). */
   .about-mission__title {
     margin: 0 18px 0 0;
   }

   .about-mission__grid {
     display: grid;
     grid-template-columns: repeat(3, minmax(0, 1fr));
     gap: 40px;
     width: 100%;
     margin: 0;
     padding: 0 13px;
     list-style: none;
   }
   ```
4. `app/pages.css:568`–`580` (Flora for the mission numbers and titles). Find:
   ```
   .mission-step__number {
     color: var(--sage);
   ```
   Replace:
   ```
   .mission-step__number {
     color: var(--sage);
     font-family: var(--font-display);
     line-height: 1.2;
   ```
   Then find:
   ```
   .mission-step__title {
     margin: 0;
     color: var(--paper);
   ```
   Replace:
   ```
   .mission-step__title {
     margin: 0;
     color: var(--paper);
     font-family: var(--font-display);
   ```
5. Desktop block. Find:
   ```
     .about-page .about-timeline .shell {
       padding-inline: 56px;
     }
   }
   ```
   Replace:
   ```
     .about-page .about-timeline .shell {
       padding-inline: 56px;
     }

     .about-numbers {
       min-height: 429px;
     }

     /* Figma 520:980 uses an 80px gutter (R4 D14). */
     .about-page .about-numbers .shell {
       padding-inline: 80px;
     }

     .about-mission {
       display: flex;
       flex-direction: column;
       justify-content: center;
       min-height: 423px;
     }

     /* Figma 339:243: a 1288px row, right-aligned, columns 304 / 351 / 304. */
     .about-mission__grid {
       grid-template-columns: 304px 351px 304px;
       gap: 125px;
       width: 1288px;
       max-width: 100%;
     }
   }
   ```
6. ≤1080 block. Find:
   ```
     .about-mission,
     .about-partners,
   ```
   Replace:
   ```
     .about-partners,
   ```
   Then find:
   ```
     .about-mission .shell {
       height: auto;
     }

   ```
   Replace with nothing (empty string). Then find:
   ```
     .about-timeline__list {
       grid-template-columns: repeat(3, minmax(0, 1fr));
     }
   ```
   Replace:
   ```
     .about-timeline__list {
       grid-template-columns: repeat(3, minmax(0, 1fr));
     }

     .about-numbers__list {
       grid-template-columns: repeat(2, minmax(0, 1fr));
     }
   ```
7. ≤760 block. Find:
   ```
     .about-timeline__list {
       grid-template-columns: repeat(2, minmax(0, 1fr));
     }
   ```
   Replace:
   ```
     .about-timeline__list {
       grid-template-columns: repeat(2, minmax(0, 1fr));
     }

     .about-numbers__list {
       grid-template-columns: 1fr;
     }
   ```
8. Delete `public/images/about/mission-title.svg` (`git rm`).

**Grunt prompt — "R4 T4 checks":** `git rm public/images/about/mission-title.svg`;
`grep -rn "mission-title.svg" app/ public/` (expect nothing); then "R4 serve current commit", "R4
measure 1440", "R4 measure 1080", "R4 measure 390 docs/evidence/r4/t4/t4-after-about-390.png";
return the outputs unedited.

Test plan:
- 1440 measure: **PASS** for every row above `.about-team` (hero, intro, timeline, numbers,
  mission, all four heading images except none missing, `.stat-card` x 80).
- Headings: `H2: MBG in numbers`, then `H2: Why we exist?` followed by `H3: Conservation`,
  `H3: Research and education`, `H3: Public access`.
- Screenshot check (1440): four yellow cards in one row, values dark green 44px; the mission
  section shows the forest through it (no solid green band); the three items sit at x 101,
  530 and 1006 (= 88 + 13, + 304 + 125, + 351 + 125) with Flora numbers and titles.
- 1080: stats 2×2, mission 3 columns; 390: stats and mission stacked; no overflow at any width.
- **Evidence:** `t4-figma.json` like T3's (`"task": "t4"`, `"title": "About numbers and why we
  exist"`, T3/T4 code commits, `"figma": "../t2/figma-src/r4-figma-about.jpg"`) with regions:
  ```json
  [
    {
      "title": "MBG in numbers (new section)",
      "new": { "sel": ".about-numbers" },
      "figma": { "rect": [0, 1715, 1440, 429] },
      "oldText": "No numbers section.",
      "newText": "Curved title (SVG export) and four #F7F7A8 stat cards; 2013 copy without the repeated phrase.",
      "figmaText": "520:980: four yellow cards, values Inter Semi Bold 44 #2C5A36."
    },
    {
      "title": "Why we exist?",
      "old": { "sel": ".about-mission" },
      "new": { "sel": ".about-mission" },
      "figma": { "rect": [0, 2144, 1440, 423] },
      "oldText": "Solid green band, old title SVG at the left, numbers and titles in Inter.",
      "newText": "Transparent, title SVG right-aligned, 304/351/304 columns, numbers and titles in Flora.",
      "figmaText": "300:152: no fill, right-aligned title, Flora 36/32 numbers and titles."
    }
  ]
  ```
  then `compare.sh <T3 code commit> <T4 code commit> docs/evidence/r4/t4 t4 about=/about` with
  `DATABASE_URL` and `FIGMA_CONFIG=docs/evidence/r4/t4/t4-figma.json`.

Commit: `feat(about): "MBG in numbers" and restyled "Why we exist?"`

### T5 — Team photo and org chart; remove partners, team cards and garden row

**Model:** Sonnet 5.5, medium effort. Section rewrite plus dead-code and asset cleanup.

**Status: ✅ Done** (`f931fa8`).

Files: `app/about/page.jsx`, `app/pages.css`; deleted `public/images/about/partner-0.svg`,
`partner-1.png`, `partner-2.png`, `team-1.png`, `team-2.png`, `team-3.png`, `team-4.png`,
`garden-1.png`, `garden-2.png`, `garden-3.png`; new `docs/evidence/r4/t5/t5-figma.json`,
`t5-about-figma.jpg`, `t5-after-about-390.png`, `t5-after-about-1080.png`.

**Edits:**

1. `app/about/page.jsx:34`–`55` (the `TEAM` array). Find the whole block from
   `const TEAM = [` through its closing `];` plus the following blank line, i.e.:
   ```
   const TEAM = [
     {
       name: "Ms. Maria Clara Dela Cruz",
       role: "Garden Manager",
       photo: "/images/about/team-1.png",
     },
     {
       name: "Ms. Juliana Montes",
       role: "Head Botanist",
       photo: "/images/about/team-2.png",
     },
     {
       name: "Sir Juan Dela Cruz",
       role: "Education Officer",
       photo: "/images/about/team-3.png",
     },
     {
       name: "Sir Nathan Gonzales",
       role: "Visitor Services",
       photo: "/images/about/team-4.png",
     },
   ];

   ```
   Replace with nothing (empty string).
2. `app/about/page.jsx:135`–`226` (partners, team, garden). Find the text from
   `      <section className="about-partners" aria-labelledby="partners-title">` through the
   `</section>` that closes `about-garden` (base lines 135–226; it ends just before
   `      <SiteFooter />`). Replace with:
   ```
         <section className="about-team" aria-labelledby="team-title">
           <div className="shell">
             <div className="about-team__header">
               <h2 className="about-team__title" id="team-title">
                 Meet the MBG management team
               </h2>
             </div>
             <Image
               className="about-team__photo"
               src="/images/about/team-group.jpg"
               alt="The MBG management team in matching purple shirts on the garden lawn"
               width={1440}
               height={1080}
               sizes="(max-width: 1440px) 100vw, 1286px"
             />
             <div className="about-team__header">
               <h2 className="about-team__title" id="chart-title">
                 Hierarchy of Makiling Association
               </h2>
             </div>
             {/* Opens the full-size chart in a new tab (docs/redesign/R4-about.md D4). */}
             <a
               className="about-team__chart"
               href="/images/about/org-chart.webp"
               target="_blank"
               rel="noopener"
             >
               <Image
                 src="/images/about/org-chart.webp"
                 alt="Organization chart of the Makiling Botanic Gardens and Makiling Forest Reserve offices (opens full size in a new tab)"
                 width={1800}
                 height={1012}
                 sizes="(max-width: 1440px) 100vw, 1286px"
               />
             </a>
           </div>
         </section>

   ```
   (The replacement ends with one blank line, so `<SiteFooter />` keeps its blank line above.)
3. `app/pages.css:589`–`717`. Find the text from `.about-partners {` (base line 589) through the
   closing `}` of `.about-garden__row img` (base line 717). Replace with:
   ```
   /* Team photo and org chart (Figma 300:184). */
   .about-team {
     padding: 0 0 96px;
     background: linear-gradient(
       180deg,
       rgba(32, 46, 19, 0.66) 36%,
       rgba(201, 205, 181, 0) 100%
     );
   }

   .about-team .shell {
     display: flex;
     flex-direction: column;
     align-items: center;
     gap: 80px;
   }

   .about-team__header {
     display: flex;
     align-items: center;
     width: 100%;
     height: 121px;
   }

   .about-team__title {
     margin: 0;
     color: var(--cream);
     font-family: var(--font-display);
     font-size: clamp(28px, 3vw, 40px);
     font-weight: 700;
     line-height: 1.15;
     text-transform: uppercase;
   }

   .about-team__photo {
     display: block;
     width: 100%;
     max-width: 1286px;
     height: 480px;
     object-fit: cover;
     border-radius: 24px;
   }

   .about-team__chart {
     display: block;
     width: 100%;
     max-width: 1286px;
     cursor: zoom-in;
   }

   .about-team__chart img {
     display: block;
     width: 100%;
     height: auto;
   }

   .about-team__chart:focus-visible {
     outline: 2px solid var(--cream);
     outline-offset: 4px;
   }
   ```
   Note: this text range sits **after** the desktop block from T2–T4 (which follows
   `.mission-step__body`). That is intended; the desktop rules set different properties.
4. Desktop block. Find:
   ```
     .about-mission__grid {
       grid-template-columns: 304px 351px 304px;
       gap: 125px;
       width: 1288px;
       max-width: 100%;
     }
   }
   ```
   Replace:
   ```
     .about-mission__grid {
       grid-template-columns: 304px 351px 304px;
       gap: 125px;
       width: 1288px;
       max-width: 100%;
     }

     .about-team {
       display: flex;
       flex-direction: column;
       justify-content: center;
       min-height: 1917px;
     }
   }
   ```
5. ≤1080 block. Find:
   ```
     .about-partners,
     .about-team {
       height: auto;
     }

   ```
   Replace with nothing. Then find:
   ```
     .about-team__grid {
       grid-template-columns: repeat(2, minmax(0, 1fr));
     }

     .about-garden__row img {
       width: 100%;
       height: auto;
       aspect-ratio: 375 / 597;
     }
   ```
   Replace:
   ```
     .about-team .shell {
       gap: 48px;
     }

     .about-team__photo {
       height: auto;
       aspect-ratio: 1286 / 480;
     }
   ```
   (`.about-team__header { height: auto; }` at base 1413–1415 stays.)
6. ≤760 block. Find:
   ```
     .about-mission__grid,
     .about-team__grid {
       grid-template-columns: 1fr;
     }
   ```
   Replace:
   ```
     .about-mission__grid {
       grid-template-columns: 1fr;
     }

     .about-team__photo {
       aspect-ratio: 4 / 3;
     }
   ```
   Then find:
   ```
     .about-intro__media,
     .about-garden__row {
       display: grid;
   ```
   Replace:
   ```
     .about-intro__media {
       display: grid;
   ```
   Then find (and replace with nothing, including the blank line after it):
   ```
     .about-garden__row img {
       width: 100%;
       height: auto;
       aspect-ratio: 375 / 597;
     }

   ```
7. `git rm` the ten image files listed under Files.

**Grunt prompt — "R4 T5 checks":**

> 1. `git rm public/images/about/partner-0.svg public/images/about/partner-1.png public/images/about/partner-2.png public/images/about/team-1.png public/images/about/team-2.png public/images/about/team-3.png public/images/about/team-4.png public/images/about/garden-1.png public/images/about/garden-2.png public/images/about/garden-3.png`
> 2. `grep -rnE "partner-|team-[1-4]|garden-[1-3]|about-partners|about-garden|team-card|about-team__grid|TEAM\b" app/ lib/ public/ --include='*.js*' --include='*.css'`
>    and report every hit (expected: none).
> 3. `ls public/images/about public/images/about/titles` (expected: intro-1.jpg, intro-2.jpg,
>    org-chart.webp, team-group.jpg, titles/{hero,numbers,timeline,why}.svg).
> 4. "R4 serve current commit", "R4 measure 1440", "R4 measure 1080
>    docs/evidence/r4/t5/t5-after-about-1080.png", "R4 measure 390
>    docs/evidence/r4/t5/t5-after-about-390.png"; return the outputs unedited.
> 5. `curl -sI http://127.0.0.1:3001/images/about/org-chart.webp | head -3` (expect 200,
>    `content-type: image/webp`).

Test plan:
- 1440 measure: **every row PASS**; page height 5119 ± 40 (R0 footer deviation 9).
- Headings, in order: `H1: Want to know about MBG?`, `H2: Crafting a living museum from a
  forestry teaching plot`, `H2: MBG throughout the years`, six `H3`, `H2: MBG in numbers`,
  `H2: Why we exist?`, three `H3`, `H2: Meet the MBG management team`, `H2: Hierarchy of Makiling
  Association`.
- Images list: no `partner-`, `team-1…4`, `garden-` paths; every image `ok=true`.
- Org chart: Playwright (grunt) clicks `.about-team__chart` and reports the new page's URL
  (`/images/about/org-chart.webp`) and that the original page is still on `/about`; Tab focus
  reaches the link (cream ring visible in a screenshot `docs/evidence/r4/t5/t5-chart-focus.png`).
- 1080: photo keeps the 1286:480 ratio; 390: photo 4:3, chart scales to the width; no overflow.
- **Evidence:** `t5-figma.json` (`"task": "t5"`, `"title": "About team photo and org chart"`,
  T4/T5 code commits, `"figma": "../t2/figma-src/r4-figma-about.jpg"`) with regions:
  ```json
  [
    {
      "title": "Team photo + org chart",
      "old": { "sel": ".about-team" },
      "new": { "sel": ".about-team" },
      "figma": { "rect": [0, 2567, 1440, 1917] },
      "oldText": "Four stand-in team cards.",
      "newText": "Group photo 1286x480 and the org chart (link to full size).",
      "figmaText": "300:184: two Flora 40 headers, photo 519:971, chart 530:434."
    },
    {
      "title": "Removed: partners",
      "old": { "sel": ".about-partners" },
      "oldText": "Three partner logos.",
      "newText": "Removed (not in RESULT).",
      "figmaText": "Not in the frame."
    },
    {
      "title": "Removed: Our garden",
      "old": { "sel": ".about-garden" },
      "oldText": "Three garden photos.",
      "newText": "Removed (not in RESULT).",
      "figmaText": "Not in the frame."
    }
  ]
  ```
  then `compare.sh <T4 code commit> <T5 code commit> docs/evidence/r4/t5 t5 about=/about` with
  `DATABASE_URL` and `FIGMA_CONFIG=docs/evidence/r4/t5/t5-figma.json`.
- After this task, `app/about/page.jsx` must equal Appendix A exactly (main session: compare
  the file with the appendix block; any difference is an error to fix or report). Check the About
  CSS against the rule inventory in Appendix B (every listed rule present with those
  declarations, no removed rule left).

Commit: `feat(about): team group photo and org chart; drop partners, team cards and garden row`

### T6 — Audit, docs, evidence, PR

**Model:** Opus 5.5, high effort to run the audit and fix or triage its findings; grunt runs the
evidence, the build and the upload.

**Status: ✅ Done** (fix `927433f`; evidence in `docs/evidence/r4/t6/`; [PR #24](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/24), the draft PR opened with the plan, updated instead of a new one).

**Audit result (2026-12-06):** 6 MATCH, 6 ACCEPTED (deviations 1–6, D13), 4 MISMATCH and 3
PARTIAL, all fixed in `927433f`:

- In Figma's auto layout a curved title (TEXT_PATH) takes up more height than its SVG export
  (timeline ≈96 vs 71, numbers ≈119 vs 89, mission group 94.26 vs 68), so the content below sat
  high (timeline cards ≈12px, stat cards ≈30px, mission items ≈15px). At ≥1081 the title images
  get padding to that box (`14px 0 11px`, `15px 0`, `13px 0`) and the numbers bottom padding
  becomes 91px so the section stays 429. Checked on Figma | live crops: cards within ≈2px,
  mission items within ≈3px.
- Mission numbers get Figma's 1px black stroke (`-webkit-text-stroke: 2px` under the fill).
- Timeline body, stat label and mission number use `line-height: normal` (Figma auto).
- The measure script's numbers heading expectation was the planner's estimate (y 1720); with
  the title box fixed it lands at 1735, where Figma's text is, so the expected value is now 1735.

Files: `docs/REDESIGN_PLAN.md`, this file, new `docs/evidence/r4/t6/t6-figma.json`,
`t6-about-figma.jpg`, `t6-org-chart-tab.png`; plus `app/about/page.jsx` / `app/pages.css` only
for audit fixes.

1. **Audit.** Run the `figma-fidelity` agent with this prompt:
   > Audit `/about` (code: `app/about/page.jsx`, the About rules in `app/pages.css`) against the
   > RESULT About frame `550:772` (file `rMr6PAgg6ZPWsDdQwbPGgk`). Scope: everything between the
   > nav and the footer (nav, footer and backdrop are R0 and out of scope). The milestone plan is
   > `docs/redesign/R4-about.md`: its node map is the spec, and its *Intended deviations* 1–6 and
   > Decisions D2–D14 are accepted, not mismatches. Report MATCH / MISMATCH / PARTIAL / ACCEPTED
   > per section with file:line.
2. Fix each `MISMATCH`/`PARTIAL` (re-run "R4 serve current commit" and "R4 measure 1440" after
   fixes; every row must still PASS), or record it as a new accepted deviation (numbered 7+) in
   this file's node map with its reason. Commit fixes as `fix(about): <what> (R4 audit)`.
3. **Evidence.** `t6-figma.json` with `"task": "t6"`, `"title": "R4 About, whole milestone"`,
   `"oldRef": "b699c5b"`, `"newRef": "<last code commit>"`,
   `"figma": "../t2/figma-src/r4-figma-about.jpg"`, and the regions of T2 (hero, intro), T3
   (timeline), T4 (numbers, why) and T5 (team, removed partners, removed garden) copied as
   written there. Grunt runs
   `DATABASE_URL=… FIGMA_CONFIG=docs/evidence/r4/t6/t6-figma.json scripts/evidence/compare.sh b699c5b <last code commit> docs/evidence/r4/t6 t6 about=/about`,
   and screenshots the opened org-chart tab at 1440 into `docs/evidence/r4/t6/t6-org-chart-tab.png`.
4. **`docs/REDESIGN_PLAN.md`** (exact edits):
   - R4 checklist: the four `- [ ]` lines under `### R4 — About` become `- [x]`.
   - Progress table row. The plan's approval commit set it to
     `| R4 | About | \`feat/about-redesign\` | [R4-about.md](redesign/R4-about.md) | In progress | |`;
     find that exact row and set it to
     `| R4 | About | \`feat/about-redesign\` | [R4-about.md](redesign/R4-about.md) | In PR #<n> | [#<n>](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/<n>) |`.
   - *Heading font* row: after "…so it can be swapped in one change." insert " The four About
     curved headings are Figma SVG exports with the glyphs outlined (R4 D5); a swap re-exports
     `public/images/about/titles/*.svg`."
   - Ship checklist: `- [ ] ITC Flora license decision revisited (license or swap)` →
     `- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About title SVGs, R4 D5)`.
   - *Open items*: replace the bullet text "Timeline archive photos, team group photo and org
     chart originals; Do/Don't text; FAQ answers." with "Timeline archive photos (six
     placeholders on `/about`); originals of the team photo and org chart (Figma copies ship
     since R4); org chart typos to confirm (\"GENETAL ADMINISTRATIVE\", \"BOTANIC GARDESNS\");
     Do/Don't text; FAQ answers."
   - *Accepted deviations*: after the R0 list, add
     `**R4** ([R4-about.md](redesign/R4-about.md), *Figma node map* → *Intended deviations*):`
     and the numbered deviations 1–6 (plus any from step 2), one line each, worded as in this
     file.
5. `npm run build` passes (grunt; report the last 15 lines).
6. Push and open the PR (grunt runs the commands; the main session writes the body):
   - `git push -u origin feat/about-redesign`
   - `gh pr create --base feat/redesign --head feat/about-redesign --title "feat(r4): About page to the RESULT design" --body-file <file>`
     (body below, with `<n>` filled after creation via `gh pr edit`), then
     `gh release create pr-<n>-evidence docs/evidence/r4/*/*.png docs/evidence/r4/*/*.jpg --prerelease --target feat/about-redesign --title "PR #<n> evidence (R4)" --notes "Screenshots for PR #<n>."`
     and `gh pr edit <n> --body-file <file>` with the image URLs
     `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file name>`.
   - Body sections (same shape as PR #23): `## What and why` (the four deliverables, D2–D5 in one
     line each), `## Test steps` (the milestone test plan below, as numbered steps a person can
     follow on `npm run build && npm start`), `## Test evidence` with
     `**Automated / command output**` (build tail, the final 1440 measure output, the audit
     summary) and `### Old | New | Figma` (`t6-about-figma.jpg` inline, then `t2`–`t5` inline in a
     `<details>` block), then the 1080/390 shots and `t6-org-chart-tab.png`. **No AI attribution
     line.** Do not merge.
7. Update this file: Progress rows, every Status line, and the PR link; commit
   `docs(redesign): R4 docs, accepted deviations and evidence [skip deploy]`; push.

Test plan: the PR page renders every image inline; the `docs/REDESIGN_PLAN.md` diff shows the four
ticks, the R4 row, the two Flora notes, the updated open item and the R4 deviations.

## Test plan (milestone)

1. Every task's test plan, in order, on the production server (*Test environment*).
2. `/about` at 1440: the measuring script reports PASS on every row, page height 5119 ± 40.
3. `/about` at 1080 and 390: stacking per D12, `overflow past the viewport: none`, no clipped text
   (screenshots checked by the main session).
4. Accessibility: the heading order listed in T5; every image has the alt from this plan; the
   chart link is reachable with Tab and opens in a new tab with Enter.
5. States: org chart hover shows the zoom-in cursor; focus ring cream; Book Now still uses
   `booking_url` (set it in `/admin/settings`, reload `/about`, the button opens it in a new tab;
   clear it, the button goes to `/faq`).
6. Regression: `/`, `/species`, `/faq`, `/map`, `/map2` at 1440 look as before (they use no
   `about-*`, `timeline-*`, `stat-card` class; grunt greps `app/` to confirm).
7. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding fixed
   or recorded, and the Old | New | Figma images plus the 1080/390 shots inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| ITC Flora unlicensed for web use | REDESIGN_PLAN Risks (accepted) | Live text unchanged. The four title SVGs carry outlined Flora glyphs, so a swap must re-export them: recorded in the *Heading font* decision and the Ship item | T6 step 4 |
| Text-in-image headings are not selectable or translatable | New (D5, owner-chosen) | `alt` gives each heading its accessible name; the measure script lists headings by name | T2–T5 headings checks |
| Visible "[Archive photo]" placeholders look unfinished | New (D2, owner-chosen) | Production sees nothing until Ship (deploy rule); open item for MBG; a photo is a one-line data change (path tested in T3) | T3 photo check, T6 step 4 |
| Org chart shows real staff names and design typos | New (D3) | MBG's own content; typos listed as an open item | T6 step 4 |
| Page weight (images ship unoptimized) | New (`next.config.mjs:5`) | Sizes fixed in D9 (≈1.1 MB new, 1.2 MB of old About images deleted); only intro-1 keeps `priority` | T1 size check |
| Fixed Figma heights clip on narrow screens | New | `min-height` only at ≥1081 (D11) | T2–T5 1080/390 measures |
| `.about-page .shell` silently overrides the new gutters | New (found in planning) | Extra class on the two overrides (D14); measure checks `.timeline-card` x 56 and `.stat-card` x 80 | T3, T4 |
| Browser-default margins on new `h2`/`h3`/`p`/lists shift the layout | New (no global reset, grunt) | Every new rule sets `margin: 0` (lists `padding: 0`); measure checks positions | T3–T5 |
| A find text no longer matches (an earlier edit changed it) | New | Tasks run in order; finds are unique text; the plan says stop and report | every task |
| Measured title offsets (hero 177, mission 18) off by a few px | New (D13) | ±8px tolerance in the measure; the Figma overlay shows drift; the audit decides | T2, T4, T6 |
| A stray dev server or another project's DB answers the tests | Vault trap | Tests use only `next start` on 127.0.0.1:3001 and the `r4-pg` container on 5433 | Test environment |
| Re-placing places / 3D map performance | REDESIGN_PLAN Risks | Not touched by R4 (R1) | — |

## Traceability

| R4 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| Curved hero title + intro with 2 photos | T1, T2 | `t2-about-figma.jpg`; measure PASS for hero/intro rows; audit findings resolved; build pass |
| "MBG throughout the years" timeline (6 entries) | T3 | `t3-about-figma.jpg`; `t3-after-about-390.png`; measure PASS for timeline rows |
| "MBG in numbers" (4 stats) + "…why we exist?" (3 items) | T4 | `t4-about-figma.jpg`; `t4-after-about-390.png`; measure PASS for numbers/mission rows |
| Team group photo + org chart image; partners section, team cards and "Our garden" row removed | T1, T5 | `t5-about-figma.jpg` (removed regions boxed on Old); grunt grep empty; `t6-org-chart-tab.png`; measure PASS for all rows; build pass |

## Open questions

- **For MBG (not blocking):** the six timeline archive photos; originals of the team photo and
  org chart; the org chart typos ("GENETAL ADMINISTRATIVE", "BOTANIC GARDESNS").
- **For the owner:** none beyond plan approval. Answers are in D2–D5 (2026-12-06).

## Appendix A — `app/about/page.jsx` after T5

```jsx
import Image from "next/image";

import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All About MBG — Makiling Botanic Gardens",
  description:
    "The story of Makiling Botanic Gardens: its history, its numbers, why it exists and the team behind it.",
};

const MISSION = [
  {
    number: "01",
    title: "Conservation",
    body: "Protecting native and endangered species through cultivation.",
  },
  {
    number: "02",
    title: "Research and education",
    body: "Supporting students, researchers and visiting schools.",
  },
  {
    number: "03",
    title: "Public access",
    body: "Opening the gardens for learning, recreation and reflection.",
  },
];

// "MBG throughout the years" (Figma 633:3433). `photo` stays null until MBG sends the
// archive photos (docs/redesign/R4-about.md D2); then set photo to
// "/images/about/timeline/<year>.jpg" and photoAlt to a description of the photo.
const TIMELINE = [
  {
    year: "1910",
    title: "Forest reserve established",
    body: "Makiling Forest Reserve is set aside.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1920",
    title: "National Botanic Gardens",
    body: "Declared a field laboratory for the Forestry School.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1960",
    title: "Transfer to UP",
    body: "Administration moves to the University of the Philippines.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1963",
    title: "RA 3523",
    body: "Public education on forestry becomes the reserve's purpose.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1987",
    title: "Brief NAPOCOR period",
    body: "Jurisdiction shifts, then returns to UPLB-CFNR.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "2013",
    title: "ASEAN Heritage Park",
    body: "Named the 33rd ASEAN Heritage Park.",
    photo: null,
    photoAlt: "",
  },
];

// "MBG in numbers" (Figma 520:984). The 2013 text drops Figma's repeated
// "was declared" (docs/redesign/R4-about.md D8).
const NUMBERS = [
  {
    value: "300 ha",
    label: "Total area of Makiling Botanic Gardens on Mount Makiling's northeastern slope.",
  },
  { value: "1963", label: "The year when MBG was established." },
  {
    value: "2013",
    label: "As part of MFFR, MBG was declared an ASEAN Heritage Park on October 3, 2013.",
  },
  {
    value: "65 km",
    label: "The rough distance from Manila to MBG at Los Baños, Laguna.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="page about-page page--forest">
      <ForestBackdrop variant="about" src="/images/forest-full.webp" />
      <SiteNav active="/about" bookingUrl={settings.booking_url} />

      <section className="about-hero" aria-labelledby="about-title">
        <div className="shell">
          <h1 className="about-hero__title" id="about-title">
            {/* Figma 572:918 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/hero.svg"
              alt="Want to know about MBG?"
              width={856}
              height={95}
            />
          </h1>
        </div>
      </section>

      <section className="about-intro" aria-labelledby="intro-title">
        <div className="shell">
          <div className="about-intro__row">
            <h2 className="about-intro__title" id="intro-title">
              Crafting a living museum from a forestry teaching plot
            </h2>
            <div className="about-intro__body">
              <p>
                Makiling Botanic Gardens began as a small teaching and research
                plot under UP Los Baños and has grown into a living collection of
                native and endemic Philippine flora.
              </p>
              <p>
                Today it serves as a conservation site, an outdoor classroom and
                an open space for the community.
              </p>
            </div>
          </div>

          <div className="about-intro__media">
            <Image
              src="/images/about/intro-1.jpg"
              alt="Red berries on a shrub in the MBG collection"
              width={2000}
              height={1333}
              sizes="(max-width: 1080px) 100vw, 50vw"
              priority
            />
            <Image
              src="/images/about/intro-2.jpg"
              alt="White flower clusters among dark leaves at MBG"
              width={2000}
              height={1333}
              sizes="(max-width: 1080px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="about-timeline" aria-labelledby="timeline-title">
        <div className="shell">
          <h2 className="about-timeline__title" id="timeline-title">
            {/* Figma 646:5507 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/timeline.svg"
              alt="MBG throughout the years"
              width={863}
              height={71}
            />
          </h2>
          <ol className="about-timeline__list">
            {TIMELINE.map((entry) => (
              <li className="timeline-card" key={entry.year}>
                <p className="timeline-card__year">{entry.year}</p>
                <span className="timeline-card__rule" aria-hidden="true" />
                <h3 className="timeline-card__title">{entry.title}</h3>
                <p className="timeline-card__body">{entry.body}</p>
                {entry.photo ? (
                  <Image
                    className="timeline-card__photo"
                    src={entry.photo}
                    alt={entry.photoAlt}
                    width={400}
                    height={180}
                    sizes="(max-width: 760px) 50vw, 220px"
                  />
                ) : (
                  <div className="timeline-card__placeholder" aria-hidden="true">
                    [Archive photo]
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-numbers" aria-labelledby="numbers-title">
        <div className="shell">
          <h2 className="about-numbers__title" id="numbers-title">
            {/* Figma 646:5510 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/numbers.svg"
              alt="MBG in numbers"
              width={573}
              height={89}
            />
          </h2>
          <ul className="about-numbers__list">
            {NUMBERS.map((stat) => (
              <li className="stat-card" key={stat.value}>
                <p className="stat-card__value">{stat.value}</p>
                <p className="stat-card__label">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-mission" aria-labelledby="mission-title">
        <div className="shell">
          <h2 className="about-mission__title" id="mission-title">
            {/* Figma 337:176 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/why.svg"
              alt="Why we exist?"
              width={505}
              height={68}
            />
          </h2>
          <ol className="about-mission__grid">
            {MISSION.map((item) => (
              <li className="mission-step" key={item.number}>
                <span className="mission-step__number">{item.number}</span>
                <h3 className="mission-step__title">{item.title}</h3>
                <p className="mission-step__body">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-team" aria-labelledby="team-title">
        <div className="shell">
          <div className="about-team__header">
            <h2 className="about-team__title" id="team-title">
              Meet the MBG management team
            </h2>
          </div>
          <Image
            className="about-team__photo"
            src="/images/about/team-group.jpg"
            alt="The MBG management team in matching purple shirts on the garden lawn"
            width={1440}
            height={1080}
            sizes="(max-width: 1440px) 100vw, 1286px"
          />
          <div className="about-team__header">
            <h2 className="about-team__title" id="chart-title">
              Hierarchy of Makiling Association
            </h2>
          </div>
          {/* Opens the full-size chart in a new tab (docs/redesign/R4-about.md D4). */}
          <a
            className="about-team__chart"
            href="/images/about/org-chart.webp"
            target="_blank"
            rel="noopener"
          >
            <Image
              src="/images/about/org-chart.webp"
              alt="Organization chart of the Makiling Botanic Gardens and Makiling Forest Reserve offices (opens full size in a new tab)"
              width={1800}
              height={1012}
              sizes="(max-width: 1440px) 100vw, 1286px"
            />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
```

## Appendix B — About CSS in `app/pages.css` after T5 (rule inventory)

This is a checklist of the final rules, not a byte-exact copy: the exact text of every rule is in
the task edits. Base rules, in file order, from `.about-page` to the end of the About block (the unchanged rules
`.about-page`, `.about-intro__row`, `.about-intro__body`, `.about-intro__body p`,
`.about-intro__media`, `.mission-step` and `.mission-step__body` are listed by name only):

```css
.about-page { /* unchanged, base 437–441 */ }

/* Figma 300:135: 131px top padding plus the centring of the 47.6px text-path box.
   The SVG export is 95px tall, so the offset is fixed (R4 D13), not centred. */
.about-hero {
  padding-top: 177px;
}

.about-hero__title {
  margin: 0;
}

/* Curved headings are Figma SVG exports inside the heading element (R4 D5). */
.about-heading-img {
  display: block;
  max-width: 100%;
  height: auto;
}

.about-intro {
  padding: 96px 0;
  background: linear-gradient(
    180deg,
    rgba(103, 148, 61, 0) 0%,
    rgba(32, 46, 19, 0.78) 60%
  );
}

.about-intro__row { /* unchanged */ }

.about-intro__title {
  margin: 0;
  color: var(--white);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 700;
  line-height: 1.15;
  text-transform: uppercase;
}

.about-intro__body { /* unchanged */ }
.about-intro__body p { /* unchanged */ }
.about-intro__media { /* unchanged */ }
.about-intro__media img { /* unchanged: 100% × 380, cover, radius 10 */ }

/* "MBG throughout the years" … (all T3 edit 3 rules, as written there) */

/* "MBG in numbers" … (all T4 edit 3 rules, as written there, then the mission rules) */

.mission-step { /* unchanged */ }

.mission-step__number {
  color: var(--sage);
  font-family: var(--font-display);
  line-height: 1.2;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.mission-step__title {
  margin: 0;
  color: var(--paper);
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
}

.mission-step__body { /* unchanged */ }

/* Figma frame heights (550:772) at desktop only; below 1081 sections size to
   their content (R4 D11). */
@media (min-width: 1081px) {
  .about-hero { min-height: 279px; }
  .about-intro { min-height: 806px; }
  .about-timeline { display: flex; flex-direction: column; justify-content: center; min-height: 512px; }
  .about-page .about-timeline .shell { padding-inline: 56px; }
  .about-numbers { min-height: 429px; }
  .about-page .about-numbers .shell { padding-inline: 80px; }
  .about-mission { display: flex; flex-direction: column; justify-content: center; min-height: 423px; }
  .about-mission__grid { grid-template-columns: 304px 351px 304px; gap: 125px; width: 1288px; max-width: 100%; }
  .about-team { display: flex; flex-direction: column; justify-content: center; min-height: 1917px; }
}
/* (In the file each rule is written out one declaration per line, with the comments from
   T3 edit 4 and T4 edit 5.) */

/* Team photo and org chart … (all T5 edit 3 rules, as written there) */
```

About rules inside `@media (max-width: 1080px)` after T5, in order:
`.about-intro__row { grid-template-columns: 1fr; gap: 32px; }`,
`.about-timeline__list { grid-template-columns: repeat(3, minmax(0, 1fr)); }`,
`.about-numbers__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }`,
`.about-team__header { height: auto; }`,
`.about-team .shell { gap: 48px; }`,
`.about-team__photo { height: auto; aspect-ratio: 1286 / 480; }`.
No `height: auto` group rule, no `.about-mission .shell`, no `.about-team__grid`, no
`.about-garden__row img`.

About rules inside `@media (max-width: 760px)` (base 1428–1480) after T5, in order:
`.about-mission__grid { grid-template-columns: 1fr; }`,
`.about-team__photo { aspect-ratio: 4 / 3; }`,
`.about-timeline__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }`,
`.about-numbers__list { grid-template-columns: 1fr; }`,
`.about-hero { padding-top: 48px; }`,
`.about-intro__media { display: grid; grid-template-columns: 1fr; gap: 16px; }`,
`.about-intro__media img { height: auto; aspect-ratio: 4096 / 2731; }`.

Unchanged: `.about-page .shell`, `.about-page .nav__inner` and their ≤760 block
(`pages.css:2240`–`2259`); `.forest-backdrop--about` in `app/globals.css`.
