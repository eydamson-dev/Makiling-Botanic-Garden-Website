# R3 — Landing (detailed plan)

Status: **approved by the owner** (2026-12-06). T1–T4 done (`1814003`, `246c914`, `d319c1f`, `638d522`); [PR #26](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/26) ready for review into `feat/redesign`.

## Header

- **Delivers:** the Landing page (`/`) rebuilt to the RESULT frame `550:770`:
  1. hero: Figma's SVG title "EXPLORE THE MAKILING BOTANIC GARDENS", Figma's lede, the two
     centred buttons (Explore the Map → `/map2`, Meet a Plant → `/species`), and the faint green
     wash `271:430` (closes R0 accepted deviation 8);
  2. "find your way…" section: the dark ground with its wavy edge (`272:511`), the two waves and
     the two script captions at their Figma positions, and the **interim Figma map picture**
     (`I550:770;530:409`, with its drop shadow) linking to `/map2` until R1;
  3. "Get to know our featured plants" photo band, title only (the "See all species" button goes);
  4. "Simple steps to plan your visit" (4 steps, Figma copy), the visitor photo, Figma's footer
     wave and the 480px Landing footer;
  5. clean-up: the unused `CurvedTitle` component and its CSS, and the two Landing images
     nothing uses any more (`garden-map.jpg`, `plant-band.jpg`).
- **Dependencies:** R0 Foundation (nav, footer, `ForestBackdrop`, ITC Flora): **merged** as
  `62e6944` (PR #23). R4 and R5 are merged too (`ae5cf22`, `95a099f`); R3 uses their SVG-title
  pattern only. R5's row is already *Merged* (`46107a1`). Nothing else: R3 has no data change.
- **Branch:** `feat/landing-redesign`, cut from `origin/feat/redesign` at **`46107a1`**.
  **PR target:** `feat/redesign`, never `main`.
- **Base commit for every `file:line` and every find text below:** `46107a1`. Grunt inventoried
  the referenced files at that commit (2026-12-06).
- **Dry run (2026-12-06):** T1–T3's code and assets were built in a throwaway worktree at
  `46107a1` (three local commits), with Appendices A–H exactly as printed here: every script
  anchor matched once; `npm run build` passed; at 1440 all 22 `measure` rows and the page height
  PASSed (5553 = Figma); no horizontal scroll or overflow at 1440, 1280, 1200, 1199, 1080, 760 and
  390; `states` 9/9 PASS; `/about`, `/faq`, `/species` and `/map2` at 1440 were pixel-identical
  to the baseline (0 px differ); `compare.sh` with Appendix G wrote the Old | New | Figma image;
  whole-page RMSE against the Figma render 7.2% (photo compression and texture noise). The
  `figma-fidelity` audit prompt (T4 step 1) was run once on the dry run: 36 MATCH, 9 ACCEPTED,
  2 MISMATCH, 2 PARTIAL, 1 UNKNOWN. The two mismatches (layer order, D18) and one partial (footer
  1px high, D13) are fixed in Appendix B and re-measured; the other partial (captions not read
  aloud) is intended deviation 7; the unknown (visitor photo source) was checked (D9). The real
  audit should report none of them. The grunt prompts themselves were not replayed word for
  word; their commands and expected outputs are the dry run's.
- **Read first (build session):** `AGENTS.md`, the vault project note's Traps and Handoff,
  `docs/REDESIGN_PLAN.md` (Decisions, R3 checklist, Risks, Accepted deviations) and this file.

## How to follow this plan (build session rules)

1. **Do the tasks in order, T1 → T4.** Each task starts from the previous task's commit and
   ends when every box under its **Done when** is ticked.
2. **Code edits are exact.** There are three kinds, and nothing else:
   - **Whole file** (Appendix A, `app/page.jsx`): replace the file's content with the appendix,
     using the Write tool.
   - **Find → replace pairs** (T4.x, T4P.x, A.x): use the Edit tool with `old_string` = the Find
     block and `new_string` = the Replace block.
   - **The CSS script** (Appendix C with the block in Appendix B), run by grunt; it checks its
     own anchors.

   Line numbers ("line N at `46107a1`") only help you find the text; the Find block is what
   counts. **If a Find block or a script anchor does not match exactly once, stop and report it
   to the owner. Do not improvise another edit.**
3. **Copy is exact.** All visible text is in Appendix A. Do not retype it from Figma. Straight
   apostrophes (`'`) everywhere.
4. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) does the mechanical steps: image
   encoding, greps, the `r3.sh` commands (build, serve, measure, states, regress, compare),
   `git status`/`git log` checks and the release upload. Each task's **Grunt** block is the prompt
   to give it, word for word, after this fixed first line: *"R3 Landing build
   (docs/redesign/R3-landing.md). The app under test runs on 127.0.0.1:3001 and the test database
   `r3-pg` on 127.0.0.1:5433, on purpose; the main session started the database. Run only what
   this prompt says, one command at a time in the order given (never in parallel), and return
   outputs unedited."* Grunt has no Figma MCP tools, and its own rules forbid Docker,
   `npm run db:migrate` and `npm run db:seed`, so those steps are marked **(main)** and run by the
   main session. The main session also makes every code edit, writes the evidence JSON and every
   `.md` file except the command-output files grunt writes (`t1-assets-compare.md`,
   `t2-states.md`, `t3-cleanup-compare.md`), and judges screenshots and audit findings.
5. **Every test command goes through `r3.sh`** (Appendix F, see *Quick reference*). Each Bash
   call starts a new shell, so an `export` never reaches the next call; `r3.sh` sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` itself. Without it, `next build` and
   `next start` would load `.env.local`, which points at another database (vault trap).
6. **Never** run `npm run dev`, and never use port 3000 or Postgres port 5432 (another project's
   `kayna-postgres`). The app under test runs on `127.0.0.1:3001` (`r3.sh serve`); the test
   database is the `r3-pg` container on `127.0.0.1:5433`. **Never stop a server with
   `pkill -f <pattern>`:** in planning, a pattern matched the calling shell's own command line and
   killed it. `r3.sh stop` kills only the process group it started (D16).
7. **Commits:** the subjects given in each task, Conventional Commits. **No `Co-Authored-By` or
   any other AI attribution line** (owner preference; it overrides tool defaults). Docs-only
   commits end with `[skip deploy]`. Stage only the files the task lists; check
   `git status --short` before every commit. Do not push before T4.
8. **After each task:** right after the code commit, write its short hash into this file's
   Progress row; then make the docs commit `docs(redesign): R3 T<k> done [skip deploy]` with the
   task's evidence files and this file (Progress row, the task's **Status** line with a one-line
   outcome). When a later step asks for "the T<k> code commit", read it from the Progress row, or
   run `git log -1 --format=%h --grep='<that task's commit subject>' --fixed-strings`.

## Quick reference

**Helper:** `bash node_modules/.cache/r3/r3.sh <command>` (Appendix F; created in T1 by "R3
helpers"). Run it from the repo root.

| Command | Who | What it does |
|---------|-----|--------------|
| `db-up` | **main** | Start `r3-pg` (127.0.0.1:5433), migrate, seed (admin `admin@example.test` / `r3-test-pass`) |
| `db-down` | **main** | Stop `r3-pg` (T4, last step) |
| `serve` | grunt | Stop its own :3001 server, `npm run build` (prints the last 15 lines), start `next start` on 127.0.0.1:3001; ends with `serving <hash> on http://127.0.0.1:3001` (`<hash>` is HEAD, followed by ` + uncommitted changes` when the working tree has edits, which the build includes). Prints `STOP` if something else holds :3001 |
| `stop` | grunt | Stop the :3001 server `serve` started (process group from `server.pid`) |
| `measure <width> [<png>\|-] [<path>]` | grunt | Layout check (Appendix D) of `<path>` (default `/`); `<png>` saves a full-page shot, `-` none |
| `states` | grunt | Link, hover, focus-ring and click-through checks on `/` at 1440 (Appendix E); one `PASS`/`FAIL` line each |
| `regress <prefix>` | grunt | `measure 1440` of `/about`, `/faq`, `/species`, `/map2`: prints height, scroll and overflow lines and saves `<prefix>-<page>-1440.png` |
| `compare <old> <new> <dir> <task> [<figma-json>]` | grunt | `scripts/evidence/compare.sh` for `/` (servers on :3011/:3012) |

**Stop and report to the owner** when: a Find block or anchor matches 0 or 2+ times; `serve`
prints `STOP` or the build fails; a `measure` row prints `FAIL` at 1440 after T2 (fix only what the
plan's own rules explain, otherwise report); `states` prints a `FAIL`; a `regress` height differs
from T1's; `git status --short` shows a file the task does not list.

## Progress

✅ done · 🟡 in progress · ⬜ not started. Evidence goes in `docs/evidence/r3/t<k>/`
(`AGENTS.md` → *Git workflow*); the pre-R3 shots go in `docs/evidence/r3/baseline/`. **Model** is
the recommended Claude model and effort for the build session.

| Task | Model | Status | Code commit | Outcome |
|------|-------|--------|-------------|---------|
| T1 Baseline shots + assets | Haiku · low | ✅ Done | `1814003` | Baseline shots taken; baseline numbers match *Facts* (page 5393, 1 PASS / 21 FAIL, regress 5118 / 3220 / 2848 / 2533). Assets: `hero.svg` 952×169, `landing-ground.svg` 1440×4528, `landing-map.webp` 1408×1806 (278 KB). Nothing on screen changed |
| T2 Landing page (hero, map section, featured band, steps, photo, footer) | Opus · high | ✅ Done | `246c914` | 1440: 22/22 rows PASS, page 5553; no scroll/overflow at 1280–390 (heights = dry run); states 9/9 PASS; `/about`, `/faq`, `/species`, `/map2` 0 px differ; New matches Figma in all four regions of `t2-home-figma.jpg` |
| T3 Remove `CurvedTitle` and unused Landing images | Sonnet · low | ✅ Done | `d319c1f` | After-grep `(no matches)`; build passes; 1440 22/22 PASS, page 5553; `/about`, `/faq`, `/species`, `/map2` 0 px differ |
| T4 Docs, audit, evidence, PR | Opus · high | ✅ Done | `638d522` | Audit 33 MATCH / 10 ACCEPTED / 1 PARTIAL (steps title size at 1200–1279) → fixed; 1440 22/22 PASS; no scroll/overflow at 1280/1080/390; [PR #26](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/26) ready |

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R3 Landing** | Next in the build order R0 → R4 → R5 → R3 → R2 → R1 | Owner, 2026-12-06 (`/plan-milestone R3`) |
| D2 | The hero title ships as the **Figma SVG export** of `606:1137` (glyphs outlined, texture filter included) inside the `h1` as `<img alt="Explore the Makiling Botanic Gardens">`, like About and FAQ (R4 D5, R5 D4): `public/images/home/titles/hero.svg`, 952×169, at x 244, y 384 | Pixel-exact with Figma's texture; consistent with the other pages | Owner, 2026-12-06 (question: "How should the hero title ship?"; answer: *SVG export*, the recommended option) |
| D3 | The **"See all species" button is removed**; the featured band shows only its title, as in Figma (`275:701` has no button). The hero's "Meet a Plant" and the nav still link to `/species` | Figma fidelity; no dead end, since `/species` stays one click away | Owner, 2026-12-06 (question: "What should the featured band do?"; answer: *Remove it, follow Figma*, the recommended option) |
| D4 | The two captions stay the **existing decorative SVG exports** (`public/images/decor/script-*.svg`, pixel-identical to RESULT `275:672`/`275:676`: 0 px differ when rendered); **`app/CurvedTitle.jsx` and its `.curved-title*` CSS are deleted** (`globals.css:101`–`121` at base), since every curved heading now ships as an SVG export. `.visually-hidden` (`globals.css:89`–`99`) stays: a generic utility | Dead code since R0; R5 D4 left the call to R3 | Owner, 2026-12-06 (question: "What should happen to CurvedTitle?"; answer: *Keep SVGs, delete CurvedTitle*, the recommended option). Keeping `.visually-hidden`: planner |
| D5 | The interim map picture is the Figma export of node `I550:770;530:409` **at 2×, with its drop shadow baked in**, trimmed to its pixels: crop `1408x1806+938+834` of the 3206×3237 export (= 2 × the 1× trim box `704x903+469+417`), WebP q82 / alpha q90 → `public/images/home/landing-map.webp` (1408×1806, ≈278 KB), shown 704×903 at x 365, y 1450. It sits in the existing `<a class="landing-map" href={MAP_HREF} aria-label="Open the interactive map">` with alt "Map of the Makiling Botanic Gardens"; not lazy (vault trap); cream focus ring | REDESIGN_PLAN *Landing map (interim)*; 2× keeps the map sharp on high-density screens; R1 replaces it with the top-down render | Planner (measured) |
| D6 | **Decor positions come from the Figma render, not node boxes:** each export was located on the 1× frame render by template matching and checked by overlay. Rotated vectors and TEXT_PATHs have node boxes that differ from their drawn pixels (the old code's node-box placement was ≈40px off on RESULT). The wave and caption SVGs in `public/images/decor/` render pixel-identically to the RESULT exports and stay; only **`wave-footer.svg` is replaced** by the export of `282:725` (1874×552, a different curve) | Exactness; the node data alone gives wrong positions | Planner (measured 2026-12-06) |
| D7 | Layout: **≥1200** the page is Figma's fixed 1440×5553 composition, **centred**: every absolutely placed item's `left` is `calc(50% ± Npx)` (offset from the frame's centre, 720), full-width bands are `left: 0; width: 100%`, so **1200–1439** crops the decor evenly on both sides (at base the composition is left-anchored and the right side is cut). **<1200** the existing stacked flow stays, restyled (D14). **>1440** the page letterboxes as today (`.page { max-width: 1440px }`) | Figma has only the 1440 frame | Planner |
| D8 | The Landing backdrop photo is **centred** (`ForestBackdrop variant="landing"` → `.forest-backdrop--landing .forest-backdrop__photo { object-position: center }`), matching Figma's FILL in the 1508-tall box; at base it is "center top", ≈206px higher than Figma. Other pages keep "center top" (their `forest-full.webp` setups were checked in R4) | Measured: the sun flare sits behind the lede in Figma only when centred | Planner (measured) |
| D9 | The dark ground `272:511` ships as its SVG export `public/images/home/landing-ground.svg` (545 bytes: the wavy top edge, `#1A250F` → `#8C8C51` gradient), `<img>` at y 1025.5, 1440×4528, z-index 1. The plant band (`plant-band.webp`, already the wavy Figma shape) and the visitor photo (`gate-band.jpg`) stay: they are Figma's fills (RMSE 0.5% and 1.4% after scaling). `.landing-photo` loses its fill so the plant band's transparent wavy top shows the ground, as in Figma | Exact shape and gradient; no new photo assets | Planner (measured) |
| D10 | The light overlay `271:430` (`rgba(32,46,19,.01)` at 21% → `.11` at 96%, 1440×1471) is built as `.landing-hero::before` (the hero box is 1471 tall at ≥1200). Ends R0 accepted deviation 8 | It belongs to the Landing hero (R0 deviation 8) | Planner |
| D11 | Copy is Figma's: the lede "Discover the natural wonders of Makiling Botanic Gardens, a living sanctuary nestled in the slopes of Mount Makiling. Explore its rich biodiversity, encounter diverse plant species, and experience the beauty of the Philippine forest ecosystem."; step 02 "Reserve a walk-in, group tour, or rental." (was "group tour or rental") | Figma `271:418`, `271:468` | Planner |
| D12 | Hero buttons: fixed widths **150** (Explore the Map) and **167** (Meet a Plant) with the label centred (`padding-inline: 0`), gap 16, the pair **centred** (x 554; Figma's frame sits at 556), 47 tall (the shared `.btn` 1px transparent border, R0 deviation 7). Hover/focus are the existing `.btn--paper`/`.btn--ghost` states | Figma CTA frames are fixed-width; 2px off-centre in Figma is not worth an asymmetric rule | Planner |
| D13 | Footer: `.landing .footer` at y **5073**, **480** tall, the 372px body centred in it (top 5127), as Figma `506:717`; still `band={false}` (R0 D10). It sets `margin-top: 0`: the shared `.footer { margin-top: -1px }` would leave the ground's olive bottom row visible under it (found by the dry-run audit; `measure` checks the footer with 0 tolerance). The new footer wave (x −269, y 5047, 1874×552) overflows the page bottom by 46px and is clipped by `.landing`, as the frame clips it | Figma `506:717`, `282:725` | Planner |
| D14 | Below 1200: hero padding 72/20/80 (no `min-height: 100svh`), content centred, lede 18/24; ground, waves and captions hidden (as today); map picture `min(704px, 80vw)` with 48px vertical padding; featured and plan bands keep their pre-R3 flow styles; steps 1 column, 2 from 700px | The stacked layout must read without the 1440 composition | Planner |
| D15 | `public/images/garden-map.jpg` (only `app/page.jsx:89` used it) and `public/images/home/plant-band.jpg` (referenced nowhere; the page uses the `.webp`) are deleted in T3 | Unused Landing assets | Planner (grep) |
| D16 | All test commands run through **`node_modules/.cache/r3/r3.sh`** (Appendix F), which sets `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` on every call and stops only the server it started (process group saved in `server.pid`) | Each Bash call is a new shell; `next build`/`next start` would otherwise read `.env.local`; a `pkill -f` pattern killed the calling shell in planning | Planner |
| D17 | The steps band starts at x 0 (Figma `271:455` is at x 3, leaving a 3px strip of the ground visible at its left edge) and the visitor photo spans 0–1440 (Figma −2…1443) | Figma artefacts | Planner |
| D18 | Layer order follows Figma: ground z 1 < photo bands z 2 < featured and steps bands z 3 < footer z 4 < waves z 5 < captions z 6 < **map picture z 7** (group `570:883` lists waves, captions, then the map last). At base the map was under the captions and the waves (found by the dry-run audit). At 1440 their opaque pixels do not overlap, so the render is the same; the order matters when the composition is cropped at 1200–1439 | Figma fidelity | Planner (audit dry run) |

**Departures from `docs/REDESIGN_PLAN.md`:** none from its Decisions. One scope addition to the R3
checklist (D4, D15: `CurvedTitle` and two unused images removed), and the `Heading font`
decision row gains the Landing title SVG (D2). The approval commit records the checklist item
(*After approval*); T4 amends the Heading font row.

## Scope

In scope: the four R3 checklist items plus the added item (see Traceability), D2–D18.

**Excluded:**

- Nav and footer internals (R0): the Landing nav keeps its absolute position and `.94` fill; the
  footer component is unchanged (only its position and height on `/`, D13).
- `.btn--peach` and `.btn--olive` (`globals.css:219`–`222`, `236`–`241` and `260`–`270`): after D3 nothing uses
  them, but they are generic button modifiers, not Landing CSS (as R5 D15 kept `.btn--small`).
  A separate clean-up may remove them.
- The map itself and every `/map2` link (R1 swaps `MAP_HREF` and the picture).
- `docs/HANDOFF.md` (history; it only points to `docs/REDESIGN_PLAN.md`).
- Every other page. `AGENTS.md` and `README.md` say nothing about the Landing body or
  `CurvedTitle`, so they do not change.

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`, section `546:225` "RESULT", Landing instance **`550:770`** (main
component `550:766`, "Landing Page"), 1440×5553. The instance has no overrides (checked: its node
data equals the component's). Instance nodes are `I550:770;<component node>`; component ids are
listed. The frame is not auto layout: every layer sits at a fixed position. Layers bottom to top
as listed.

| Item | Node(s) | Spec |
|------|---------|------|
| Backdrop | `270:409` | 1440×1508, photo `77b8203e…` FILL (= `public/images/hero.jpg`, centred: D8) under `linear-gradient(180deg, rgba(0,0,0,.52), rgba(32,46,19,.52))`. Built in R0 (`ForestBackdrop shade={0.52} height={1508}`) |
| Light overlay | `271:430` | 1440×1471, `linear-gradient(180deg, rgba(32,46,19,.01) 21%, rgba(32,46,19,.11) 96%)` (D10) |
| Ground | `272:511` | Vector at y 1025.5, 1440×4527.5: wavy top edge, gradient `#1A250F` (from 78% up) → `#8C8C51` (bottom). Export `landing-ground.svg` (D9) |
| Visitor photo | `271:509` | x −2, y 4333, 1445×740; fill `439eed5e…` (= `gate-band.jpg`) under `rgba(37,43,22,.13)` → `rgba(32,46,19,.13)` (D17) |
| Hero lede | `271:425` / `271:418` | Frame x 259, y 606, 922 wide, padding 10; text 895 wide, Inter Regular 20/26, `#F2EEDD`, centred, 3 lines (text at y 616–694). Copy: D11 |
| Hero buttons | `271:419` (x 542, y 736, padding 0 14) → `271:429` (333 wide, space-between) | "Explore the Map" `293:54` (150 wide; fill `#F2EEDD`, text `#1F3A24`, Inter Medium 14, padding 14/28, radius 5); "Meet a Plant" `293:59` (167 wide; 1px `#F2EEDD` border, text `#F2EEDD`). D12 |
| Steps band | `271:455` | x 3, y 3775, 1440×558, fill `#1A250F`, padding 197/64/45, gap 85. Title `271:459` "Simple steps to plan your visit" ITC Flora Bold 64, line height 46, upper, `#F2EEDD` (live text; no texture in Figma). Row `271:460` gap 32; steps `271:461`/`465`/`469`/`473`: border-top 1px `#3E5C43`, padding-top 24, gap 12; number Inter Medium 13 +0.06em `#C9CDB5`; title Inter Semi Bold 20 `#F2EEDD`; body Inter Regular 14/20 `#C9CDB5`. Copy as Appendix A (D11) |
| Plant band | `275:698` → `275:688` | y 2657, 1440×1118, vector with a wavy top filled with photo `f39b183c…` (= `plant-band.webp`, which carries the wavy alpha) |
| Featured title | `275:701` | y 3587, 1440×188, padding 96/64/92, `linear-gradient(180deg, rgba(125,145,74,0) 0%, rgba(37,43,22,.59) 67%)`. Header `275:702` drop shadow `0 4px 4px rgba(0,0,0,.25)` (on the text: `text-shadow`); title `275:705` "Get to know our featured plants" Inter Bold 40/46, upper, `#E6E6DC`. No button (D3) |
| Footer | `506:717` → `506:767` | y 5073, 1440×480, fill `#1A250F`; New Footer 372 tall centred (y 5127). R0 component, no band (D13) |
| Footer wave | `282:725` | Stroke 50 `#BBBB78` + texture; export 1874×552 drawn at x −269, y 5047 (D6) |
| Map group | `570:883` (x −282, y 991) | Top wave `275:526`: export 1449×407 at x 155, y 1092. Mid wave `275:670`: x −144, y 2506. Caption `275:672` "Find your way……" (ITC Flora Bold 48, lower, `#E9E991`, TEXT_PATH): export 726×343 at x 380, y 1253. Caption `275:676` "……explore the garden zone by zone": export 793×375 at x 404, y 2263. Order inside the group: waves, captions, map on top (D18). Map picture `530:406` → `I550:770;530:409` (fill `08730534…`, STRETCH with crop, shadow `0 13px 22.7px rgba(6,10,7,1)`): pixels incl. shadow 704×903 at x 365, y 1450 (D5) |
| Nav | `593:1066` | R0 (absolute over the hero at ≥1200, fill `rgba(26,37,15,.94)`) |
| Hero title | `606:1137` | x 233, y 367, 973×206, "EXPLORE THE MAKILING BOTANIC GARDENS" ITC Flora Bold 92, +0.01em, upper, centred, `#E9E991`, texture. SVG export 952×169: glyph pixels at x 244, y 384 (D2) |

All positions in the right column are page px at 1440. Decor x/y: D6.

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T4):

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

## Routes and redirects

| Path | Old path | Status | Access | Task |
|------|----------|--------|--------|------|
| `/` (content rebuilt) | — | 200, dynamic (unchanged: `force-dynamic`, reads `booking_url`) | public | T2 |
| `/images/home/titles/hero.svg`, `/images/home/landing-ground.svg`, `/images/home/landing-map.webp` (new static files) | — | 200 | public | T1 |
| `/images/garden-map.jpg`, `/images/home/plant-band.jpg` (deleted) | — | 404 | public | T3 |

No redirect changes. `/map2` stays the Explore Map target until R1.

## Data, migrations and seed

None. No migration, no seed change, no `site_settings` key. R1 still owns migration `0009`.

## New dependencies and assets

- **npm packages:** none.
- **Local tools (not shipped):** ImageMagick (`magick`), the Figma MCP server, Docker (throwaway
  Postgres), Playwright from the npx cache (as `scripts/evidence/compare.sh:44`–`49` finds it)
  with `/usr/bin/chromium-browser`.
- **Assets,** all from the owner's Figma file:

  | File | Source | Size |
  |------|--------|------|
  | `public/images/home/titles/hero.svg` (new) | node `I550:770;606:1137` | 952×169, ≈18 KB |
  | `public/images/home/landing-ground.svg` (new) | node `I550:770;272:511` | 1440×4528, 545 B |
  | `public/images/home/landing-map.webp` (new) | node `I550:770;530:409` at 2× (D5) | 1408×1806, ≈278 KB |
  | `public/images/decor/wave-footer.svg` (replaced in T2) | node `I550:770;282:725` | 1874×552, ≈13 KB |
  | `docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg` (evidence) | frame `550:770` at 1× | 1440×5553, ≈1 MB |
- **Deleted (T3):** `app/CurvedTitle.jsx`, `public/images/garden-map.jpg` (177 KB),
  `public/images/home/plant-band.jpg` (191 KB).
- **Services:** none.
- **Approval:** the title SVG follows the owner's answer on D2 (2026-12-06); the map picture is
  the REDESIGN_PLAN Decision *Landing map (interim)* (owner, 2026-12-05); the ground and the
  footer wave are Figma vectors of the same frame. No third-party dependency is added.

## Files

New: the three assets above; `docs/evidence/r3/baseline/*`; `docs/evidence/r3/t<k>/*` as each task
lists (including `t2/figma-src/r3-figma-landing.jpg`, `t2/t2-figma.json`, `t4/t4-figma.json`).

Changed: `app/page.jsx` (T2, Appendix A), `app/globals.css` (T2 and T3, CSS script),
`public/images/decor/wave-footer.svg` (T2), `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, `docs/REDESIGN_PLAN.md`, this file (T4).

Deleted (T3): `app/CurvedTitle.jsx`, `public/images/garden-map.jpg`,
`public/images/home/plant-band.jpg`.

Local helpers (git-ignored under `node_modules/`, never committed): in `node_modules/.cache/r3/`
`landing-block.css` (Appendix B), `r3_css.py` (Appendix C), `measure.mjs` (Appendix D),
`states.mjs` (Appendix E), `r3.sh` (Appendix F), the logs `build.log`/`serve.log`, `server.pid`,
the `before-*`/`after-*` regression shots, and the PR body `pr-body.md`; the Figma downloads in
`node_modules/.cache/figma-r3/` (vault trap: the Figma MCP only writes inside the repo).

## Facts the edits rely on (at `46107a1`)

- `app/page.jsx` (177 lines): `Home()` renders `.page.landing-page.page--forest` with
  `ForestBackdrop shade={0.52} height={1508} priority` (`:40`), `SiteNav` (`:41`), then
  `.landing` holding `.landing-hero` (`:44`–`63`: two-span Flora title, old lede, buttons
  `btn--paper`/`btn--ghost` to `MAP_HREF`/`/species`), `.landing-mid` (`:65`–`171`: wave-top,
  script-top, `.landing-map` with `garden-map.jpg` at `:89`, script-bottom, wave-mid, plant band,
  `.landing-featured` with the `btn--peach` "See all species" at `:132`–`134`, `.landing-plan`
  with `.landing-plan__head`, gate photo, wave-footer) and `<SiteFooter band={false} />`
  (`:173`). `MAP_HREF = "/map2"` at `:33`.
- `app/globals.css` (2147 lines): the whole Landing block runs from the comment
  `/* Landing page (UPDATED HI-FRAME canvas 270:393) ----------------------- */` (`:482`) to the
  end of `@media (min-width: 1200px)` (`:901`), followed by a blank line and `.section-eyebrow {`
  (`:903`). No Landing rule exists outside it (grunt grep). It contains `.landing-page .nav`
  (`:699`–`704`, absolute nav at ≥1200) and `.landing .footer` (`:893`–`900`).
- `CurvedTitle` CSS: `globals.css:101` comment `/* Heading on an SVG path (app/CurvedTitle.jsx). */`
  through `.curved-title__text` (`:115`–`121`), a blank line, then the `.page` comment at `:123`.
  Nothing imports `app/CurvedTitle.jsx` (grep: only the file itself and that comment). Its
  `.visually-hidden` (`:89`–`99`) is used by nothing else either, and stays (D4).
- `app/ForestBackdrop.jsx:8`–`33`: `variant` adds the class `forest-backdrop--<variant>`;
  `.forest-backdrop__photo` is `object-position: center top` (`globals.css:152`–`155`); only the
  `about` variant has CSS (`:172`–`177`, the `::after` overlay).
- `.btn` (`globals.css:180`–`193`): `padding: 14px 28px; border: 1px solid transparent;
  line-height: 1.2; font-size: 14px; font-weight: 500` → 47px tall. `.btn--paper` (`:224`–`234`)
  and `.btn--ghost` (`:246`–`257`) hover to pink `#f091ab` (`--pink`); `.btn:focus-visible` has a
  2px purple outline (`:272`–`275`).
- `.footer` (`globals.css:920`–`925`): `background: var(--ink)` (`#1a250f`), `margin-top: -1px`;
  `.footer__body` (`:950`–`957`): `min-height: 372px; padding: 47px 64px 32px`, flex column
  centred.
- `.page` (`globals.css:126`–`133`): `max-width: 1440px; margin-inline: auto; overflow: hidden`;
  `<html data-scroll-behavior="smooth">` (`app/layout.jsx:32`): pointer tests must scroll with
  `behavior: "instant"` (Appendix E).
- `lib/content.js:21`–`34` `getSiteSettings()` falls back to `DEFAULT_SETTINGS` when the
  database is unreachable, so `/` renders without a database too; the tests still use `r3-pg`.
- `scripts/evidence/compare.sh` (68 lines) builds both refs in worktrees, serves them on
  :3011/:3012 and, with `FIGMA_CONFIG`, runs `figma-compare.mjs` (config format in its header,
  lines 6–12) for the pages the config names; `figma-compare.mjs` writes
  `<task>-<name>-figma.jpg`.
- `public/images/decor/{wave-top,wave-mid,script-top,script-bottom}.svg` render pixel-identically
  to the RESULT exports (checked 2026-12-06, 0 px differ); `wave-footer.svg` is a different
  curve (1592×589 vs Figma's 1874×552). `public/images/home/plant-band.webp` (1440×1118, alpha)
  and `gate-band.jpg` (2400×1600) are Figma's fills. None of these files is in Git LFS
  (`.gitattributes` covers `*.wasm`, `*.data`, `*.br`, `*.gz`, `assets/source/**`).
- Baseline at `46107a1` (`r3.sh measure 1440 -`): page height **5393**, `rows: 1 PASS, 21 FAIL or
  MISSING` (only `.nav` passes); `r3.sh regress`: `/about` 5118, `/faq` 3220, `/species` 2848,
  `/map2` 2533, no scroll or overflow.

## Test environment (set up once, in T1)

**(main) Database.** `bash node_modules/.cache/r3/r3.sh db-up` needs `r3.sh` to exist, so it runs
after "R3 helpers" (T1 step 1). Expected last lines: `site settings ensured` and `created admin
account admin@example.test` (or `admin account … already exists` on a re-run). If `r3-pg` already
runs (a resumed session), skip `db-up`. R3 changes no data, so the database only has to exist.

**Grunt prompt — "R3 helpers":**

> In `/home/eydamson/projects/Makiling Botanic Garden Website`: create the folder
> `node_modules/.cache/r3/` and write these files there, each copied verbatim from the code block
> of the named appendix in `docs/redesign/R3-landing.md`. Each appendix has exactly one fenced
> block: the file is every line after the opening fence line (```` ```css ````,
> ```` ```python ````, ```` ```js ```` or ```` ```bash ````) up to the closing ```` ``` ```` line,
> with one newline at the end: `landing-block.css` (Appendix B), `r3_css.py` (Appendix C),
> `measure.mjs` (Appendix D), `states.mjs` (Appendix E), `r3.sh` (Appendix F). Then report:
> `wc -l node_modules/.cache/r3/*` (expect landing-block.css 430, r3_css.py 48, measure.mjs 102,
> states.mjs 59, r3.sh 97 lines); `ss -ltn 'sport = :3001'` (only the header line expected; if a
> server listens there, stop and report); `bash node_modules/.cache/r3/r3.sh` with no command
> (prints the 16 usage lines starting `# R3 test helper` and exits with status 2).

**Reading the measure output.** Before T2 the new selectors print `MISSING` and the old page
prints `FAIL` on most rows (baseline: page height 5393, `rows: 1 PASS, 21 FAIL or MISSING`); both
are expected. From T2 on, at 1440 every row must print `PASS`, the page-height line must print
`PASS` (5553 ± 2), and every image line must end `ok=true`. At other widths the rows only print
boxes; what counts there is `horizontal scroll: none` and `overflow past the viewport: none` (the
ground, waves and captions overflow on purpose and are excluded).

## Tasks

### T1 — Baseline shots and assets

**Model:** Haiku 5.5, low effort (grunt), plus three **(main)** steps.

**Status: ✅ Done (`1814003`).** Built by the main session without a grunt subagent (the owner's
request was to do T1, not to spawn agents); the helper files, Figma downloads and commands ran as written.

**Grunt:** "R3 helpers" (write the five helper files from Appendices B–F), "R3 T1 baseline"
(serve, three baseline shots, `regress`), "R3 T1 assets" (SVG/size checks, map crop and WebP
encode, frame JPEG, evidence `.md`, `git add`). **Main:** `db-up`, the Figma downloads, viewing the
map picture, the commit.

**Files:** new `public/images/home/titles/hero.svg`, `public/images/home/landing-ground.svg`,
`public/images/home/landing-map.webp`, `docs/evidence/r3/baseline/before-home-1440.png`,
`before-home-1280.png`, `before-home-390.png`, `docs/evidence/r3/t1/t1-assets-compare.md`. Also
created now but committed in T2: `docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg`.

**Steps:**

1. Grunt: "R3 helpers" (*Test environment*).
2. **(main)** `bash node_modules/.cache/r3/r3.sh db-up`.
3. **Grunt prompt — "R3 T1 baseline":**
   > Repo `/home/eydamson/projects/Makiling Botanic Garden Website`, branch
   > `feat/landing-redesign`. First report `git log --oneline -3` (HEAD must be the plan commit
   > `docs(redesign): R3 Landing plan [skip deploy]` on top of `46107a1`) and
   > `git status --short` (expect nothing). Then run, from the repo root, and return each output
   > unedited: `mkdir -p docs/evidence/r3/baseline`;
   > `bash node_modules/.cache/r3/r3.sh serve`;
   > `bash node_modules/.cache/r3/r3.sh measure 1440 docs/evidence/r3/baseline/before-home-1440.png`
   > (expect page height 5393 and `rows: 1 PASS, 21 FAIL or MISSING`);
   > `bash node_modules/.cache/r3/r3.sh measure 1280 docs/evidence/r3/baseline/before-home-1280.png`;
   > `bash node_modules/.cache/r3/r3.sh measure 390 docs/evidence/r3/baseline/before-home-390.png`;
   > `bash node_modules/.cache/r3/r3.sh regress node_modules/.cache/r3/before` (expect heights
   > `/about` 5118, `/faq` 3220, `/species` 2848, `/map2` 2533, each with `horizontal scroll: none`).
4. **(main)** Figma downloads (grunt has no MCP tools). Three calls of the Figma MCP tool
   `download_figma_images`, fileKey `rMr6PAgg6ZPWsDdQwbPGgk` (the tool creates missing folders;
   it writes only inside the repo; `pngScale` applies to every PNG of a call):
   - localPath `public/images/home/titles`, node `{nodeId: "I550:770;606:1137", fileName: "hero.svg"}`;
   - localPath `node_modules/.cache/figma-r3`, `pngScale: 1`, nodes
     `{nodeId: "550:770", fileName: "landing-frame.png"}`,
     `{nodeId: "I550:770;272:511", fileName: "landing-ground.svg"}` and
     `{nodeId: "I550:770;282:725", fileName: "wave-footer.svg"}`;
   - localPath `node_modules/.cache/figma-r3`, `pngScale: 2`, node
     `{nodeId: "I550:770;530:409", fileName: "map-node-2x.png"}` (no `imageRef`: the node render,
     so the crop and the drop shadow are included).
5. **Grunt prompt — "R3 T1 assets":**
   > From the repo root `/home/eydamson/projects/Makiling Botanic Garden Website`, run and return
   > each output unedited:
   > 1. `head -c 100 public/images/home/titles/hero.svg; echo; head -c 100 node_modules/.cache/figma-r3/landing-ground.svg; echo; head -c 100 node_modules/.cache/figma-r3/wave-footer.svg; echo`
   >    (expect `width="952" height="169"`, `width="1440" height="4528"` and
   >    `width="1874" height="552"`), `grep -c feTurbulence public/images/home/titles/hero.svg`
   >    (expect `1`) and
   >    `identify node_modules/.cache/figma-r3/landing-frame.png node_modules/.cache/figma-r3/map-node-2x.png`
   >    (expect 1440x5553 and 3206x3237).
   > 2. `mkdir -p docs/evidence/r3/t1 docs/evidence/r3/t2/figma-src`, then
   >    `cp node_modules/.cache/figma-r3/landing-ground.svg public/images/home/landing-ground.svg`,
   >    `magick node_modules/.cache/figma-r3/map-node-2x.png -crop 1408x1806+938+834 +repage -quality 82 -define webp:alpha-quality=90 public/images/home/landing-map.webp`,
   >    `magick node_modules/.cache/figma-r3/landing-frame.png -quality 85 docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg`,
   >    `identify public/images/home/landing-map.webp docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg`
   >    (expect 1408x1806 and 1440x5553),
   >    `magick public/images/home/landing-map.webp -format '%@\n' info:` (expect `1408x1804+0+1`:
   >    the crop is trimmed to the map's pixels) and `ls -l public/images/home public/images/home/titles`.
   > 3. Write the evidence file with this exact command (one line):
   >    ````bash
   >    { printf '# R3 T1 — assets\n\n## Before\n\n`git ls-tree -r 46107a1 --name-only public/images/home` lists only gate-band.jpg, plant-band.jpg and plant-band.webp.\n\n## After\n\n```text\n'; ls -l public/images/home public/images/home/titles; identify public/images/home/landing-map.webp; head -c 100 public/images/home/titles/hero.svg; echo; head -c 100 public/images/home/landing-ground.svg; printf '\n```\n\nNo layout change: nothing references these files yet.\n'; } > docs/evidence/r3/t1/t1-assets-compare.md
   >    ````
   >    and return `cat docs/evidence/r3/t1/t1-assets-compare.md`.
   > 4. `git add public/images/home/titles public/images/home/landing-ground.svg public/images/home/landing-map.webp docs/evidence/r3/baseline docs/evidence/r3/t1`,
   >    then report `git status --short` (expect `A` for the three image files, the three baseline
   >    PNGs and `t1-assets-compare.md`, and `?? docs/evidence/r3/t2/`).
6. **(main)** Open `public/images/home/landing-map.webp` with the Read tool: the green garden
   island with grey paths, blue streams and a dark shadow below, on transparency. Look at
   `before-home-1440.png`: the pre-R3 page ("Wander through", illustrated map card). Then commit
   (subject below).

**Test plan:** step 5's dimension, filter and trim checks; step 3's baseline numbers equal *Facts*
(page 5393, regress heights).

**Done when:**
- [x] `hero.svg` is 952×169 with one `feTurbulence`; `landing-ground.svg` is 1440×4528;
      `landing-map.webp` is 1408×1806 and between 200 and 360 KB.
- [x] Three baseline PNGs exist; the `regress` heights match *Facts*; `git status --short` matches
      step 5.4.

**Evidence:** `t1-assets-compare.md` (nothing changes on screen) and the three baseline shots.

**Commit:** `chore(landing): RESULT Landing assets (hero title, ground, map picture)`

### T2 — Landing page

**Model:** Opus 5.5, high effort. Whole-page rebuild checked against the frame.

**Status: ✅ Done** (`246c914`): every check matched the dry run (22/22 rows, 9/9 states, other pages unchanged).

**Grunt:** "R3 T2 CSS" (copy the footer wave, run the CSS script, greps), "R3 T2 check" (serve,
seven `measure` widths, `regress` + four pixel comparisons), "R3 T2 states" (writes
`t2-states.md`), "R3 T2 evidence" (`compare`). **Main:** Appendix A, judging the shots, the
commit, `t2-figma.json`, checking the three-panel image.

**Files:** `app/page.jsx` (whole file: Appendix A), `app/globals.css` (CSS script, T2 mode),
`public/images/decor/wave-footer.svg` (replaced from the T1 download); evidence:
`docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg` (from T1), `t2-figma.json`,
`t2-home-figma.jpg`, `t2-after-home-1280.png`, `t2-after-home-1080.png`, `t2-after-home-390.png`,
`t2-states.md`.

**Steps:**

1. **(main)** Write Appendix A into `app/page.jsx` (whole file). It replaces the hero title and
   lede, adds `variant="landing"` to `ForestBackdrop` (D8), the ground `<img>`, the new map
   picture, removes the "See all species" button and the `.landing-plan__head` wrapper, and
   gives every decor `<img>` its export size.
2. **Grunt prompt — "R3 T2 CSS":**
   > From the repo root run, one at a time, and return each output unedited:
   > `cp node_modules/.cache/figma-r3/wave-footer.svg public/images/decor/wave-footer.svg`;
   > `head -c 100 public/images/decor/wave-footer.svg; echo` (expect `width="1874" height="552"`);
   > `python3 -I node_modules/.cache/r3/r3_css.py t2 app/globals.css node_modules/.cache/r3/landing-block.css`.
   > Expected, line for line:
   > ```
   > cut '/* Landing page (UPDATED HI-FRAME canvas 270:393) ----------------------- */' .. '.section-eyebrow {': 421 lines out, 430 in
   > wrote app/globals.css: 2157 lines
   > ```
   > If any line starts with `STOP`, stop and report; do not edit by hand. Then run
   > `grep -c 'landing' app/globals.css` (expect 64) and
   > `grep -cE 'landing-plan__head|landing-hero__title span|5393px|garden-map' app/globals.css`
   > (expect 0).
3. **Grunt prompt — "R3 T2 check":**
   > Run, from the repo root, and return each output unedited:
   > `bash node_modules/.cache/r3/r3.sh serve`;
   > `bash node_modules/.cache/r3/r3.sh measure 1440 -`;
   > `bash node_modules/.cache/r3/r3.sh measure 1280 docs/evidence/r3/t2/t2-after-home-1280.png`;
   > `bash node_modules/.cache/r3/r3.sh measure 1200 -`;
   > `bash node_modules/.cache/r3/r3.sh measure 1199 -`;
   > `bash node_modules/.cache/r3/r3.sh measure 1080 docs/evidence/r3/t2/t2-after-home-1080.png`;
   > `bash node_modules/.cache/r3/r3.sh measure 760 -`;
   > `bash node_modules/.cache/r3/r3.sh measure 390 docs/evidence/r3/t2/t2-after-home-390.png`;
   > `bash node_modules/.cache/r3/r3.sh regress node_modules/.cache/r3/after-t2`;
   > then, for each of about, faq, species, map2, `magick compare -metric AE node_modules/.cache/r3/before-<page>-1440.png node_modules/.cache/r3/after-t2-<page>-1440.png null: 2>&1; echo`
   > (expect `0` each: no side effect on other pages).
   > Expected page heights in the dry run: 1440 and 1280 and 1200: 5553; 1199: 3749; 1080: 3866;
   > 760: 3565; 390: 3169.
4. **(main)** Check the 1280, 1080 and 390 shots: at 1280 the hero, map and captions are centred
   and the waves run off both edges; at 1080 and 390 the sections stack (hero, map picture,
   plant band, featured title, steps, visitor photo, footer); no clipped text; the hero title
   image scales down without overflowing.
5. **Grunt prompt — "R3 T2 states":**
   > From the repo root run this exact command, then return
   > `cat docs/evidence/r3/t2/t2-states.md`:
   >    ````bash
   >    { printf '# R3 T2 — interaction states (/, 1440)\n\n```text\n'; bash node_modules/.cache/r3/r3.sh states; printf '```\n'; } > docs/evidence/r3/t2/t2-states.md
   >    ````
   > Expect 9 check lines, every one starting `PASS`, and `9/9 PASS` (links, button hovers to pink
   > `rgb(240, 145, 171)`, the map link's focus ring `solid 2px rgb(233, 233, 145)`, no decor over
   > the map link or the footer links, the map picture opening `/map2`). If a line starts `FAIL`,
   > stop and report it.
6. Commit the code (`app/page.jsx`, `app/globals.css`, `public/images/decor/wave-footer.svg`)
   with the subject below and write its hash into the Progress row.
7. **(main)** Write `docs/evidence/r3/t2/t2-figma.json` from Appendix G: replace `<T1>` with the
   T1 code commit and `<T2>` with the T2 code commit (both short hashes).
8. **Grunt prompt — "R3 T2 evidence":**
   > From the repo root:
   > `bash node_modules/.cache/r3/r3.sh compare <T1 hash> <T2 hash> docs/evidence/r3/t2 t2 docs/evidence/r3/t2/t2-figma.json`
   > (the main session gives you the two hashes). It builds both commits, so it takes a few
   > minutes. Report its last 10 lines and `ls -l docs/evidence/r3/t2` (expect `t2-home-figma.jpg`).
9. **(main)** Open `t2-home-figma.jpg` and check the four boxed regions line up between New and
   Figma.

**Test plan:** step 3 (1440 rows, seven widths, other pages unchanged), step 4 (shots), step 5
(states), step 9 (three-panel image). Accessibility is in the 1440 `measure` output: headings and
image alts below.

**Done when:**
- [ ] 1440: `rows: 22 PASS, 0 FAIL or MISSING`; `page height 5553 PASS`; headings exactly
      `H1: Explore the Makiling Botanic Gardens`, `H2: Get to know our featured plants`,
      `H2: Simple steps to plan your visit`, `H3: Check the guidelines`, `H3: Book your slot`,
      `H3: Travel to MBG`, `H3: Explore and enjoy`; every image line ends `ok=true`; links exactly
      `Explore the Map -> /map2`, `Meet a Plant -> /species`, `Open the interactive map -> /map2`.
- [ ] 1280, 1200, 1199, 1080, 760, 390: `horizontal scroll: none` and
      `overflow past the viewport: none`; step 4 checks pass.
- [ ] `regress` heights equal T1's and the four `magick compare` lines print `0`.
- [ ] Step 5: `9/9 PASS`.

**Evidence:** `t2-home-figma.jpg` (Old | New | Figma), the 1280/1080/390 shots, `t2-states.md`.

**Commit:** `feat(landing): Landing page to the RESULT design`

### T3 — Remove `CurvedTitle` and unused Landing images

**Model:** Sonnet 5.5, low effort (grunt runs it all; the main session commits).

**Status: ✅ Done (`d319c1f`).** Nothing references the removed files; no layout change.

**Grunt:** "R3 T3 cleanup" (before/after greps into the evidence file, `git rm`, the CSS script,
serve, `measure 1440`, `regress` + four pixel comparisons, `git add`). **Main:** the commit.

**Files:** deleted `app/CurvedTitle.jsx`, `public/images/garden-map.jpg`,
`public/images/home/plant-band.jpg`; `app/globals.css` (CSS script, T3 mode); evidence
`docs/evidence/r3/t3/t3-cleanup-compare.md`.

**Steps:**

1. **Grunt prompt — "R3 T3 cleanup":**
   > From the repo root run, one at a time, and return each output unedited:
   > 1. `mkdir -p docs/evidence/r3/t3`, then this exact command (one line) records the references
   >    before the removal:
   >    ````bash
   >    { printf '# R3 T3 — CurvedTitle and unused Landing images removed\n\n## Before\n\n```text\n$ git grep -n -E "CurvedTitle|curved-title|garden-map|plant-band\\.jpg" -- app lib scripts\n'; git grep -n -E 'CurvedTitle|curved-title|garden-map|plant-band\.jpg' -- app lib scripts; printf '```\n'; } > docs/evidence/r3/t3/t3-cleanup-compare.md
   >    ````
   >    (expect 8 matches: `app/CurvedTitle.jsx` lines 3, 16, 18, 25 and `app/globals.css` lines
   >    101, 102, 108, 115; the page no longer names `garden-map` since T2).
   > 2. `git rm -q app/CurvedTitle.jsx public/images/garden-map.jpg public/images/home/plant-band.jpg`.
   > 3. `python3 -I node_modules/.cache/r3/r3_css.py t3 app/globals.css`. Expected, line for line:
   >    ```
   >    cut '/* Heading on an SVG path (app/CurvedTitle.jsx). */' .. '/* Every Figma page frame is 1440 wide, so the whole page — nav, sections and': 22 lines out, 0 in
   >    wrote app/globals.css: 2135 lines
   >    ```
   >    If a line starts with `STOP`, stop and report.
   > 4. This exact command (one line) records the references after the removal:
   >    ````bash
   >    { printf '\n## After\n\n```text\n$ git grep -n -E "CurvedTitle|curved-title|garden-map|plant-band\\.jpg" -- app lib scripts\n'; git grep -n -E 'CurvedTitle|curved-title|garden-map|plant-band\.jpg' -- app lib scripts || echo '(no matches)'; printf '```\n\nNo layout change: `measure 1440` still passes every row and the other pages keep their heights.\n'; } >> docs/evidence/r3/t3/t3-cleanup-compare.md
   >    ````
   >    then `cat docs/evidence/r3/t3/t3-cleanup-compare.md` (the After block must say
   >    `(no matches)`).
   > 5. `bash node_modules/.cache/r3/r3.sh serve`;
   >    `bash node_modules/.cache/r3/r3.sh measure 1440 -` (expect `rows: 22 PASS` and
   >    `page height 5553 PASS`);
   >    `bash node_modules/.cache/r3/r3.sh regress node_modules/.cache/r3/after-t3`, then for each of
   >    about, faq, species, map2,
   >    `magick compare -metric AE node_modules/.cache/r3/before-<page>-1440.png node_modules/.cache/r3/after-t3-<page>-1440.png null: 2>&1; echo`
   >    (expect `0` each).
   > 6. `git add app/globals.css docs/evidence/r3/t3` and report `git status --short` (expect
   >    `D` for the three deleted files, `M app/globals.css`, `A` for the evidence file).
2. **(main)** Commit with the subject below.

**Test plan:** the before/after greps, the build inside `serve`, `measure 1440` (22 PASS), and the
four zero-difference comparisons of the other pages.

**Done when:**
- [ ] The After grep prints `(no matches)`; the build passes; 1440 rows all `PASS`; the four
      comparisons print `0`.

**Evidence:** `t3-cleanup-compare.md` (nothing changes on screen).

**Commit:** `chore(landing): remove CurvedTitle and unused Landing images`

### T4 — Docs, audit, evidence, PR

**Model:** Opus 5.5, high effort for the audit and its fixes; grunt runs the evidence, build and
upload.

**Status: ✅ Done** ([PR #26](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/26), ready, base `feat/redesign`). Audit (step 1): 33 MATCH, 10 ACCEPTED, 1 PARTIAL, 0 MISMATCH, 0 UNKNOWN; the three dry-run findings stay fixed. PARTIAL: the steps title used `clamp(36px, 5vw, 64px)` with no fixed size at ≥1200, so it shrank to 60–63.9px at 1200–1279 (D7 says ≥1200 is the fixed composition) → fixed in `638d522` (`font-size: 64px` in the ≥1200 block; 1440 22/22 PASS, page 5553; 1200 no scroll/overflow). `t4-figma.json` points its Figma render at `../t2/figma-src/r3-figma-landing.jpg` (Appendix H's `figma-src/…` resolves against `t4/`, where no copy exists). *(Planning dry run of step 1: see the end of this task.)*

**Grunt:** "R3 T4 evidence" (`compare` from `46107a1`, serve, four `measure` widths, `ls`), "R3 T4
publish" (push, release, PR edit, ready, view), the final `git push`. **Main:** the audit and its
fixes, the seven doc edits, `t4-figma.json`, the PR body, the commits, `stop`/`db-down`, the vault.

**Files:** `.claude/agents/figma-fidelity.md`, `.opencode/agents/figma-fidelity.md`,
`docs/REDESIGN_PLAN.md`, this file; evidence `docs/evidence/r3/t4/t4-figma.json`,
`t4-home-figma.jpg`, `t4-after-home-1080.png`, `t4-after-home-390.png`; `app/page.jsx` and
`app/globals.css` only if the audit finds a mismatch to fix.

**Steps:**

1. **(main) Audit.** Run the `figma-fidelity` agent with this prompt:
   > Audit `/` (code: `app/page.jsx`, the block starting `/* Landing page (RESULT 550:770` in
   > `app/globals.css` up to `.section-eyebrow {`, `app/ForestBackdrop.jsx` with
   > `variant="landing"`, and `app/SiteFooter.jsx` with `band={false}`) against the RESULT
   > Landing frame `550:770` (file `rMr6PAgg6ZPWsDdQwbPGgk`). Scope: everything from the hero to
   > the bottom of the footer; for the nav and the footer internals (R0) check only the footer's
   > position and height. The milestone plan is `docs/redesign/R3-landing.md`: its node map is the
   > spec (decor positions there come from the frame render, D6), and its *Intended deviations*
   > 1–7 and Decisions D2–D18 are accepted, not mismatches. Report MATCH / MISMATCH / PARTIAL /
   > ACCEPTED as one table per section (hero, map section, featured band, steps, visitor photo +
   > footer), one row per item, with file:line.
2. **(main)** For each `MISMATCH` or `PARTIAL`: fix it (then grunt runs `r3.sh serve` and
   `r3.sh measure 1440 -`; every row must still `PASS`) and commit
   `fix(landing): <what> (R3 audit)`; or, when fixing would contradict a decision in this plan,
   add it as intended deviation 8, 9, … in the node map with its reason. Record the audit summary
   (counts and each finding's outcome) in this task's **Status** line.
3. **(main)** Make the two agent-doc edits T4.1–T4.2 below; commit them:
   `docs(r3): figma-fidelity agents audit the RESULT Landing body [skip deploy]`.
4. **(main)** `docs/REDESIGN_PLAN.md`: make the five edits T4P.1–T4P.5 below (line numbers at
   `46107a1`; the approval commit adds one line after line 221, so lines below it are one higher
   now). Then:
   - tick the five R3 checklist boxes under `### R3 — Landing` (`- [ ]` → `- [x]`);
   - set the R3 Progress row from
     `| R3 | Landing | \`feat/landing-redesign\` | [R3-landing.md](redesign/R3-landing.md) | In progress | |` to
     `| R3 | Landing | \`feat/landing-redesign\` | [R3-landing.md](redesign/R3-landing.md) | In PR #<n> | [#<n>](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/<n>) |`,
     where `<n>` is the number of the draft PR opened at approval
     (`gh pr list --head feat/landing-redesign --json number`);
   - in *Accepted deviations*, before the line that starts `R4 D15 replaces R0 D7`, add the line
     `**R3** ([R3-landing.md](redesign/R3-landing.md), *Figma node map* → *Intended deviations*):`,
     a blank line, deviations 1–7 (plus any from step 2) as a numbered list copied from this
     file's node map, and a blank line.
5. **(main)** Write `docs/evidence/r3/t4/t4-figma.json` from Appendix H: replace `<LAST>` with the
   last code commit (T3's, or the last `fix(landing)` commit from step 2).
6. **Grunt prompt — "R3 T4 evidence":**
   > From the repo root:
   > `bash node_modules/.cache/r3/r3.sh compare 46107a1 <LAST hash> docs/evidence/r3/t4 t4 docs/evidence/r3/t4/t4-figma.json`
   > (report its last 10 lines); then `bash node_modules/.cache/r3/r3.sh serve`,
   > `bash node_modules/.cache/r3/r3.sh measure 1440 -`,
   > `bash node_modules/.cache/r3/r3.sh measure 1280 -`,
   > `bash node_modules/.cache/r3/r3.sh measure 1080 docs/evidence/r3/t4/t4-after-home-1080.png`,
   > `bash node_modules/.cache/r3/r3.sh measure 390 docs/evidence/r3/t4/t4-after-home-390.png`
   > (return the outputs unedited); then `ls -l docs/evidence/r3/*/`.
7. **(main)** Commit `docs/REDESIGN_PLAN.md`, this file and `docs/evidence/r3/t4/`:
   `docs(redesign): R3 docs, accepted deviations and evidence [skip deploy]`.
8. **Grunt prompt — "R3 T4 publish"** (the main session fills `<n>` and writes the body file
   `node_modules/.cache/r3/pr-body.md` first, with the image URLs
   `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file name>`):
   > From the repo root, return each output:
   > `git push -u origin feat/landing-redesign`;
   > `gh release create pr-<n>-evidence docs/evidence/r3/*/*.png docs/evidence/r3/*/*.jpg --prerelease --target feat/landing-redesign --title "PR #<n> evidence (R3)" --notes "Screenshots for PR #<n>."`;
   > `gh pr edit <n> --title "feat(r3): Landing page to the RESULT design" --body-file node_modules/.cache/r3/pr-body.md`;
   > `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName,title`.
   PR body sections (same shape as PR #25): `## What and why` (the five deliverables; D2, D3, D4,
   D5, D7, D8 in one line each), `## Test steps` (the milestone test plan below as numbered steps
   on `npm run build && npm start` with a migrated database), `## Test evidence` with
   `**Automated / command output**` (build tail, the final 1440 measure, the `states` output, the
   T3 grep before/after, the other-page zero-difference results, the audit summary), then
   `### Old | New | Figma` (`t4-home-figma.jpg` inline; `t2-home-figma.jpg` inside `<details>`),
   the 1280/1080/390 shots; and a `## Production` note: no migration; nothing reaches production
   before Ship. **No AI attribution line.** Do not merge.
9. **(main)** Fill in this file's Progress rows and every **Status** line with the PR link;
   commit `docs(redesign): R3 PR open [skip deploy]`; grunt runs `git push`.
10. **(main)** `bash node_modules/.cache/r3/r3.sh stop`, `bash node_modules/.cache/r3/r3.sh db-down`;
    update the vault Handoff (PR link; next: R2 Species, `/plan-milestone R2`) and add the trap
    *"Figma node boxes of rotated vectors and TEXT_PATHs are not where their pixels are: locate
    exports on the frame render"* (D6) to the project note's Traps.

**Edits for step 3** (Find → Replace, exact):

**T4.1 `.claude/agents/figma-fidelity.md`** (lines 41–42 at `46107a1`). Find:

````text
otherwise. Until R1 the maps keep their pre-redesign content, and until R3 the Landing body does
too. Only their nav, footer and backdrop follow RESULT.
````

Replace with:

````text
otherwise. Until R1 the maps keep their pre-redesign content; only their nav, footer and backdrop
follow RESULT. The Landing body follows RESULT since R3, except its map picture, which stays the
interim Figma picture until R1.
````

**T4.2 `.opencode/agents/figma-fidelity.md`** (lines 47–48 at `46107a1`). Find:

````text
otherwise. Until R1 the maps keep their pre-redesign content, and until R3 the Landing body does
too. Only their nav, footer and backdrop follow RESULT.
````

Replace with:

````text
otherwise. Until R1 the maps keep their pre-redesign content; only their nav, footer and backdrop
follow RESULT. The Landing body follows RESULT since R3, except its map picture, which stays the
interim Figma picture until R1.
````

**Edits for step 4** (Find → Replace, exact):

**T4P.1 `docs/REDESIGN_PLAN.md`** (line 42 at `46107a1`). Find:

````text
The four About and two FAQ curved headings are Figma SVG exports with the glyphs outlined (R4 D5, R5 D4); a swap re-exports `public/images/about/titles/*.svg` and `public/images/faq/titles/*.svg`. |
````

Replace with:

````text
The four About and two FAQ curved headings and the Landing hero title are Figma SVG exports with the glyphs outlined (R4 D5, R5 D4, R3 D2); a swap re-exports `public/images/about/titles/*.svg`, `public/images/faq/titles/*.svg` and `public/images/home/titles/hero.svg` (the Landing captions `public/images/decor/script-*.svg` are outlined too). |
````

**T4P.2 `docs/REDESIGN_PLAN.md`** (line 190 at `46107a1`). Find:

````text
- [x] Shared forest backdrop and curved-title (`TEXT_PATH`) component
````

Replace with:

````text
- [x] Shared forest backdrop and curved-title (`TEXT_PATH`) component *(the component was never used and was removed in R3, D4: curved headings ship as SVG exports)*
````

**T4P.3 `docs/REDESIGN_PLAN.md`** (line 242 at `46107a1`). Find:

````text
- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About and FAQ title SVGs, R4 D5, R5 D4)
````

Replace with:

````text
- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About, FAQ and Landing title SVGs and the Landing captions, R4 D5, R5 D4, R3 D2)
````

**T4P.4 `docs/REDESIGN_PLAN.md`** (lines 265–266 at `46107a1`). Find:

````text
8. **Landing light overlay** `271:430` (`rgba(32,46,19,.01→.11)`): not built in R0. It is
   nearly invisible and belongs to the Landing hero (R3).
````

Replace with:

````text
8. **Landing light overlay** `271:430` (`rgba(32,46,19,.01→.11)`): not built in R0. It is
   nearly invisible and belongs to the Landing hero (R3). *Ended by R3 (D10): built as
   `.landing-hero::before`.*
````

**T4P.5 `docs/REDESIGN_PLAN.md`** (lines 297–299 at `46107a1`). Find:

````text
Figma's full-size fill `public/images/forest-full.webp` through `ForestBackdrop src`; Landing
keeps `hero.jpg`.
````

Replace with:

````text
Figma's full-size fill `public/images/forest-full.webp` through `ForestBackdrop src`; Landing
keeps `hero.jpg`, centred like Figma's FILL (`variant="landing"`, R3 D8).
````

**Test plan:** the audit (every finding fixed or recorded); after any fix, `measure 1440` all
`PASS`; step 6's `measure 1440/1280/1080/390` (rows PASS at 1440, no scroll or overflow at the
others); the PR page shows every image inline.

**Evidence:** `t4-home-figma.jpg` (Old | New | Figma for the whole milestone, `46107a1` → last
code commit), `t4-after-home-1080.png`, `t4-after-home-390.png`; the audit summary in the
**Status** line and the PR.

**Commits:** `fix(landing): <what> (R3 audit)` (only for audit fixes);
`docs(r3): figma-fidelity agents audit the RESULT Landing body [skip deploy]`;
`docs(redesign): R3 docs, accepted deviations and evidence [skip deploy]`;
`docs(redesign): R3 PR open [skip deploy]`.

**Done when:**
- [ ] Every audit finding is fixed or recorded (step 2).
- [ ] `docs/REDESIGN_PLAN.md` diff: five ticks, the R3 row, the Flora row and Ship item, the
      curved-title note, the ended R0 deviation 8, the backdrop note, the R3 deviations.
- [ ] `gh pr view` shows `isDraft: false`, base `feat/redesign`; every image renders inline on
      the PR page.

**Planning dry run of step 1 (2026-12-06):** 36 MATCH, 9 ACCEPTED, 2 MISMATCH, 2 PARTIAL,
1 UNKNOWN. MISMATCH: map picture under captions and waves; captions under waves → fixed (D18).
PARTIAL: footer 1px high (`margin-top: -1px`) → fixed (D13); captions not read aloud → intended
deviation 7. UNKNOWN: visitor photo source → `gate-band.jpg` is Figma fill `439eed5e…` (D9). The
fixes are in Appendix B; the re-run gave 22/22 rows PASS, 9/9 states, the four other pages
0 px differ.

## Test plan (milestone)

1. Every task's test plan, in order, on the production server (*Test environment*).
2. `/` at 1440: all 22 `measure` rows PASS, page height 5553 ± 2.
3. `/` at 1280, 1200, 1199, 1080, 760 and 390: no horizontal scroll, no overflow; 1280 centred
   (D7); below 1200 stacked per D14 (screenshots checked by the main session).
4. Accessibility: headings `H1` "Explore the Makiling Botanic Gardens", `H2` "Get to know our
   featured plants", `H2` "Simple steps to plan your visit", four `H3` steps; the title and map
   images have the alts from Appendix A; decor images are `alt=""` + `aria-hidden`; both buttons
   and the map link are reachable with Tab and show focus rings.
5. States (T2 `states`): button hovers, map link focus ring, decor never covers a link, the map
   picture opens `/map2`. Book Now still uses `booking_url` (set it in `/admin/settings`, reload
   `/`: the button opens it in a new tab; clear it: the button goes to `/faq`).
6. Regression: `/about`, `/faq`, `/species`, `/map2` at 1440 pixel-identical to the baseline
   (T2, T3); `npm run build` passes after each task.
7. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding fixed
   or recorded, and the Old | New | Figma images plus the 1280/1080/390 shots inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| ITC Flora unlicensed for web use | REDESIGN_PLAN Risks (accepted) | The hero title SVG (and the existing captions) carry outlined glyphs, so a swap re-exports them; the Ship item and the Flora decision row name them | T4P.1, T4P.3 |
| Text-in-image heading is not selectable | New (D2, owner-chosen) | `alt` gives the `h1` its name; `measure` lists the headings | T2 headings check |
| Layers stacked differently from Figma (map under the captions) | New (dry-run audit, D18) | z-index order copied from the Figma group order | T4 audit |
| Decor placed from node boxes lands tens of px off | New (found in planning, D6) | Positions taken from the frame render and pinned by 22 `measure` rows (±1 for decor) | T2 measure |
| 1200–1439 widths crop or misplace the composition | New (at base it is left-anchored and clipped) | Centre-relative `left` values (D7); `measure 1280/1200` must show no overflow; 1280 shot checked | T2 steps 3–4 |
| The stacked layout below 1200 regresses | New (D14) | `measure 1199/1080/760/390` no overflow; 1080/390 shots checked | T2 steps 3–4 |
| Replacing the Landing CSS block breaks another page | New | Anchor-checked script (exactly one match each); the block holds only Landing selectors; `regress` + zero-pixel comparisons of four pages | T2 step 3, T3 step 1.5 |
| Deleting `CurvedTitle` or the two images breaks a reference | New (D4, D15) | Before/after `git grep` (After must be empty); build in `serve` | T3 |
| Backdrop centring changes other pages | New (D8) | Only the `landing` variant gets the rule; other pages pixel-identical | T2 step 3 |
| Map picture weight (≈278 KB) and staleness | New (D5) | Below the fold, one file; R1 replaces it (REDESIGN_PLAN R1 checklist already lists it) | T1 size check |
| Lazy images blank in full-page shots | Vault trap | `measure` forces every image eager and waits; the map picture is not lazy | T2 |
| A stray dev server or another project's DB answers the tests | Vault trap | Only `next start` on 127.0.0.1:3001 and `r3-pg` on 5433; 5432 untouched | Test environment |
| `pkill -f` kills the wrong process (or the calling shell) | New (happened in planning) | `r3.sh` stops only its own process group (`server.pid`); rule 6 forbids `pkill -f` | Test environment |
| Smooth scrolling makes pointer tests sample the wrong element | New (found in planning) | `states.mjs` scrolls with `behavior: "instant"` | T2 step 5 |
| A find text no longer matches | New | Tasks run in order; finds are unique at `46107a1`; the plan says stop and report | every task |
| Re-placing places / 3D map performance / dropped `inquiries` | REDESIGN_PLAN Risks, R5 | Not touched by R3 (no data change; R1 owns the map) | — |

## Traceability

| R3 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| Hero | T1 (title SVG), T2 | `t2-home-figma.jpg` / `t4-home-figma.jpg` region 1; `measure` rows title/lede/buttons PASS; `t2-states.md`; audit hero table; build pass |
| "find your way…" section with the interim Figma map picture (`I550:770;530:409`) linking to the Explore Map target (`/map2` until R1) | T1 (map picture, ground), T2 | Region 2; `measure` rows ground/waves/captions/map PASS; `states` map link → `/map2`; audit map table |
| "Get to know our featured plants" photo band | T2 | Region 3; rows plant band/featured PASS; audit featured table |
| "Simple steps to plan your visit" (4 steps) + visitor group photo | T2 | Region 4; rows steps/photo/footer PASS; 1280/1080/390 shots; audit steps and footer tables |
| *(added at approval)* `CurvedTitle` component and the unused Landing images (`garden-map.jpg`, `plant-band.jpg`) removed (R3 D4, D15) | T3 | `t3-cleanup-compare.md` (After: no matches); build pass; other pages 0 px differ |

## Open questions

- **For MBG (not blocking):** none new. The Landing copy is Figma's.
- **For the owner:** none beyond plan approval. Answers are in D2–D4 (2026-12-06). Worth a
  second look: D7 (centred composition at 1200–1439 instead of a scaled one), D8 (centring the
  Landing backdrop photo, which moves it ≈206px against today's page) and D5 (2× map picture,
  ≈278 KB, for an interim asset).

## After approval (planning session, not the build)

On `feat/landing-redesign`, one commit `docs(redesign): R3 Landing plan [skip deploy]` with this
file (Status line → "approved by the owner (<date>)") and these `docs/REDESIGN_PLAN.md` edits:

**A.1 `docs/REDESIGN_PLAN.md`** (line 171 at `46107a1`). Find:

````text
| R3 | Landing | `feat/landing-redesign` | | Not started | |
````

Replace with:

````text
| R3 | Landing | `feat/landing-redesign` | [R3-landing.md](redesign/R3-landing.md) | In progress | |
````

**A.2 `docs/REDESIGN_PLAN.md`** (line 221 at `46107a1`). Find:

````text
- [ ] "Simple steps to plan your visit" (4 steps) + visitor group photo
````

Replace with:

````text
- [ ] "Simple steps to plan your visit" (4 steps) + visitor group photo
- [ ] `CurvedTitle` component and the unused Landing images (`garden-map.jpg`, `plant-band.jpg`) removed (R3 D4, D15)
````

Then push, open a **draft** PR into `feat/redesign` (body linking this plan, no AI attribution),
and update the vault Handoff ("Next: R3 T1", PR link).

## Appendix A — `app/page.jsx` after T2

```jsx
import Image from "next/image";

import ForestBackdrop from "./ForestBackdrop";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import { getSiteSettings } from "../lib/content";

export const dynamic = "force-dynamic";

const PLAN_STEPS = [
  {
    number: "01",
    title: "Check the guidelines",
    body: "Read the do's and don'ts before you go.",
  },
  {
    number: "02",
    title: "Book your slot",
    body: "Reserve a walk-in, group tour, or rental.",
  },
  {
    number: "03",
    title: "Travel to MBG",
    body: "Find the route from Manila or around Laguna.",
  },
  {
    number: "04",
    title: "Explore and enjoy",
    body: "Follow the trails and meet the collection.",
  },
];

// The Explore Map target until R1 moves the new map to /map (docs/REDESIGN_PLAN.md).
const MAP_HREF = "/map2";

// RESULT Landing frame 550:770 (docs/redesign/R3-landing.md).
export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <div className="page landing-page page--forest">
      <ForestBackdrop shade={0.52} height={1508} variant="landing" priority />
      <SiteNav active="/" bookingUrl={settings.booking_url} />

      <div className="landing">
        <section className="landing-hero" aria-labelledby="hero-title">
          <div className="landing-hero__content">
            <h1 className="landing-hero__title" id="hero-title">
              {/* Figma 606:1137 exported as SVG (outlined ITC Flora + texture), R3 D2. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="landing-hero__title-img"
                src="/images/home/titles/hero.svg"
                alt="Explore the Makiling Botanic Gardens"
                width={952}
                height={169}
              />
            </h1>
            <p className="landing-hero__lede">
              Discover the natural wonders of Makiling Botanic Gardens, a living
              sanctuary nestled in the slopes of Mount Makiling. Explore its rich
              biodiversity, encounter diverse plant species, and experience the beauty
              of the Philippine forest ecosystem.
            </p>
            <div className="landing-hero__actions">
              <a className="btn btn--paper" href={MAP_HREF}>
                Explore the Map
              </a>
              <a className="btn btn--ghost" href="/species">
                Meet a Plant
              </a>
            </div>
          </div>
        </section>

        <div className="landing-mid">
          {/* Figma 272:511: the dark ground with the wavy top edge. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-ground"
            src="/images/home/landing-ground.svg"
            alt=""
            aria-hidden="true"
            width={1440}
            height={4528}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--top"
            src="/images/decor/wave-top.svg"
            alt=""
            aria-hidden="true"
            width={1449}
            height={407}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-script landing-script--top"
            src="/images/decor/script-top.svg"
            alt=""
            aria-hidden="true"
            width={726}
            height={343}
          />

          {/* Interim map picture (Figma I550:770;530:409, with its shadow) until R1. */}
          <a
            className="landing-map"
            href={MAP_HREF}
            aria-label="Open the interactive map"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="landing-map__img"
              src="/images/home/landing-map.webp"
              alt="Map of the Makiling Botanic Gardens"
              width={704}
              height={903}
            />
          </a>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-script landing-script--bottom"
            src="/images/decor/script-bottom.svg"
            alt=""
            aria-hidden="true"
            width={793}
            height={375}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--mid"
            src="/images/decor/wave-mid.svg"
            alt=""
            aria-hidden="true"
            width={1449}
            height={407}
          />

          <div className="landing-photo landing-photo--plants" aria-hidden="true">
            <Image
              className="landing-photo__img"
              src="/images/home/plant-band.webp"
              alt=""
              width={1440}
              height={1118}
              sizes="100vw"
            />
          </div>

          <section
            className="landing-featured"
            id="featured"
            aria-labelledby="featured-title"
          >
            <h2 className="landing-featured__title" id="featured-title">
              Get to know our featured plants
            </h2>
          </section>

          <section className="landing-plan" id="plan" aria-labelledby="plan-title">
            <h2 className="landing-plan__title" id="plan-title">
              Simple steps to plan your visit
            </h2>
            <ol className="landing-plan__steps">
              {PLAN_STEPS.map((step) => (
                <li className="landing-step" key={step.number}>
                  <span className="landing-step__number">{step.number}</span>
                  <h3 className="landing-step__title">{step.title}</h3>
                  <p className="landing-step__body">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="landing-photo landing-photo--gate" aria-hidden="true">
            <Image
              className="landing-photo__img"
              src="/images/home/gate-band.jpg"
              alt=""
              width={2400}
              height={1600}
              sizes="100vw"
            />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--footer"
            src="/images/decor/wave-footer.svg"
            alt=""
            aria-hidden="true"
            width={1874}
            height={552}
          />
        </div>

        <SiteFooter band={false} />
      </div>
    </div>
  );
}
```

## Appendix B — Landing CSS block (`node_modules/.cache/r3/landing-block.css`)

```css
/* Landing page (RESULT 550:770; docs/redesign/R3-landing.md) ------------- */
.landing-page {
  background: var(--green-deep);
}

/* Figma's FILL centres the photo in the 1508-tall box (R3 D8); other pages keep "center top". */
.forest-backdrop--landing .forest-backdrop__photo {
  object-position: center;
}

/* Below 1200px the sections stack in document order. From 1200px the page is
 * Figma's fixed 1440x5553 composition (media query at the end of this block),
 * centred: x positions are offsets from the middle of the viewport, so 1200-1439
 * crops the decor evenly on both sides (R3 D7). */
.landing {
  position: relative;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  overflow: hidden;
  background: transparent;
}

.landing-hero {
  position: relative;
  padding: 72px 20px 80px;
  overflow: hidden;
  background: transparent;
  color: var(--cream);
}

/* Figma 271:430: a faint green wash over the hero photo. */
.landing-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(32, 46, 19, 0.01) 21%,
    rgba(32, 46, 19, 0.11) 96%
  );
  pointer-events: none;
}

.landing-hero__content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.landing-hero__title {
  margin: 0;
  line-height: 0;
}

.landing-hero__title-img {
  display: block;
  width: 952px;
  max-width: 100%;
  height: auto;
}

.landing-hero__lede {
  width: 100%;
  max-width: 895px;
  margin: 40px 0 0;
  color: var(--paper);
  font-size: 18px;
  line-height: 24px;
}

.landing-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 32px;
}

/* Figma's buttons are fixed-width frames (150 and 167) with the label centred. */
.landing-hero__actions .btn {
  padding-inline: 0;
}

.landing-hero__actions .btn--paper {
  width: 150px;
}

.landing-hero__actions .btn--ghost {
  width: 167px;
}

.landing-mid {
  position: relative;
  padding-bottom: 1px;
  background: linear-gradient(0deg, #8c8c51 0%, var(--ink) 78%);
}

.landing-ground,
.landing-script,
.landing-wave {
  display: none;
}

.landing-map {
  display: block;
  width: min(704px, 80vw);
  margin: 0 auto;
  padding: 48px 0;
}

.landing-map__img {
  display: block;
  width: 100%;
  height: auto;
}

.landing-map:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 4px;
}

/* No fill: the plant band's transparent wavy top shows the ground behind it. */
.landing-photo {
  position: relative;
  overflow: hidden;
}

.landing-photo--plants {
  height: 60vw;
  max-height: 640px;
}

.landing-photo--gate {
  height: 42vw;
  max-height: 480px;
}

.landing-photo__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Figma 271:509's tint over the visitor photo. */
.landing-photo--gate::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(37, 43, 22, 0.13) 0%,
    rgba(32, 46, 19, 0.13) 100%
  );
}

.landing-featured {
  padding: 56px 20px;
  background: linear-gradient(180deg, var(--green-deep) 0%, var(--ink) 100%);
}

.landing-featured__title {
  max-width: 780px;
  margin: 0;
  color: #e6e6dc;
  font-size: clamp(28px, 5vw, 40px);
  font-weight: 700;
  line-height: 1.15;
  text-transform: uppercase;
  text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}

.landing-plan {
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding: 56px 20px;
  background: var(--ink);
}

.landing-plan__title {
  max-width: 900px;
  margin: 0;
  color: var(--paper);
  font-family: var(--font-display);
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
}

.landing-plan__steps {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.landing-step {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 24px;
  border-top: 1px solid var(--green-mid);
}

.landing-step__number {
  color: var(--sage);
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.06em;
}

.landing-step__title {
  margin: 0;
  color: var(--paper);
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
}

.landing-step__body {
  margin: 0;
  color: var(--sage);
  font-size: 14px;
  line-height: 20px;
}

@media (min-width: 700px) {
  .landing-plan__steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  /* Nav sits over the hero, as in the frame (nav y0, hero photo y0). */
  .landing-page .nav {
    position: absolute;
    inset: 0 0 auto 0;
    z-index: 20;
    background: rgba(26, 37, 15, 0.94);
  }

  .landing {
    height: 5553px;
  }

  .landing-hero {
    position: absolute;
    inset: 0 0 auto 0;
    height: 1471px;
    padding: 0;
  }

  /* Title glyphs at y 384 (export of 606:1137), lede text at 616, buttons at 736. */
  .landing-hero__content {
    position: absolute;
    inset: 384px 0 auto;
  }

  .landing-hero__lede {
    margin-top: 63px;
    font-size: 20px;
    line-height: 26px;
  }

  .landing-hero__actions {
    margin-top: 42px;
  }

  .landing-mid {
    position: static;
    padding: 0;
    background: none;
  }

  .landing-ground,
  .landing-wave,
  .landing-script {
    display: block;
    position: absolute;
    max-width: none;
    pointer-events: none;
  }

  /* Figma 272:511 at y 1025.5: below the hero, above the backdrop. */
  .landing-ground {
    top: 1025.5px;
    left: calc(50% - 720px);
    z-index: 1;
    width: 1440px;
    height: 4528px;
  }

  /* Decor positions are where each Figma export's pixels sit in the 1440 frame
     (located on the frame render, R3 D6). */
  /* Figma's group 570:883 stacks waves, then captions, then the map on top. */
  .landing-wave {
    z-index: 5;
  }

  .landing-wave--top {
    top: 1092px;
    left: calc(50% - 565px);
    width: 1449px;
    height: 407px;
  }

  .landing-wave--mid {
    top: 2506px;
    left: calc(50% - 864px);
    width: 1449px;
    height: 407px;
  }

  .landing-wave--footer {
    top: 5047px;
    left: calc(50% - 989px);
    width: 1874px;
    height: 552px;
  }

  .landing-script {
    z-index: 6;
  }

  .landing-script--top {
    top: 1253px;
    left: calc(50% - 340px);
    width: 726px;
    height: 343px;
  }

  .landing-script--bottom {
    top: 2263px;
    left: calc(50% - 316px);
    width: 793px;
    height: 375px;
  }

  .landing-map {
    position: absolute;
    top: 1450px;
    left: calc(50% - 355px);
    z-index: 7;
    width: 704px;
    margin: 0;
    padding: 0;
  }

  .landing-photo {
    position: absolute;
    left: 0;
    z-index: 2;
    width: 100%;
    max-height: none;
  }

  .landing-photo--plants {
    top: 2657px;
    height: 1118px;
  }

  .landing-photo--gate {
    top: 4333px;
    height: 740px;
  }

  .landing-featured {
    position: absolute;
    top: 3587px;
    left: 0;
    z-index: 3;
    width: 100%;
    height: 188px;
    padding: 96px 64px 0;
    background: linear-gradient(
      180deg,
      rgba(125, 145, 74, 0) 0%,
      rgba(37, 43, 22, 0.59) 67%
    );
  }

  .landing-featured__title {
    max-width: none;
    font-size: 40px;
    line-height: 46px;
  }

  .landing-plan {
    position: absolute;
    top: 3775px;
    left: 0;
    z-index: 3;
    width: 100%;
    height: 558px;
    gap: 85px;
    padding: 197px 64px 0;
  }

  .landing-plan__title {
    max-width: none;
    line-height: 46px;
  }

  .landing-plan__steps {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  /* Figma 506:717: a 480-tall footer with the 372-tall New Footer centred in it. */
  .landing .footer {
    position: absolute;
    top: 5073px;
    left: 0;
    margin-top: 0;
    z-index: 4;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 480px;
  }
}

```

## Appendix C — `node_modules/.cache/r3/r3_css.py`

```python
# R3 CSS edits for app/globals.css (docs/redesign/R3-landing.md, Appendix C). Not committed.
# python3 -I r3_css.py t2 app/globals.css <landing-block.css>   (T2: the Landing block)
# python3 -I r3_css.py t3 app/globals.css                       (T3: the CurvedTitle rules)
# A cut deletes the lines from the start anchor up to (not including) the end anchor and
# puts the block there, followed by exactly one blank line. Every anchor must match
# exactly one whole line, or the script stops without writing.
import sys

mode, path = sys.argv[1], sys.argv[2]
lines = open(path, encoding="utf-8").read().split("\n")


def find(text):
    hits = [i for i, line in enumerate(lines) if line == text]
    if len(hits) != 1:
        sys.exit(f"STOP: anchor {text!r} matches {len(hits)} lines (want 1); nothing written")
    return hits[0]


def cut(start, end, insert=()):
    s, e = find(start), find(end)
    if e <= s:
        sys.exit(f"STOP: {end!r} is not after {start!r}; nothing written")
    removed = e - s
    new = list(insert)
    if new and new[-1] != "":
        new.append("")
    lines[s:e] = new
    print(f"cut {start!r} .. {end!r}: {removed} lines out, {len(new)} in")


if mode == "t2":
    block = open(sys.argv[3], encoding="utf-8").read().rstrip("\n").split("\n")
    cut(
        "/* Landing page (UPDATED HI-FRAME canvas 270:393) ----------------------- */",
        ".section-eyebrow {",
        block,
    )
elif mode == "t3":
    cut(
        "/* Heading on an SVG path (app/CurvedTitle.jsx). */",
        "/* Every Figma page frame is 1440 wide, so the whole page — nav, sections and",
    )
else:
    sys.exit("usage: r3_css.py t2|t3 <globals.css> [<landing-block.css>]")

open(path, "w", encoding="utf-8").write("\n".join(lines))
print(f"wrote {path}: {len(lines)} lines")
```

## Appendix D — `node_modules/.cache/r3/measure.mjs`

```js
// R3 layout check for / (docs/redesign/R3-landing.md, Appendix D). Not committed: it lives
// in node_modules/.cache/r3/. Run it through r3.sh: bash node_modules/.cache/r3/r3.sh measure <width> [<png>|-]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", shot] = process.argv.slice(2);
const width = Number(widthArg);

// Expected boxes at 1440 (Figma frame 550:770, 1440x5553): [selector, x, y, w, h, tolerance].
// null = not checked. Decor positions are where each export's pixels sit on the frame render.
const EXPECT = [
  [".nav", 0, 0, 1440, 118, 2],
  [".landing-hero__title-img", 244, 384, 952, 169, 2],
  [".landing-hero__lede", 273, 616, 895, 78, 3],
  [".landing-hero__actions .btn--paper", 554, 736, 150, 47, 3],
  [".landing-hero__actions .btn--ghost", 720, 736, 167, 47, 3],
  [".landing-ground", 0, 1026, 1440, 4528, 1],
  [".landing-wave--top", 155, 1092, 1449, 407, 1],
  [".landing-script--top", 380, 1253, 726, 343, 1],
  [".landing-map", 365, 1450, 704, 903, 1],
  [".landing-script--bottom", 404, 2263, 793, 375, 1],
  [".landing-wave--mid", -144, 2506, 1449, 407, 1],
  [".landing-photo--plants", 0, 2657, 1440, 1118, 1],
  [".landing-featured", 0, 3587, 1440, 188, 1],
  [".landing-featured__title", 64, 3683, null, 46, 2],
  [".landing-plan", 0, 3775, 1440, 558, 1],
  [".landing-plan__title", 64, 3972, 1312, 46, 2],
  [".landing-step", 64, 4103, 304, 109, 3],
  [".landing-step:nth-child(4)", 1072, 4103, 304, 109, 3],
  [".landing-photo--gate", 0, 4333, 1440, 740, 1],
  [".landing-wave--footer", -269, 5047, 1874, 552, 1],
  [".footer", 0, 5073, 1440, 480, 0],
  [".footer__body", 0, 5127, 1440, 372, 2],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
// Load lazy images (the footer logo, the photo bands) before checks and shots (vault trap).
await page.evaluate(() =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; });
    }),
  ),
);
await page.waitForLoadState("networkidle");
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
  // The decor (ground, waves, captions) overflows on purpose and is clipped by .landing.
  const overflow = [...document.querySelectorAll(".page *")]
    .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && el.getClientRects().length)
    .filter((el) => !el.closest(".forest-backdrop, .landing-ground, .landing-wave, .landing-script"))
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`)
    .slice(0, 20);
  const headings = [...document.querySelectorAll("h1, h2, h3")].map((h) => {
    const img = h.querySelector("img");
    return `${h.tagName}: ${(h.textContent.trim() || (img && img.alt) || "").replace(/\s+/g, " ")}`;
  });
  const images = [...document.querySelectorAll(".page img")]
    .filter((i) => !i.closest(".forest-backdrop"))
    .map((i) => `${i.getAttribute("src")} alt="${i.alt}" ok=${i.complete && i.naturalWidth > 0}`);
  const links = [...document.querySelectorAll(".landing a")]
    .filter((a) => !a.closest(".footer"))
    .map((a) => `${a.textContent.trim() || a.getAttribute("aria-label")} -> ${a.getAttribute("href")}`);
  return {
    pageHeight: document.documentElement.scrollHeight,
    hscroll: document.documentElement.scrollWidth > innerWidth,
    boxes, overflow, headings, images, links,
  };
}, EXPECT.map((e) => e[0]));

const heightOk = Math.abs(data.pageHeight - 5553) <= 2;
console.log(`width ${width}, page height ${data.pageHeight}` + (width === 1440 && new URL(url).pathname === "/" ? ` ${heightOk ? "PASS" : "FAIL"} (Figma 5553 ±2)` : ""));
let passed = 0;
for (const [sel, x, y, w, h, tol] of EXPECT) {
  const b = data.boxes[sel];
  if (!b) { console.log(`MISSING ${sel}`); continue; }
  if (width !== 1440) { console.log(`  ${sel} ${JSON.stringify(b)}`); continue; }
  const bad = [["x", x], ["y", y], ["w", w], ["h", h]]
    .filter(([k, v]) => v !== null && Math.abs(b[k] - v) > tol)
    .map(([k, v]) => `${k}=${b[k]} (want ${v}±${tol})`);
  if (!bad.length) passed += 1;
  console.log(`${bad.length ? "FAIL" : "PASS"} ${sel} ${JSON.stringify(b)} ${bad.join(" ")}`);
}
if (width === 1440) console.log(`rows: ${passed} PASS, ${EXPECT.length - passed} FAIL or MISSING`);
console.log(`horizontal scroll: ${data.hscroll ? "YES" : "none"}`);
console.log(`overflow past the viewport: ${data.overflow.length ? data.overflow.join(", ") : "none"}`);
console.log("headings:\n  " + data.headings.join("\n  "));
console.log("images:\n  " + data.images.join("\n  "));
console.log("links:\n  " + data.links.join("\n  "));
if (shot) { await page.screenshot({ path: shot, fullPage: true }); console.log(`screenshot ${shot}`); }
await browser.close();
```

## Appendix E — `node_modules/.cache/r3/states.mjs`

```js
// R3 interaction checks for / at 1440 (docs/redesign/R3-landing.md, Appendix E). Not committed.
// Run it through r3.sh: bash node_modules/.cache/r3/r3.sh states
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const url = process.argv[2];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await page.goto(url, { waitUntil: "networkidle" });
const out = [];
const check = (ok, what, got) => out.push(`${ok ? "PASS" : "FAIL"} ${what}${got === undefined ? "" : ` (${got})`}`);
const style = (sel, prop) => page.$eval(sel, (el, p) => getComputedStyle(el)[p], prop);
const PINK = "rgb(240, 145, 171)";

const explore = ".landing-hero__actions .btn--paper";
const meet = ".landing-hero__actions .btn--ghost";
check(await page.$eval(explore, (a) => a.getAttribute("href")) === "/map2", "Explore the Map -> /map2");
check(await page.$eval(meet, (a) => a.getAttribute("href")) === "/species", "Meet a Plant -> /species");
check(await page.$eval(".landing-map", (a) => a.getAttribute("href")) === "/map2", "map picture -> /map2");

await page.hover(explore);
await page.waitForTimeout(300);
let bg = await style(explore, "backgroundColor");
check(bg === PINK, "Explore the Map hover fill is pink", bg);
await page.hover(meet);
await page.waitForTimeout(300);
let c = await style(meet, "color");
check(c === PINK, "Meet a Plant hover text is pink", c);

await page.mouse.move(5, 5);
await page.focus(".landing-map");
await page.keyboard.press("Shift+Tab");
await page.keyboard.press("Tab");
const ring = await page.$eval(".landing-map", (a) => {
  const s = getComputedStyle(a);
  return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor} focus=${a.matches(":focus-visible")}`;
});
check(ring === "solid 2px rgb(233, 233, 145) focus=true", "map link keyboard focus ring (cream)", ring);

// Decor never catches the pointer: the centre of each link below a wave is the link itself.
for (const sel of [".footer__col--explore a", ".landing-map"]) {
  const hit = await page.$eval(sel, (el) => {
    // The site scrolls smoothly (layout.jsx), so scroll instantly before sampling.
    const r = el.getBoundingClientRect();
    scrollTo({ top: r.top + scrollY + r.height / 2 - innerHeight / 2, behavior: "instant" });
    const b = el.getBoundingClientRect();
    const top = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
    return top === el || el.contains(top);
  });
  check(hit, `${sel} is clickable (no decor on top)`);
}

const [resp] = await Promise.all([page.waitForNavigation(), page.click(".landing-map")]);
check(new URL(page.url()).pathname === "/map2" && resp.status() === 200, "map picture click opens /map2", `${new URL(page.url()).pathname} ${resp.status()}`);

console.log(out.join("\n"));
console.log(`${out.filter((l) => l.startsWith("PASS")).length}/${out.length} PASS`);
await browser.close();
```

## Appendix F — `node_modules/.cache/r3/r3.sh`

```bash
#!/usr/bin/env bash
# R3 test helper (docs/redesign/R3-landing.md, Appendix F). Not committed: it lives in
# node_modules/.cache/r3/. Every Bash tool call starts a new shell, so this script sets the
# whole environment itself; never rely on an `export` from an earlier call.
#
#   bash node_modules/.cache/r3/r3.sh <command> [args]
#
# Anyone (grunt or main):
#   serve                      stop :3001, npm run build, start next on 127.0.0.1:3001
#   stop                       stop the :3001 server this script started (by its process group)
#   measure <width> [<png>|-] [<path>]   layout check (default path /); <png> = full-page shot
#   states                     hover, focus and link checks on / at 1440 (PASS/FAIL)
#   regress <prefix>           1440 shots of /about, /faq, /species, /map2 for a side-effect check
#   compare <old> <new> <task-dir> <task> [<figma-json>]   scripts/evidence/compare.sh for /
# Main session only (grunt's rules forbid Docker and db:migrate/db:seed):
#   db-up                      start r3-pg on 127.0.0.1:5433, migrate, seed
#   db-down                    stop r3-pg (it was started with --rm, so it is deleted)
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
H=node_modules/.cache/r3
DB=postgres://mbg:mbgpass@127.0.0.1:5433/mbg
BASE=http://127.0.0.1:3001
export DATABASE_URL=$DB          # overrides .env.local (Next never replaces a set variable)
export CHROMIUM=/usr/bin/chromium-browser
PLAYWRIGHT_MODULE=$(dirname "$(find ~/.npm/_npx -path '*/node_modules/playwright/package.json' 2>/dev/null | head -1)")
if [ ! -f "$PLAYWRIGHT_MODULE/package.json" ]; then
  echo "STOP: no Playwright in ~/.npm/_npx; run 'npx -y playwright --version' once, then retry"; exit 1
fi
export PLAYWRIGHT_MODULE

stop_server() {
  if [ -f "$H/server.pid" ]; then
    kill -- "-$(cat "$H/server.pid")" 2>/dev/null || true
    rm -f "$H/server.pid"
    sleep 1
  fi
  if ss -ltn 'sport = :3001' | grep -q LISTEN; then
    echo "STOP: something else listens on :3001; free it, then retry"; exit 1
  fi
}

cmd=${1:-}
shift || true
case "$cmd" in
  stop)
    stop_server
    ;;
  serve)
    stop_server
    if ! npm run build >"$H/build.log" 2>&1; then tail -40 "$H/build.log"; exit 1; fi
    echo "--- build OK; last 15 lines of $H/build.log ---"; tail -15 "$H/build.log"; echo "---"
    setsid npx next start -p 3001 -H 127.0.0.1 >"$H/serve.log" 2>&1 </dev/null &
    echo $! >"$H/server.pid"
    for _ in $(seq 60); do
      if curl -sf -o /dev/null "$BASE/"; then echo "serving $(git rev-parse --short HEAD)$(git diff --quiet HEAD || echo ' + uncommitted changes') on $BASE"; exit 0; fi
      sleep 1
    done
    echo "STOP: the server did not answer on $BASE/"; tail -20 "$H/serve.log"; exit 1
    ;;
  measure)
    shot=${2:-}; [ "$shot" = "-" ] && shot=""
    node "$H/measure.mjs" "$BASE${3:-/}" "${1:?width}" $shot
    ;;
  states)
    node "$H/states.mjs" "$BASE/"
    ;;
  regress)
    for p in about faq species map2; do
      node "$H/measure.mjs" "$BASE/$p" 1440 "${1:?prefix}-$p-1440.png" | grep -E '^(width|horizontal|overflow|screenshot)'
    done
    ;;
  compare)
    old=${1:?old ref} new=${2:?new ref} dir=${3:?task dir} task=${4:?task}
    stop_server
    if [ -n "${5:-}" ]; then
      FIGMA_CONFIG=$5 scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" home=/
    else
      scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" home=/
    fi
    ;;
  db-up)
    if ! docker ps --format '{{.Names}}' | grep -qx r3-pg; then
      docker run -d --rm --name r3-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass \
        -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine >/dev/null
    fi
    timeout 60 bash -c 'until docker exec r3-pg pg_isready -U mbg -q; do sleep 1; done'
    npm run -s db:migrate
    ADMIN_EMAIL=admin@example.test ADMIN_PASSWORD=r3-test-pass ADMIN_NAME="R3 test" npm run -s db:seed
    ;;
  db-down)
    docker stop r3-pg
    ;;
  *)
    sed -n 2,17p "$0"; exit 2
    ;;
esac
```

## Appendix G — `docs/evidence/r3/t2/t2-figma.json` (T2 step 7)

```json
{
  "task": "t2",
  "title": "R3 Landing page",
  "oldRef": "<T1>",
  "newRef": "<T2>",
  "pages": [
    {
      "name": "home",
      "old": "/",
      "new": "/",
      "label": "/",
      "figma": "figma-src/r3-figma-landing.jpg",
      "figmaNode": "Landing 550:770",
      "regions": [
        {
          "title": "Hero",
          "old": {
            "sel": ".landing-hero__content"
          },
          "new": {
            "sel": ".landing-hero__content"
          },
          "figma": {
            "rect": [
              233,
              367,
              973,
              420
            ]
          },
          "oldText": "\"Wander through / Living stories at MBG\", left-aligned live Flora 64, one-line lede.",
          "newText": "Figma SVG title (D2), Figma lede and centred 150/167 buttons; title at y 384, buttons at 736.",
          "figmaText": "606:1137 Flora Bold 92 #E9E991 + texture; 271:418 Inter 20/26; 271:419 buttons."
        },
        {
          "title": "Find your way + map",
          "old": {
            "sel": ".landing",
            "y0": 676,
            "y1": 2389
          },
          "new": {
            "sel": ".landing",
            "y0": 1025,
            "y1": 2657
          },
          "figma": {
            "rect": [
              0,
              1025,
              1440,
              1632
            ]
          },
          "oldText": "Illustrated map card (garden-map.jpg) tilted -4 deg on the hero photo; no ground edge.",
          "newText": "Dark ground with wavy edge (272:511), interim Figma map picture with shadow linking to /map2, captions and waves at their Figma pixels (D6).",
          "figmaText": "Group 570:883: waves 275:526 / 275:670, captions 275:672 / 275:676, map I550:770;530:409."
        },
        {
          "title": "Featured plants band",
          "old": {
            "sel": ".landing",
            "y0": 2389,
            "y1": 3507
          },
          "new": {
            "sel": ".landing",
            "y0": 2657,
            "y1": 3775
          },
          "figma": {
            "rect": [
              0,
              2657,
              1440,
              1118
            ]
          },
          "oldText": "Plant photo band with the title and a \"See all species\" button.",
          "newText": "Title only (D3), with Figma's text shadow; band at y 2657.",
          "figmaText": "275:698 photo band + 275:701 title Inter Bold 40/46 #E6E6DC."
        },
        {
          "title": "Plan, visitors, footer",
          "old": {
            "sel": ".landing",
            "y0": 3507,
            "y1": 5393
          },
          "new": {
            "sel": ".landing",
            "y0": 3775,
            "y1": 5553
          },
          "figma": {
            "rect": [
              0,
              3775,
              1440,
              1778
            ]
          },
          "oldText": "Steps on a transparent band; footer 588 tall at y 4805 with the old footer wave.",
          "newText": "Steps on #1A250F at y 3775 (\"group tour, or rental\"), visitor photo at 4333, footer 480 tall at 5073, Figma footer wave.",
          "figmaText": "271:455 steps, 271:509 visitor photo, 506:717 footer, 282:725 wave."
        }
      ]
    }
  ]
}
```

## Appendix H — `docs/evidence/r3/t4/t4-figma.json` (T4 step 5)

```json
{
  "task": "t4",
  "title": "R3 Landing page (milestone)",
  "oldRef": "46107a1",
  "newRef": "<LAST>",
  "pages": [
    {
      "name": "home",
      "old": "/",
      "new": "/",
      "label": "/",
      "figma": "figma-src/r3-figma-landing.jpg",
      "figmaNode": "Landing 550:770",
      "regions": [
        {
          "title": "Hero",
          "old": {
            "sel": ".landing-hero__content"
          },
          "new": {
            "sel": ".landing-hero__content"
          },
          "figma": {
            "rect": [
              233,
              367,
              973,
              420
            ]
          },
          "oldText": "\"Wander through / Living stories at MBG\", left-aligned live Flora 64, one-line lede.",
          "newText": "Figma SVG title (D2), Figma lede and centred 150/167 buttons; title at y 384, buttons at 736.",
          "figmaText": "606:1137 Flora Bold 92 #E9E991 + texture; 271:418 Inter 20/26; 271:419 buttons."
        },
        {
          "title": "Find your way + map",
          "old": {
            "sel": ".landing",
            "y0": 676,
            "y1": 2389
          },
          "new": {
            "sel": ".landing",
            "y0": 1025,
            "y1": 2657
          },
          "figma": {
            "rect": [
              0,
              1025,
              1440,
              1632
            ]
          },
          "oldText": "Illustrated map card (garden-map.jpg) tilted -4 deg on the hero photo; no ground edge.",
          "newText": "Dark ground with wavy edge (272:511), interim Figma map picture with shadow linking to /map2, captions and waves at their Figma pixels (D6).",
          "figmaText": "Group 570:883: waves 275:526 / 275:670, captions 275:672 / 275:676, map I550:770;530:409."
        },
        {
          "title": "Featured plants band",
          "old": {
            "sel": ".landing",
            "y0": 2389,
            "y1": 3507
          },
          "new": {
            "sel": ".landing",
            "y0": 2657,
            "y1": 3775
          },
          "figma": {
            "rect": [
              0,
              2657,
              1440,
              1118
            ]
          },
          "oldText": "Plant photo band with the title and a \"See all species\" button.",
          "newText": "Title only (D3), with Figma's text shadow; band at y 2657.",
          "figmaText": "275:698 photo band + 275:701 title Inter Bold 40/46 #E6E6DC."
        },
        {
          "title": "Plan, visitors, footer",
          "old": {
            "sel": ".landing",
            "y0": 3507,
            "y1": 5393
          },
          "new": {
            "sel": ".landing",
            "y0": 3775,
            "y1": 5553
          },
          "figma": {
            "rect": [
              0,
              3775,
              1440,
              1778
            ]
          },
          "oldText": "Steps on a transparent band; footer 588 tall at y 4805 with the old footer wave.",
          "newText": "Steps on #1A250F at y 3775 (\"group tour, or rental\"), visitor photo at 4333, footer 480 tall at 5073, Figma footer wave.",
          "figmaText": "271:455 steps, 271:509 visitor photo, 506:717 footer, 282:725 wave."
        }
      ]
    }
  ]
}
```
