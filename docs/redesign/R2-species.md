# R2 — Species & Plants (detailed plan)

Status: **merged** into `feat/redesign` as `5fe4881` ([PR #27](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/27), 2026-12-06). T1–T6 done.

## Header

- **Delivers:** the Species page (`/species`) rebuilt to the RESULT frame `550:773`, and the plant
  pop-up from the Figma component set `648:6114` (variants `648:6113` "3d plant" and `648:6112`
  "plants", instance `673:7085`, pointed out by the owner on 2026-12-06):
  1. header: Figma's curved SVG title "EVERY PLANT HAS A NAME AND STORY!" and the lede;
  2. full-width yellow search pill;
  3. "Browse by area" sidebar: All, 3D Plant Models, then one entry per place with published
     plants and its count (places = the existing `map2_stations` until R1);
  4. results line + sort dropdown (3 sorts), one sorted card grid between two lines (D4, amended
     2026-12-06: no letter headings);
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
- **Read first (build sessions):** one session per task (rule 1). Every task session reads
  `AGENTS.md`, the vault project note's Traps and Handoff, this file's *How to follow this plan*,
  *Quick reference* and *Progress*, and then **only the task's own Read: line**. That line names
  the sections and appendices of this file, the parts of `docs/REDESIGN_PLAN.md` and
  `docs/redesign/R3-landing.md`, and the Next 16 docs the task needs; never read this whole file.
  The Next 16 docs (AGENTS.md requires them before code; T4 and T5 read them): `node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md`
  (`next/dynamic`; `ssr: false` works **only inside a Client Component**, so `PlantDetails` must be
  `"use client"`) and `node_modules/next/dist/docs/01-app/01-getting-started/04-linking-and-navigating.md`
  § *Native History API* (`window.history.replaceState` works with the App Router and does not
  reload the page).

## How to follow this plan (build session rules)

1. **One session per task, in order, T1 → T6.** Open a **new session** for each task on the model
   its *Progress* row gives, and start it with that task's start prompt (*Progress*). Choose the
   model when the session opens and keep it: switching models mid-session discards the prompt
   cache. The session reads only what *Read first* and the task's **Read:** line name. Each task
   starts from the previous task's done commit and ends when every box under its **Done when** is
   ticked and its *Progress* row reads `[x]`; then the session stops.
2. **Specs are exact.** Unlike R3, this plan gives component contracts, data shapes, CSS values and
   copy instead of whole files (the work is mostly new React state, not fixed positioning). Every
   value, name, path and string in the spec tables is binding. **If the spec does not cover a case
   you meet, stop and ask the owner; do not invent behaviour.** The migration SQL (Appendix A) and
   the fixture SQL (Appendix B) are verbatim.
3. **Copy is exact** (Appendix C). Straight apostrophes (`'`) everywhere except the curly quotes
   the results line puts around a search term (`“…”`).
4. **Who does what.** Grunt (`~/.claude/agents/grunt.md`, Haiku) runs the mechanical steps:
   greps, the `r2.sh` commands marked *grunt* in the Quick reference (serve, stop, measure, states,
   regress, modal, admin), `mkdir`, `magick`/`identify`, read-only `git status`/`git log`, and
   writing the **verbatim** helper files. Spawn grunt for **batches** of these steps and for
   commands with long output (build, `serve`, `measure`, `states`, `regress`, shots). A **single
   quick command** (`mkdir`, `ls`, `identify`, `head`, one `grep`, read-only `git status`/`git log`)
   runs inline in the main session: each grunt spawn starts cold and costs more than the command.
   Grunt's own rules forbid committing, pushing or any other
   git state change, Docker, migrations and seeding, so these are always **(main)**: `git add`,
   `git commit`, `git push`, `gh release`, `gh pr`, `r2.sh compare` (it creates git worktrees),
   `r2.sh db-up`/`fixture`/`db-down`, and `docker exec`. The main session also writes all code
   (including `states.mjs` in T4–T5 and `modal.mjs` in T5, which are specs, not verbatim files), the evidence JSON
   and the `.md` files other than command output, and judges screenshots and the audit. Each task's
   **Grunt** line names its prompts; start each prompt with: *"R2 Species build
   (docs/redesign/R2-species.md). The app under test runs on 127.0.0.1:3001 and the test database
   `r2-pg` on 127.0.0.1:5433, on purpose; the main session started the database. Run only what this
   prompt says, one command at a time, from the repo root, and return every output in full and
   unedited (the 200-word report limit does not apply). Do not run git commands that change state."*
   Give grunt every command in full in the prompt; do not ask it to "follow step N".
5. **Line numbers are hints, quoted text is the anchor.** Every `file:line` is at `b374b2e`, and
   earlier tasks move lines. Before each edit, find the quoted code or text; if it is not there,
   stop and ask. A line number that disagrees with the text loses.
6. **Every test command goes through `node_modules/.cache/r2/r2.sh`** (Appendix E), which sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` itself. Without it `next build`/`next start`
   read `.env.local` (another database; vault trap). A helper script you write yourself runs
   through `r2.sh run <script.mjs>` for the same reason.
7. **Never** run `npm run dev`, never use port 3000 or Postgres 5432 (another project's). Never stop
   a server with `pkill -f` (vault trap): `r2.sh stop` kills only its own process group.
8. **Commits (main only):** Conventional Commits with the subjects given, **no `Co-Authored-By`
   or other AI attribution line** (owner preference; this overrides any tool default). Docs-only
   commits end with `[skip deploy]`. Run `git status --short` before each commit and stage files
   by name (never `git add -A`). Do not push before T6. **T1–T5 each make two commits:**
   1. the **code commit**: the subject on the task's **Commit:** line, with the task's code and
      asset files only;
   2. the **done commit** `docs(redesign): R2 T<k> done [skip deploy]`: the task's evidence
      folder (`docs/evidence/r2/t<k>/`, plus `baseline/` in T1) and this file, with the Progress
      row (`[x]`, code commit short hash, one-line Outcome), the task's **Done when** boxes ticked,
      and the task's own header glyph changed from `◻` to `✅`.

   T6 lists its own commits.
9. **Test script bugs.** `states.mjs`, `modal.mjs` and `admin-flow.mjs` are written from specs, so a `FAIL` can be a
   bug in the script. Fix the script, never the expectation, and note the fix in the task's Outcome.
   The expectations in Appendices F and G come from the seed and the fixture and are checked
   against them (*Test environment*).

## Quick reference

**Helper:** `bash node_modules/.cache/r2/r2.sh <command>` (Appendix E). Run from the repo root.

| Command | Who | What it does |
|---------|-----|--------------|
| `db-up` | **main** | Start `r2-pg` (127.0.0.1:5433) if it is not running, migrate, seed (admin `admin@example.test` / `r2-test-pass`). Safe to re-run: that is also the "second `db:migrate`" check |
| `fixture` | **main** | Apply Appendix B (test content: new fields, gallery photos, a second plant in Tree World). Safe to re-run; it restores the test content after the T3 admin flow |
| `db-down` | **main** | Stop `r2-pg` (T6, last step) |
| `compare <old> <new> <dir> <task> [<figma-json>]` | **main** | `scripts/evidence/compare.sh` for `species=/species` (builds both refs in temporary git worktrees on :3011/:3012) |
| `serve` | grunt | Build and start `next start` on 127.0.0.1:3001; ends `serving <hash> on http://127.0.0.1:3001` |
| `stop` | grunt | Stop the :3001 server `serve` started |
| `measure <width> [<png>\|-]` | grunt | Layout check of `/species` (Appendix F rows; `-` = no screenshot) |
| `states` | grunt | Behaviour checks of `/species` at 1440 (Appendix G); `PASS`/`FAIL`/`SKIP` per line |
| `modal <png> <plant>` | grunt | Opens the pop-up of `<plant>` (common name) and saves a viewport shot; width from env `W` (default 1440), e.g. `W=390 bash node_modules/.cache/r2/r2.sh modal …` |
| `admin <png> <path>` | grunt | Logs in as the test admin and saves a 1440 full-page shot of `<path>` |
| `regress <prefix> [<baseline-prefix>]` | grunt | 1440 shots of `/`, `/about`, `/faq`, `/map2` to `<prefix>-<page>-1440.png`; with a baseline prefix it also prints `diff <page>: <AE>` per page (`0` = identical; ImageMagick may print `0 (0)`) |
| `run <script.mjs> [args]` | main | `node node_modules/.cache/r2/<script.mjs> http://127.0.0.1:3001 [args]` with the test environment |

**Stop and report to the owner** when: `serve` prints `STOP` or the build fails; a 1440
`measure` row prints `FAIL` after T4; `states` prints `FAIL` that is not a script bug (rule 9);
a `regress` diff is not `0` twice in a row (re-run `regress` once first); the migration fails;
`git status --short` shows a file the task does not list.

## Progress

`[x]` done · `[ ]` not done (not started or interrupted). Each task runs in its **own new
session** on the model below (rule 1); grunt (Haiku) takes the batched mechanical steps in every
task. Evidence goes in `docs/evidence/r2/t<k>/`; the pre-R2 shots in `docs/evidence/r2/baseline/`.

| Done | Task | Model (main session) | Code commit | Outcome |
|------|------|----------------------|-------------|---------|
| [x] | T1 Test setup, baseline shots, title asset | Sonnet 5.5 · medium | `f31366b` | `r2-pg` up and seeded (9 plants/5 stations); baselines: 1440→2848px, 1080→3603px, 390→5191px, no horizontal scroll at any width; `regress` baseline clean (home's `landing-wave` overflow is pre-existing, unrelated to R2); `species.svg` 1098×79 with one `feTurbulence`; three Figma JPEGs at spec sizes (1440×2457, 1001×774×2) |
| [x] | T2 Migration `0009_species_profile` + data layer | Opus 5.5 · high | `35dd722` | `0009_species_profile` applied once (second `db-up` skips it); fixture Jade Vine 3 / Rafflesia 1 photos; `getSpeciesPage()` checked on `r2-pg` (9 plants, places 1/2/1/1/1 in station order) and on defaults (4 plants, 4 places); old `/species` 2848px, no horizontal scroll; `regress` four `diff 0` |
| [x] | T3 Admin: new fields + photo gallery editor | Opus 5.5 · high | `d1acb3f` | Admin flow 9/9 ✅ (reorder keeps fixture paths, uploads on disk, removed/deleted files gone, 12-photo cap, 121-char family rejected); `next start` serves new uploads 404 (expected, nginx serves `/uploads/` in prod); fixture restored (Jade Vine 3 / Rafflesia 1); build OK; old `/species` 2848px, no horizontal scroll; `regress` four `diff 0` |
| [x] | T4 `/species` page (header, search, sidebar, sort, list, cards) | Opus 5.5 · high | `ebc262a`, `7de0d0c`, `139163f` | 1440 `rows: 15 PASS` after adding `display: flow-root` to `.species-head__title` (the image's 12px margin collapsed through the h1: title/lede 12px low); `footer gap` 127, accepted by the owner (the band's ≈−27px margin collapses with the 154px margin; the band's layout box sits at 154 as in Figma; the plan's note missed it); no horizontal scroll/overflow 1440…390; `states` 14/14 PASS, 16 SKIP; `regress` four `diff 0`; ≤760 is 1 card column per D22 (step 10's "2 columns at 760" contradicts D22/CSS spec); dead `page-header`/chip/search/empty-state/media-ph/map-placeholder/help-strip CSS removed. **Follow-up `7de0d0c` (owner, 2026-12-06):** letter headings dropped (D4 amended): one sorted grid between two 1px lines (also around the empty message); `measure` rows and `states` rows 03/07/08/09 updated (Appendices F, G); 1440 page 4988 → 2895px; re-run: 15 PASS, 14/14 PASS + 16 SKIP, four `diff 0`, compare regenerated **Follow-up `139163f` (owner, 2026-12-06):** with the full list the footer band fell below the 2250px backdrop, onto its 240px fade and the frame fill's light bottom (a light green strip); the backdrop now covers the whole page and the page fill is flat `--green-deep` (D27). Band checked on the photo at 1440/1080/390; Old \| New \| Figma in `t4-footer-species-figma.jpg` (`30fed67`) |
| [x] | T5 PlantDetails pop-up (tabs, gallery, prev/next) | Opus 5.5 · high | `b259bbc` | `states` 30/30 PASS on the first run (no script fixes; row 17: 0 of 24 first-load scripts contain `webgl2`, 1 after the 3D tab); pop-up box 1001×774 at 220,63 (1440), 1001×868 scrolling (1080), full screen (390); compares line up with Figma; `regress` four `diff 0`; build OK. The pop-up renders through a portal into `<body>` (`.species-browse` is a z-index 1 stacking context, so a backdrop inside it would sit under the nav, z-index 20). **Owner, 2026-12-06:** in the 380px viewer, `ModelViewer`'s bottom hint overlapped "Reset view" → the hint moves to the top centre inside `.plant-modal__viewer` only (`/map2` unchanged). Grunt hit its usage limit after the first check run; the main session re-ran serve/states/shots/regress after the CSS change |
| [x] | T6 Docs, audit, evidence, PR | Sonnet 5.5 · high | `8a8481a` | Audit: 46 MATCH, 26 ACCEPTED, 6 PARTIAL, 0 MISMATCH. 4 PARTIALs fixed in `8a8481a` (sort ▾ 13px SemiBold, 6px `#B9BEB3` scrollbar thumb, Uses bullets flush left, References without bullets); 2 recorded as intended deviations 11 (dash pattern) and 12 (pop-up stroke radius). Final `measure 1440` 15 PASS (footer gap 127, accepted in T4), `states` 30/30 PASS, build OK (checks ran on the tree that became `8a8481a`). Docs P.1–P.8, A.1–A.2, R.1–R.2, F.1–F.2. Evidence `t6-species-figma.jpg` (`b374b2e` → `8a8481a`). PR [#27](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/27) ready, base `feat/redesign`; run on Opus 5.5 |

**Start prompts.** Open a new session on the task's model, at the effort level given, and paste
its prompt as the first message. The next task to run is the first *Progress* row that is not
`[x]`.

**T1 — Sonnet 5.5, medium**
```text
Do R2 T1 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T1's Read line, use grunt for the steps marked grunt, and stop after T1's done commit.
```

**T2 — Opus 5.5, high**
```text
Do R2 T2 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T2's Read line, use grunt for the steps marked grunt, and stop after T2's done commit.
```

**T3 — Opus 5.5, high**
```text
Do R2 T3 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T3's Read line, use grunt for the steps marked grunt, and stop after T3's done commit.
```

**T4 — Opus 5.5, high**
```text
Do R2 T4 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T4's Read line, use grunt for the steps marked grunt, and stop after T4's done commit.
```

**T5 — Opus 5.5, high**
```text
Do R2 T5 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T5's Read line, use grunt for the steps marked grunt, and stop after T5's done commit.
```

**T6 — Sonnet 5.5, high**
```text
Do R2 T6 from docs/redesign/R2-species.md. Follow "How to follow this plan", read only T6's Read line, use grunt for the steps marked grunt, and stop when T6 says the PR is open.
```

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R2 Species & Plants** | Next in the build order R0 → R4 → R5 → R3 → R2 → R1 | Owner, 2026-12-06 (`/plan-milestone R2`) |
| D2 | `/species` lists **every published plant**, linked to a place or not. A plant with no published place has no area line and appears only under All / 3D Plant Models. The admin hint "Only plants linked to a station appear on the public Species page" (`app/admin/map/plants/page.jsx:56`–`59`, `SpeciesForm.jsx:185`) is reworded (Appendix C) | Cards no longer link to the map; MBG can publish before placing | Owner, 2026-12-06 (question "which plants should the new page list?"; answer *All published*, the recommended option) |
| D3 | The **category chips are dropped** from the public page. `species.categories` stays in the database and the admin form, unused publicly | Figma has no chips | Owner, 2026-12-06 (question "What happens to the chips?"; answer *Drop chips*, recommended) |
| D4 | **Sort dropdown with three options**: "Name (A to Z)" (default), "Name (Z to A)", "Scientific name (A to Z)". Cards form **one sorted grid with no letter headings**, between a 1px `#B9BEB3` line above (under the results line) and one below the last row; the lines also frame the empty-results message. No "Load more": every match shows. *Amended 2026-12-06 after T4:* the plan first grouped cards under cream first-letter headings (Figma draws groups with invisible `#21211C` letters); with 1–2 plants per letter each group started a new row, so the 1440 page was ≈4,990px tall with mostly one card per row | Figma draws one option; groups wasted the grid with few plants | Owner, 2026-12-06 (answer *3 sorts, letter groups*, recommended; amended to *flat list, lines only at the start and end*, row gap 73/32 kept, lines around the empty message) |
| D5 | "View Description" opens the **new PlantDetails pop-up** (`648:6114`), not the existing `/map2` profile. Two variants: a plant **with** a model shows the "3D model" / "Photos" tabs (3D model selected first); a plant **without** a model shows the photos only (no tabs, no "3D model" pill) | The owner pointed to the Figma modal | Owner, 2026-12-06 (answer to the no-model question: "have you seen the pop up modal?" with link to `673:7085`) |
| D6 | Migration **`0009_species_profile`** adds `species.family`, `origin`, `uses`, `trivia`, `plant_references` (text, nullable; `uses` and `plant_references` one item per line). The admin form gets the five fields. **R1's migration becomes `0010`** | The pop-up needs them; R2 is built before R1 | Owner, 2026-12-06 (question "New fields"; answer *Add columns + admin*, recommended) |
| D7 | "Found at:" shows **the area name only** (no "· Stop N") until R1 adds `map2_stations.number`; plain text, no link. Hidden when the plant has no place | Stop numbers arrive with R1 | Owner, 2026-12-06 (answer *Area only until R1*, recommended) |
| D8 | `/map2` and `app/map2/SpeciesProfile.jsx` are **left unchanged**. The pop-up reuses `app/map2/ModelViewer.jsx` for its 3D tab | `/map2` retires in R1. Owner adds: "if this revision succeeds we may want to drop map2 completely" (recorded under *Open questions*) | Owner, 2026-12-06 (answer: "we leave map2, but if this revision succeeds we may want to drop map2 completely") |
| D9 | **Photo gallery:** new table `species_photos` (Appendix A), **up to 12 photos per plant**, ordered; the first is the **cover** used on the card and the admin list. Existing `species.photo_path`/`photo_alt` are copied in as each plant's first photo; the two columns **stay in the table, no longer read or written by the app**, so the pre-redesign `main` code still runs against a migrated database (rollback safety). After a rollback that code shows each plant's photo as it was at migration time; gallery edits made since then are invisible to it. A later clean-up may drop the columns | Owner chose a gallery | Owner, 2026-12-06 (question "What should the Photos tab show?"; answer *Add a photo gallery*). Limit 12, cover = first, columns kept: planner |
| D10 | **Area of a plant** = its first published place, ordering its `map2_station_species` links by `is_featured desc, position asc` (the link's own `position`, not the station's; today's order, `lib/species.js:61`). A **place filter** lists every plant linked to that place; while it is active, cards and the pop-up show **that** place as the area. **Sidebar places** = published `map2_stations` with ≥1 published plant, in station `position, id` order; count = published plants linked. **3D Plant Models** = published plants with `model_path` | REDESIGN_PLAN *Areas* and *Data*; showing the filtered place avoids a card that seems not to match the filter | Planner |
| D11 | Sidebar first entry reads **"All"**, not "All (Sort by name)" | Sorting now lives in the dropdown (D4) | Planner (accepted deviation 3) |
| D12 | **URL state:** on load, `?area=<station id>` or `?area=3d` selects that sidebar entry when it is listed (else All), and `?plant=<id>` opens that plant's pop-up when the plant is in the visible list. Selecting an area writes `?area=` (All removes it); opening/closing the pop-up adds/removes `?plant=`. All writes use `history.replaceState` (the Back button leaves the page, it does not step through filters). Search and sort are not in the URL | Shareable plant links; R1 can link a legend place to `/species?area=<id>` | Planner |
| D13 | **Search** matches the trimmed, case-insensitive query as a substring of the common or scientific name. **Sorting** uses `localeCompare(a, b, "en", { sensitivity: "base" })`; ties break by common name. **Last in the sort:** a plant whose sort field does not start with A–Z once accents are stripped (NFD), or that has no scientific name in the scientific sort, comes after every other plant (it was group "#" before D4 was amended) | Deterministic order | Planner |
| D14 | **Results line:** `Showing {N} plant{s} · {area}, sorted by {sort}` + ` · matching “{query}”` when the query is not empty. `{area}`: "All", "3D plant models" or the place title; `{sort}`: "name (A to Z)", "name (Z to A)", "scientific name (A to Z)". It is an `aria-live="polite"` region. No match: the grid is replaced by "No plants match your search. Try another name or area." | Figma `638:1576` gives the pattern | Planner |
| D15 | **Cards:** the whole card is clickable through one `<button>` ("View Description →") whose `::after` covers the card (one tab stop). The status pill shows `status_tag` and is hidden when empty; no 3D badge on cards (RESULT card `645:2948` has none). No photo: the dashed placeholder with "No photo yet" (Figma "[Plant photo]") | Figma lede "Tap cards to read the plant's profile" | Planner |
| D16 | **Pop-up facts:** FAMILY = `family`, ORIGIN = `origin`, STATUS = `conservation_status`. Pills: area (white), status = `status_tag` (yellow), "3D model" (lilac, only with a model). A fact, section or pill with no value is **not rendered**; the facts row is omitted when all three are empty. Bloom season (shown on `/map2`) is not in the pop-up (Figma has no slot). "About the plant" = `description` | Figma `648:6113` | Planner |
| D17 | **References:** each line of `plant_references` is one item; a line that is a bare `http(s)://` URL renders as a link (`target="_blank" rel="noopener noreferrer"`, text = the URL); any other line is plain text. **Uses:** each non-empty line is one bullet | Simple to enter in a textarea; no markup parser | Planner |
| D18 | **Pop-up behaviour:** `role="dialog"`, `aria-modal="true"`, labelled by the plant name; opening moves focus to the name heading (`tabIndex={-1}`); Tab is trapped inside; Escape, a click on the backdrop and "Back to Gallery" close it and return focus to the button of the card of the plant open at that moment (found by its `data-plant-id`); body scroll is locked while open. **Previous / Next** step through the current visible list (filter + search + sort), disabled at the ends (no wrap); "n of N" counts that list. When the pressed button becomes disabled, focus moves to the other one. Each step resets the tab to the plant's default and the gallery to photo 1 | Figma `648:6101`; accessible modal pattern | Planner |
| D19 | **Gallery viewer** (Photos tab and the no-model media): one photo at a time, `object-fit: cover`, radius 8; with ≥2 photos, round ‹ › buttons (36px) at the left/right middle and a "2 / 5" counter at the bottom right; the buttons wrap around (last → first). No arrow-key bindings. Alt = the photo's alt, else the plant name | Figma does not draw the gallery controls | Planner (accepted deviation 6) |
| D20 | **Three.js loads only on demand:** `PlantDetails` imports `ModelViewer` with `next/dynamic` (`ssr: false`) and renders it only while the 3D tab of a modeled plant is shown. The `/species` first load ships no Three.js | Page weight | Planner |
| D21 | Header title ships as the **Figma SVG export** of `I550:773;572:922` (glyphs outlined, texture filter included) inside the `h1` as `<img alt="Every plant has a name and story!">`, like About, FAQ and Landing (R4 D5, R5 D4, R3 D2): `public/images/species/titles/species.svg`, 1098×79, at x 81, y 213 (located on the frame render: 1% of pixels differ on overlay). Figma's layout box for the title is 104 tall (vault trap: TEXT_PATH height), so the `h1` is 104 tall with the image 12px from its top | Consistency; exact | Planner (measured) |
| D22 | Layout: **≥1200** Figma's 1440 composition (gutters 56, sidebar 280, gap 32, 3 card columns of ≈325); **1081–1199** same structure, 2 card columns; **≤1080** the sidebar sits above the results at full width and its list becomes one horizontally scrolling row of pills; **≤760** 1 card column, header padding 48/20. Pop-up: ≥1081 a 1001×774 box; ≤1080 media on top (height 320), details below, the box scrolls (`max-height: calc(100vh - 32px)`); ≤760 full screen, footer buttons wrap (Previous · n of N · Next on one row, Back to Gallery full width below). **>1440** the page letterboxes (`.page { max-width: 1440px }`) | Figma has only 1440 frames | Planner (accepted deviation 5) |
| D23 | Contrast fixes: "Found at:" label `#8A9186` instead of Figma `#5A6058` (≈2.3:1 on the card gradient, below WCAG AA). The pop-up backdrop (Figma draws none) is `rgba(13,20,9,.78)` + `blur(4px)`, as the `/map2` profile | Accessibility | Planner (accepted deviation 7) |
| D24 | **Removed:** `app/SpeciesExplorer.jsx`, `app/PageHeader.jsx` (only `/species` imports either), `getPublicSpecies`/`toPublicSpecies` (`lib/species.js:16`–`77`), the old species CSS (`app/pages.css:222`–`434` and `:1888`–`1894`). The shared chip/search/empty-state/media-ph/map-placeholder rules (`pages.css:142`–`220`) and the `.page-header*` rules (`pages.css:81`–`118`, `:1350`, `globals.css:68`) are deleted **only where** `git grep` finds no JS/JSX user (T4 step 8 decides from the step 7 grep output) | Dead code after T4 | Planner (grep) |
| D25 | **Default content:** the seed and `db/content-defaults.mjs` get no values for the new fields (sections stay hidden). The no-database fallback (`DEFAULT_MAP2_SPECIES`, 4 plants, `DEFAULT_MAP2_STATIONS`) keeps working through the new data function | MBG writes real content in the admin | Planner |
| D26 | Test data for evidence comes from a **fixture** (Appendix B), applied only to `r2-pg`: Family/Origin/Uses/trivia/References and 3 gallery photos on Jade Vine, the same fields on Rafflesia manillana, and Jade Vine linked to Tree World. Photos point at shipped images (`/images/jade-vine.jpg`, `/images/home/gate-band.jpg`, `/images/forest-full.webp`), so worktree builds in `compare.sh` show them | The seed has no photos or new fields; `public/uploads` does not exist in worktrees | Planner |
| D27 | **The forest backdrop covers the whole page** (no `height={2250}`, like About) and the **page fill is flat `--green-deep`**, not Figma's frame fill (`linear-gradient(180deg, rgba(31,58,36,.09), rgba(233,233,145,.2))` over `#212e14`). Figma's 2250px backdrop reaches the footer band only because its list is 6 cards; with the real list the band fell below the photo, onto its 240px fade and the frame fill's light bottom (owner, 2026-12-06). The photo is scaled up more on long pages, as on About | Found in the T4 evidence | Owner |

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
| Backdrop | `553:1291` | 1440×2250, `linear-gradient(180deg, rgba(0,0,0,.69), rgba(32,46,19,.69))` over photo `77b8203e…` (= `forest-full.webp`). Built as `app/species/page.jsx:25` `ForestBackdrop shade={0.69} src="/images/forest-full.webp"`, whole page (D27) |
| Nav | `358:444` | R0, active "Species & Plants" |
| Header | `347:720` | x 0 (Figma −1), y 118, 1440×240, padding 83/80/0. Title `572:922`: TEXT_PATH, ITC Flora Bold 64 +0.01em upper `#E9E991`; export 1098×79 at x 81, y 213 (D21); layout box 104 tall + 16 padding below. Lede `347:723` "Browse any plant of Makiling Botanic Garden. Tap cards to read the plant's profile." Inter Regular 18 `#FFFFFF`, 1018 wide, box y 321, h 22 |
| Section | `638:1493` | y 358, 1440, padding 21/0 |
| Search | `638:1515` → `638:1516` | frame **fixed 128 tall** (y 379–507), padding 28/56/12 (input x 56, y 407, 1328×48; 52px below the input, built as `padding-bottom: 52px`); fill `#E9E991`, border 1.5 `#21211C`, radius 24, padding 0 20; placeholder "Search by common or scientific name" Inter 14 `#2D3B21` |
| Browse layout | `638:1518` | y 507, padding 12/56/56, gap 32 |
| Area filter | `638:1519` | x 56, y 519, 280 wide, padding 16/12, gap 2; `linear-gradient(0deg, #435E27 0%, #1A250F 100%)`, border 1 `#B9BEB3`, radius 10. Title `638:1520` "Browse by area" Inter Semi Bold 16 `#E9E991`; spacer 6 (`638:1521`) |
| Area item | `638:1522` (active), `638:1525` (3D), `638:1532`… | row, padding 10/12, gap 8, radius 6. Active: fill `#2D3B21`, label Inter Semi Bold 14 `#FFFFFF`, count Inter 12 `#D3D7CF`. Other: label Inter 14 `#E9E991`, count Inter 12 `#FFFFFF`. 3D item has the 16×16 cube icon `638:1526` (stroke `#E9E991` 1.2). Divider `638:1531` 1px `#D3D7CF` after the 3D item. Figma's place list (Tree World … Mt. Makiling Trail) is sample data; the build lists the database's places (D10) |
| Results | `638:1574` | x 368, 1016 wide, gap 24 |
| Results line | `638:1576` | Inter 14 `#E1E4DE`, copy D14 |
| Sort | `638:1577` | right-aligned, padding 8/14, border 1 `#E9E991`, radius 6; "Name (A to Z)  ▾" Inter Semi Bold 13 `#E9E991` |
| Letter group | `638:1579`, `638:1587` | gap 14. Heading row `638:1580`: gap 12, letter Inter Bold 24 `#21211C`, rule 1px `#B9BEB3` filling the row. **Not built** (D4 amended): one grid between two 1px `#B9BEB3` lines |
| Card grid | `645:3424` | padding 10, gap 10 → 3 cards of 325; row gap 73 (card bottoms 436 → next top 509 in `645:3431`). Figma clips the group to 2 rows (`overflowScroll` prototype frame); the build shows every card (accepted deviation 4) |
| Card | `645:2948` (via `646:4651`) | 325×426 (`min-height`), padding 14, gap 17, radius 10, border 1 `#B9BEB3`, fill `rgba(0,0,0,.37)` + `linear-gradient(0deg, #435E27 0%, #1A250F 30%)`. Photo `638:2720`: 220 tall, radius 6, placeholder `#E1E4DE` with 1.5px dashed `#8A9186`, text Inter 13 `#4A5048`. Status pill `638:2723`: padding 3/10, radius 12, fill `#E1E4DE`, border 1 `#8A9186`, Inter Semi Bold 11 `#4A5048`. Text group gap 16: name `638:2730` ITC Flora Bold 24 `#E9E991`; then gap 10: scientific `638:2731` Inter 13 `#C9CDB5`, area `638:2732` Inter 12 `#C9CDB5`, action row right-aligned `638:2733` "View Description  →" Inter Semi Bold 13 `#BBBB78` |
| Footer | `662:6938` (mountain `662:6939` + New Footer `662:6942`) | y 1822 = 154 below the section's end (1668). R0 `SiteFooter` with band; the band sits on the forest photo at any list length (D27) |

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

  The sidebar cube (`638:1526`, 16×16) is inline SVG in JSX (Appendix D gives the paths), not a
  file. Figma's viewer cube (`638:2772`) is a placeholder for the model and is not built: the
  3D tab shows `ModelViewer`.
- **Services:** none.
- **Approval:** the gallery and the new columns follow the owner's answers of 2026-12-06 (D6, D9);
  the title SVG follows the pattern the owner chose for About (R4 D5). No third-party dependency.

## Files

**New:** `app/species/SpeciesBrowser.jsx`, `app/species/SpeciesCard.jsx`,
`app/species/PlantDetails.jsx`, `app/species/PlantGallery.jsx`, `app/admin/PhotoListField.jsx`,
`public/images/species/titles/species.svg`; evidence under `docs/evidence/r2/`.

**Changed:** `db/migrations.mjs` (T2), `lib/species.js` (T2 read functions, T3 write functions,
T4 removals), `lib/map2.js` (T2: `export` on
`toModel` `:20` and `toHotspot` `:31`), `app/admin/SpeciesForm.jsx` (T3),
`app/admin/actions.js` (T3), `app/admin/PlantCard.jsx` (T3), `app/admin/map/plants/page.jsx` (T3,
hint copy), `app/species/page.jsx` (T4), `app/pages.css` (T3 admin rules, T4/T5 page and pop-up
block), `AGENTS.md`, `README.md`, `docs/REDESIGN_PLAN.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, this file (T6).

**Deleted (T4):** `app/SpeciesExplorer.jsx`, `app/PageHeader.jsx`.

**Local helpers** (git-ignored, under `node_modules/.cache/r2/`, never committed): verbatim
`r2.sh` (Appendix E), `measure.mjs` (Appendix F), `fixture.sql` (Appendix B) and `admin-shot.mjs`
(Appendix J); from a spec, by the main session, `states.mjs` (Appendix G; T4 and T5), `modal.mjs`
(Appendix H; T5) and `admin-flow.mjs` (Appendix K; T3); test PNGs, logs, `server.pid`, regression shots,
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

**(main) Database.** T1 step 2, after "R2 helpers": `bash node_modules/.cache/r2/r2.sh db-up`
(expected last lines: `site settings ensured`, `seeded 5 Map2 stations`, `created admin account
admin@example.test`). The **fixture is applied in T2 after the migration** (it writes the new
columns). `db-up` is safe to re-run (it reuses a running `r2-pg`). If the container was lost (it
is started with `--rm`), run `db-up` and, from T2 on, `fixture` again.

**Expected numbers** (seeded + fixture, used by `states`): All **9**; 3D Plant Models **4**;
places in station order, with counts: Philippine Plants Row (1), Tree World (**2**), Bambusetum
(1), Molave Forest (1), Forest Pavilion (1). Name A–Z order: the table below (# column). Name Z–A:
Waling-Waling Orchid first, Jade Vine last. Scientific A–Z: Red Jade Vine (*Mucuna*) first,
Philippine Tree Fern (no scientific name) last.

**The nine plants** (from `db/content-defaults.mjs` through `scripts/seed.mjs`, plus the fixture;
checked 2026-12-06). # = position in Name A–Z. Ids are on a fresh `r2-pg` (insert order); scripts
read ids from the page, never hard-code them.

| # | Common name | Scientific | `status_tag` | `conservation_status` | Model | Place | Photos | id |
|---|-------------|------------|--------------|-----------------------|-------|-------|--------|----|
| 1 | Jade Vine | Strongylodon macrobotrys | VULNERABLE | — | — | Tree World (fixture) | 3 (fixture) | 1 |
| 2 | Kabatete | Woody vine | NATIVE | — | — | — | 0 | 3 |
| 3 | Narra | Pterocarpus indicus | NATIVE | — | — | — | 0 | 5 |
| 4 | Philippine Ground Orchid | Native lowland orchid | NATIVE | — | — | — | 0 | 6 |
| 5 | Philippine Tree Fern | — (null) | NATIVE | Not assessed | yes | Tree World | 0 | 8 |
| 6 | Rafflesia manillana | Rafflesia manillana | RARE · PARASITIC | Endangered | yes | Molave Forest | 1 (fixture) | 2 |
| 7 | Red Jade Vine | Mucuna bennettii | NATIVE · VINE | Least concern | yes | Philippine Plants Row | 0 | 7 |
| 8 | Vanilla Orchid | Vanilla planifolia | ORCHID · VINE | Least concern | yes | Bambusetum | 0 | 9 |
| 9 | Waling-Waling Orchid | Vanda sanderiana | ENDANGERED | — | — | Forest Pavilion | 0 | 4 |

Station ids on a fresh `r2-pg`: Philippine Plants Row 1, Tree World 2, Bambusetum 3, Molave
Forest 4, Forest Pavilion 5. Rafflesia's `conservation_status` comes from the Map2 seed's
`coalesce` (`scripts/seed.mjs`), as the six `DEFAULT_SPECIES` rows are inserted without one.

## Tasks

### ✅ T1 — Test setup, baseline shots, title asset

**Model:** Sonnet 5.5, medium (main session); grunt (Haiku) for the three batches below.

**Read:** *Test environment*; *New dependencies and assets*; this task. Grunt copies Appendices B,
E, F and J itself, so the main session does not read them.

**Grunt:** "R2 helpers" (write the four verbatim helper files), "R2 T1 baseline" (serve,
baseline shots, regress, admin shot), "R2 T1 assets" (title SVG check, Figma JPEGs, evidence
`.md`). **Main:** `db-up`, the Figma downloads, staging, both commits. `states.mjs` and
`modal.mjs` are written in T4 and T5, by the sessions that build what they test.

**Files:** new `public/images/species/titles/species.svg` (code commit); done commit:
`docs/evidence/r2/baseline/before-species-1440.png`, `before-species-1080.png`,
`before-species-390.png`, `before-admin-plant-1440.png`, `docs/evidence/r2/t1/t1-assets-compare.md`,
and the Figma references `docs/evidence/r2/t4/figma-src/r2-figma-species.jpg`,
`docs/evidence/r2/t5/figma-src/r2-figma-modal-3d.jpg`, `r2-figma-modal-plain.jpg` (committed now so
that `git status` stays clean in T2–T5).

**Steps:**

1. **Grunt — "R2 helpers":** `mkdir -p node_modules/.cache/r2`, then write these files with the
   exact contents of the code block in the named appendix of `docs/redesign/R2-species.md`
   (copy the block's lines only, without the ``` fences): `node_modules/.cache/r2/r2.sh`
   (Appendix E), `node_modules/.cache/r2/measure.mjs` (Appendix F), `node_modules/.cache/r2/fixture.sql`
   (Appendix B), `node_modules/.cache/r2/admin-shot.mjs` (Appendix J). Then report
   `wc -l node_modules/.cache/r2/*`, `grep -c r3 node_modules/.cache/r2/r2.sh` (expect `0`),
   `ss -ltn 'sport = :3001'` (header line only) and `bash node_modules/.cache/r2/r2.sh; echo "exit $?"`
   (the usage text, then `exit 2`). A first T1 session (2026-12-06, before the per-task
   workflow) already wrote the four files; grunt still rewrites them, which changes nothing.
2. **(main)** `bash node_modules/.cache/r2/r2.sh db-up` (expected last lines: *Test environment*).
3. **Grunt — "R2 T1 baseline":** report `git log --oneline -3` (HEAD = the plan commit on top of
   `b374b2e`) and `git status --short` (empty); `mkdir -p docs/evidence/r2/baseline`;
   `r2.sh serve`; `r2.sh measure 1440 docs/evidence/r2/baseline/before-species-1440.png`;
   `r2.sh measure 1080 docs/evidence/r2/baseline/before-species-1080.png`;
   `r2.sh measure 390 docs/evidence/r2/baseline/before-species-390.png`;
   `r2.sh admin docs/evidence/r2/baseline/before-admin-plant-1440.png /admin/map/plants/1`;
   `r2.sh regress node_modules/.cache/r2/before` (four heights, `horizontal scroll: none` each).
   (Write every `r2.sh` command in the prompt as `bash node_modules/.cache/r2/r2.sh …`.) The main
   session records the printed page heights in the T1 Outcome.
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
   nothing references the file yet." Report `git status --short`.
6. **(main)** Look at `before-species-1440.png` (the pre-R2 page: chips, big 612px cards). Code
   commit: `git add public/images/species/titles/species.svg`. Done commit:
   `git add docs/evidence/r2/baseline docs/evidence/r2/t1 docs/evidence/r2/t4/figma-src docs/evidence/r2/t5/figma-src docs/redesign/R2-species.md`
   (rule 8). `git status --short` is then empty.

**Test plan:** step 1 usage output; step 3 server and shots; step 5 SVG size/filter and JPEG
sizes.

**Done when:**
- [x] `species.svg` is 1098×79 with one `feTurbulence`; three Figma JPEGs at the sizes above.
- [x] Four baseline shots exist; `regress` prints four heights with no horizontal scroll.
- [x] The four verbatim helpers exist in `node_modules/.cache/r2/`; `r2.sh` with no command
  prints its usage and exits 2.

**Evidence:** `t1-assets-compare.md` (nothing changes on screen) and the baseline shots.

**Commit:** `chore(species): RESULT Species title asset`

### ✅ T2 — Migration `0009_species_profile` and data layer

**Model:** Opus 5.5, high (main session); grunt (Haiku) for the batched checks.

**Read:** *Decisions* D6, D9, D10; *Data, migrations and seed*; *Facts the edits rely on*;
*Test environment*; this task; Appendices A, B and D (*Data contract* only).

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
3. `lib/species.js` — **additive only** in T2, so the T2 commit works on its own: the admin
   still saves its single photo through the unchanged `createSpecies`/`updateSpecies`/
   `deleteSpecies` until T3 changes the form, the actions and those three functions together. Do
   **not** remove `getPublicSpecies` yet (T4 does). Change `import { getSql, isDatabaseConfigured }
   from "./db.js";` and the `../db/content-defaults.mjs` import to also bring in `toModel`,
   `toHotspot` (from `./map2.js`) and `DEFAULT_MAP2_STATIONS`. Put the new public functions
   directly after `getPublicSpecies` (before `// -- Admin ---…`), and the two photo functions
   directly after `getSpecies`:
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
     (plant index `i` from 0, id `default-species-<i+1>`); areas from `DEFAULT_MAP2_STATIONS`
     (station index `j` from 0, id `default-station-<j+1>`), a plant linked to the station whose
     `species` equals its `common_name`; `areas` keeps only stations with a linked plant, in array
     order. Photos `[]`, new fields empty, `model = toModel(plant)` (the defaults carry
     `model_path`/`model_poster_path`; missing scale/rotation/distance fall back to 1, 0, 2.4),
     hotspots `(plant.hotspots || []).map((h, k) => toHotspot({ ...h, id: \`hs-${i}-${k}\` }))`;
     `source: "defaults"`.
   - `export async function getSpeciesPhotos(speciesId)` → rows `{ id, path, alt, position }`
     ordered by `position, id`.
   - `export async function setSpeciesPhotos(speciesId, photos)` (photos = `[{ path, alt }]`):
     `await getSql().begin(async (tx) => { … })`: `delete from species_photos where species_id =
     ${speciesId}`, then insert each with `position` = its index and `alt` = `alt || null`.
   - `listSpeciesAdmin()` (`:81`): select `sp.*, (select p.path from species_photos p where
     p.species_id = sp.id order by p.position, p.id limit 1) as cover_path` from `species sp`,
     same order (`order by sp.position asc, sp.id asc`).
4. **(main)** `bash node_modules/.cache/r2/r2.sh db-up` (re-runs `db:migrate` on the running
   `r2-pg`; expect `0009_species_profile` applied), then `bash node_modules/.cache/r2/r2.sh fixture`
   (expect `Jade Vine | 3` and `Rafflesia manillana | 1`). Run `db-up` once more: the migrate step
   applies nothing new (that is the re-run check).
5. **Grunt — "R2 T2 check":** `bash node_modules/.cache/r2/r2.sh serve`;
   `bash node_modules/.cache/r2/r2.sh measure 1440 -` (the old page still renders: a page height
   and no `horizontal scroll`; the `MISSING` rows are expected before T4, and the height may differ
   from T1's because the fixture links Jade Vine, a sixth plant the old page lists);
   `bash node_modules/.cache/r2/r2.sh regress node_modules/.cache/r2/after-t2 node_modules/.cache/r2/before`
   (expect four `diff <page>: 0` lines).
6. **(main)** Write `docs/evidence/r2/t2/t2-data-compare.md` (grunt's rules forbid Docker) with
   `# R2 T2 — migration 0009 and data layer`, a *Before* block (the T1 `\d species` output is not
   available; write "`species` has no family/origin/uses/trivia/plant_references; no
   `species_photos` table (`db/migrations.mjs` at `b374b2e`)"), and an *After* block with the
   output of `docker exec r2-pg psql -U mbg -d mbg -c '\d species_photos'`,
   `docker exec r2-pg psql -U mbg -d mbg -c "select id from _migrations order by id desc limit 2"`
   and `docker exec r2-pg psql -U mbg -d mbg -c "select sp.common_name, count(p.*) from species sp left join species_photos p on p.species_id = sp.id group by 1 order by 1"`
   (run by the main session).

**Test plan:** migration applies once and re-running `db:migrate` is a no-op; the old `/species`
still renders; the four other pages are unchanged; `species_photos` counts: Jade Vine 3,
Rafflesia manillana 1, others 0 (after the fixture).

**Done when:**
- [x] `_migrations` lists `0009_species_profile`; the second `db-up` applies nothing new.
- [x] Build passes; old `/species` renders without horizontal scroll; `regress` prints four `diff … 0`.
- [x] The admin still edits a plant as before (single photo): the T2 commit changes no write path.

**Evidence:** `t2-data-compare.md` (nothing changes on screen).

**Commit:** `feat(species): species profile fields and photo gallery table (migration 0009)`

### ✅ T3 — Admin: new fields and photo gallery editor

**Model:** Opus 5.5, high (main session); grunt (Haiku) for the batched checks.

**Read:** *Decisions* D2, D6, D9; *Files*; *Facts the edits rely on*; *Test environment*; this
task; Appendices C, J and K.

**Grunt:** "R2 T3 check" (serve, admin shots, `regress`, `measure 1440` of `/species`). **Main:**
the code, the admin flow script and its run, the fixture restore, the commits.

**Files:** new `app/admin/PhotoListField.jsx`; `lib/species.js` (write functions),
`app/admin/SpeciesForm.jsx`,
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
   `onBusyChange(boolean)` prop (like `ModelUpload`). A server error arrives as prop `error`
   (string) and shows as `span.field__error` under the list. Image `src` is the photo's `path`;
   `alt=""` (the thumbnail is decorative, the alt input labels it).
2. **`SpeciesForm.jsx`:** remove the photo state, `handleFile`, `clearPhoto`, the two hidden
   inputs (`:26`–`30`, `:34`–`64`, `:69`–`70`) and the Photo fieldset (`:196`–`245`); add prop
   `photos = []` and state `const [photosBusy, setPhotosBusy] = useState(false)`, and render
   `<PhotoListField initial={photos} onBusyChange={setPhotosBusy} error={state?.errors?.photos} />`
   in its place; the submit button's `disabled` (`:268`) becomes `pending || photosBusy ||
   modelUploading` (the old `uploading` state goes with the photo code). After the
   conservation grid (`:163`) add: a grid with **Family** (`name="family"`, placeholder
   "e.g. Fabaceae") and **Origin** (`name="origin"`, placeholder "e.g. Philippines (endemic)");
   then textareas **Uses and importance** (`name="uses"`, rows 4, hint "One use per line; each
   line becomes a bullet."), **Did you know?** (`name="trivia"`, rows 3) and **References**
   (`name="plant_references"`, rows 3, hint "One source per line. A line that is only a web
   address becomes a link."). Each field shows `state.errors.<name>` like the others. Rename the
   Description label to "About the plant (description)". Replace the stations hint `:185` with
   Appendix C *Admin hint (form)*.
3. **`lib/species.js` write functions** (moved here from T2 so each commit works alone):
   - `createSpecies(data)` (`:105`) and `updateSpecies(id, data)` (`:125`): add the five columns
     `family`, `origin`, `uses`, `trivia`, `plant_references` (values `data.<column>`) to the
     insert/update; **remove** `photo_path` and `photo_alt` from both (D9: the columns stay in the
     table, untouched).
   - `deleteSpecies(id)` (`:146`): first `select path from species_photos where species_id =
     ${id} order by position, id`, then `delete from species where id = ${id}` (the photo rows go
     by `on delete cascade`); return the array of paths (it returned one `photo_path`). Update the
     comment above it.
4. **`actions.js`:** add `MAX_FAMILY = 120`, `MAX_ORIGIN = 120`, `MAX_LIST = 1200`,
   `MAX_TRIVIA = 600`, `MAX_PHOTOS = 12` next to the other limits (`:160`–`164`).
   - **`parseSpeciesForm(formData, keepPaths = [])`** (`:207`): read and trim `family` (max
     `MAX_FAMILY`, error `errors.family = "That family is too long."`), `origin` (`MAX_ORIGIN`,
     "That origin is too long."), `uses` (`MAX_LIST`, "That list is too long."), `trivia`
     (`MAX_TRIVIA`, "That text is too long."), `plant_references` (`MAX_LIST`, "That list is too
     long."); put each in `data` as the trimmed string or `null` when empty. **Photos:**
     `formData.getAll("photo_path")` zipped by index with `formData.getAll("photo_alt")`; trim
     both; keep a path only if it starts with `/uploads/species/` **or** is in `keepPaths` (the
     plant's stored paths: the migrated and fixture photos can live elsewhere, e.g.
     `/images/jade-vine.jpg`); cut each alt to 200 characters; drop repeated paths (first wins);
     more than `MAX_PHOTOS` left → `errors.photos = "Only 12 photos per plant."`. Remove the old
     single-photo code: `photoAlt` (`:212`), `removePhoto` (`:217`), `rawPhoto`/`photoPath`
     (`:229`–`230`), the `photo_alt` length check (`:251`–`252`), and `photo_path`, `photo_alt`,
     `removePhoto` in `data` (`:267`–`268` and the `removePhoto` key). Return `photos` (array of
     `{ path, alt }`) beside `stationIds`.
   - **`createSpeciesAction`** (`:281`): unchanged call `parseSpeciesForm(formData)` (no
     `keepPaths`: a new plant's photos are all fresh uploads); after `createSpecies`, `await
     setSpeciesPhotos(id, parsed.photos)`.
   - **`updateSpeciesAction`** (`:306`): after the id check and **before** parsing, `const
     currentPhotos = await getSpeciesPhotos(id);` then `parseSpeciesForm(formData,
     currentPhotos.map((p) => p.path))`. Replace the photo block (`:330`–`339`, from `// Work out
     the photo to keep` to the closing `}` of its `else`) with: for each `currentPhotos` path not
     in `parsed.photos`, `await deleteUpload(path)` (it ignores non-`/uploads/` paths); then
     `await setSpeciesPhotos(id, parsed.photos)`. In the `updateSpecies` call (`:362`–`367`) drop
     the `photo_path: photoPath,` line.
   - **`deleteSpeciesAction`** (`:385`–`386`): `const paths = await deleteSpecies(id); for
     (const p of paths) await deleteUpload(p);`.
   - Import `getSpeciesPhotos`, `setSpeciesPhotos` with the other `lib/species` imports
     (`:19`–`26`).
5. **`app/admin/map/plants/[id]/page.jsx`:** declare `let photos = [];` beside `let hotspots =
   [];`, load `getSpeciesPhotos(numericId)` in the same `Promise.all` as the hotspots
   (`:33`–`36`), and pass `photos={photos.map(({ path, alt }) => ({ path, alt: alt || "" }))}` to
   `SpeciesForm`. Import `getSpeciesPhotos` from `lib/species` next to `getSpecies` (`:4`).
6. **`PlantCard.jsx:21`–`23`:** use `plant.cover_path` instead of `plant.photo_path` (both places).
7. **`app/admin/map/plants/page.jsx:56`–`59`:** replace the hint's text with Appendix C *Admin
   hint (list)*.
8. **`app/pages.css`** after `.admin-photo__actions .admin-field__input` (`:1948`–`1950`): add
   `.admin-photos` (grid, `repeat(auto-fill, minmax(220px, 1fr))`, gap 16, margin 0 0 12px,
   padding 0, `list-style: none`), `.admin-photos__item` (flex column, gap 8, padding 12, border
   1px `#d9ddd3`, radius 10), `.admin-photos__thumb` (120×120, `object-fit: cover`, radius 8),
   `.admin-photos__cover` (badge: padding 2/8, radius 10, background `#1f3a24`, color `#fff`,
   12px, weight 600, align-self flex-start), `.admin-photos__buttons` (flex, wrap, gap 8). **Keep**
   `.admin-photo` and `.admin-photo__actions`: `ModelUpload.jsx:99`/`:126` and
   `StationForm.jsx:103`/`:107` still use them.
9. **(main) Admin flow.** Make two test images: `magick -size 600x400 xc:'#5a7d3a'
   node_modules/.cache/r2/test-a.png` and the same with `xc:'#a35d2a'` → `test-b.png`. Write
   `node_modules/.cache/r2/admin-flow.mjs` from Appendix K and run `bash
   node_modules/.cache/r2/r2.sh run admin-flow.mjs`. It prints one `✅`/`❌` line per check; copy
   that output into `docs/evidence/r2/t3/t3-admin-flow.md` under `# R2 T3 — admin gallery flow`
   in a `text` block. Then **restore the test content**: `bash node_modules/.cache/r2/r2.sh
   fixture` (expect `Jade Vine | 3`, `Rafflesia manillana | 1`); the flow changed Jade Vine's
   photos and fields, and T4–T6 expect the fixture.
10. **Grunt — "R2 T3 check":** `bash node_modules/.cache/r2/r2.sh serve`;
    `bash node_modules/.cache/r2/r2.sh admin docs/evidence/r2/t3/t3-after-admin-plant-1440.png /admin/map/plants/1`;
    `magick docs/evidence/r2/baseline/before-admin-plant-1440.png docs/evidence/r2/t3/t3-after-admin-plant-1440.png -background '#ffffff' -gravity north +append -resize 2880x\> -quality 82 docs/evidence/r2/t3/t3-admin-plant-compare.jpg`;
    `bash node_modules/.cache/r2/r2.sh measure 1440 -` (the old `/species` still renders, no
    horizontal scroll);
    `bash node_modules/.cache/r2/r2.sh regress node_modules/.cache/r2/after-t3 node_modules/.cache/r2/before`
    (expect four `diff <page>: 0`).

**Test plan:** step 9 flow; step 10 shots; `/species` and the other pages unchanged.

**Done when:**
- [x] Every line of `t3-admin-flow.md` is ✅; the fixture is restored; build passes; `regress`
  prints four `diff … 0`.

**Evidence:** `t3-admin-plant-compare.jpg` (Old | New, admin has no Figma design),
`t3-admin-flow.md`.

**Commit:** `feat(admin): plant profile fields and photo gallery editor`

### ✅ T4 — `/species` page

**Model:** Opus 5.5, high (main session); grunt (Haiku) for the greps and batched checks.

**Read:** *Decisions* (all; D2–D4, D10–D14 and D24 drive this task); *Figma node map*; *Routes
and redirects*; *Facts the edits rely on*; *Test environment*; this task; Appendices C, D (*Data
contract*, *Icons*, *CSS spec (page)*), F, G (rows 01–14 and the probe) and I;
`docs/redesign/R3-landing.md` Appendix E (the `states.mjs` skeleton);
`node_modules/next/dist/docs/01-app/01-getting-started/04-linking-and-navigating.md` § *Native
History API* (D12).

**Grunt:** "R2 T4 cleanup greps", "R2 T4 check" (serve, seven `measure` widths, `states`,
`regress`). **Main:** the code, the CSS deletions, `states.mjs` (step 8a), `t4-figma.json`, `compare`, judging shots, the
commits.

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
2. **`app/species/SpeciesCard.jsx`** (no state and no `"use client"`: only `SpeciesBrowser`, a
   Client Component, imports it, so it runs on the client and may take an `onClick`): props
   `{ plant, area, onOpen }`. Markup: `<article className="species-card">` > photo
   (`plant.photos[0]` → `<img className="species-card__photo" loading="lazy" src alt>`, else
   `<div className="species-card__photo species-card__photo--empty"><span>No photo yet</span></div>`),
   `<span className="species-card__status">` (only with `plant.tag`), `<div className="species-card__text">`
   > `<h3 className="species-card__name">` + `<div className="species-card__meta">` >
   `<p className="species-card__sci">` (only with `plant.scientific`) +
   `<p className="species-card__area">` (only with `area`) + `<div className="species-card__actions">`
   > `<button type="button" className="species-card__open" data-plant-id={plant.id} aria-label={\`View description of ${plant.name}\`} onClick={onOpen}>View Description <span aria-hidden="true">→</span></button>`.
   `area` is a string (the place title to show) or `""`.
3. **`app/species/SpeciesBrowser.jsx`** (`"use client"`), props `{ plants, areas }`. State:
   `query`, `areaKey` (`"all"`, `"3d"` or a station id as string), `sort` (`"name-asc"`,
   `"name-desc"`, `"sci-asc"`), `openId` (plant id or `null`). Derive the visible list (filter by
   area, D10; search, D13; sort, D13) and the results line (D14). Markup:
   `<section className="species-browse" aria-label="Species and plants">` >
   `<div className="species-search">` with `<label className="visually-hidden" htmlFor="species-q">Search plants</label>`
   + `<input id="species-q" type="search" placeholder="Search by common or scientific name">`;
   `<div className="species-browse__layout">` > `<nav className="species-areas" aria-label="Browse by area">`
   (`<h2 className="species-areas__title">Browse by area</h2>`, `<ul className="species-areas__list">`
   with one `<li><button type="button" className="species-area" aria-pressed={selected}>` per
   entry, holding (3D only: the Appendix D cube icon first) `<span className="species-area__label">`
   + `<span className="species-area__count">`. Entries in order: All (`plants.length`), 3D Plant
   Models (count of plants with a model; the item is **not rendered when that count is 0**), a
   `<li className="species-areas__divider" aria-hidden="true">`, then one per `areas` entry with
   its `count`) and `<div className="species-results">` > `.species-results__head`
   (`<p className="species-results__line" aria-live="polite">` + `<label className="species-sort">`
   with `<span className="visually-hidden">Sort by</span>` and a `<select>` of the three options,
   labels Appendix C) > `<div className="species-list">` (the two lines, D4 amended) holding
   `<ul className="species-grid">` of `<li>` + `SpeciesCard`, or `<p className="species-empty">`.
   Each card gets `area` = the selected place's title while a place filter is active (D10), else
   `plant.areas[0]?.title || ""`.
   URL (D12): read `?area=` and `?plant=` once in a mount effect (`new URLSearchParams(window.location.search)`);
   write with `window.history.replaceState(null, "", url)`, where `url` is a `new URL(window.location.href)`
   with `searchParams` set or deleted. Plant and station ids are compared as strings (`String(id)`).
   In T4 `onOpen` only sets `openId` and writes `?plant=`; the pop-up arrives in T5 (until then
   the button changes nothing visible).
4. **`lib/species.js`:** delete `toPublicSpecies` and `getPublicSpecies` with their comments
   (`:16`–`77`, from `// Public shape used by /species.` to the closing `}` of
   `getPublicSpecies`). **Keep** `export { SPECIES_CATEGORIES };` and `normalizeCategories`: the
   admin pages (`[id]/page.jsx:4`, `new/page.jsx:3`) and `actions.js` use them. Keep
   `DEFAULT_MAP2_SPECIES` in the import (`getSpeciesPage` uses it).
5. **CSS** (`app/pages.css`): replace the species block `:222`–`434` (from
   `/* --- Species cards (UPDATED HI-FRAME) --- */` up to, not including,
   `/* --- About page (UPDATED HI-FRAME) --- */`) with a block starting
   `/* --- Species page (RESULT 550:773) — docs/redesign/R2-species.md --- */` holding the rules of
   Appendix D *CSS spec (page)*; delete `:1888`–`1894` (the "Species page: uploaded photos" comment and `.info-card__media--photo`).
6. Delete `app/SpeciesExplorer.jsx` and `app/PageHeader.jsx` (`git rm`).
7. **Grunt — "R2 T4 cleanup greps":** `git grep -n -E "PageHeader|page-header|SpeciesExplorer|info-card|chip-row|\"chip\"|className=\"search\"|empty-state|media-ph|map-placeholder|btn--load-more|help-strip|getPublicSpecies" -- app lib`
   and return the output.
8. **(main)** From step 7's output, for each class in the pattern (`page-header…`, `chip-row`,
   `chip`, `search`, `empty-state`, `media-ph`, `map-placeholder`, `info-card…`, `btn--load-more`,
   `help-strip`): if no `.jsx`/`.js` line uses it, delete it from `app/pages.css` **and**
   `app/globals.css`, including copies inside `@media` blocks (e.g. `pages.css:1350`). Delete a
   whole rule only when every selector in it is dead; in a selector list (e.g. `globals.css:68`
   `.page-header__title,`) remove just that selector and keep the list valid. Delete a comment
   heading that is left with no rules under it. A class with a JS user stays. Re-run the step 7
   grep: every remaining CSS hit must have a JS/JSX user in the same output.
8a. **(main)** Write `node_modules/.cache/r2/states.mjs` from Appendix G: the R3 skeleton, rows
    01–14, and the probe before row 15. While no `.plant-modal` exists, rows 15–30 print
    `SKIP <n> <name>`; T5 adds their checks. Selectors come from the components this task built
    and from Appendix D.
9. **Grunt — "R2 T4 check"** (every command as `bash node_modules/.cache/r2/r2.sh …`): `serve`;
   `measure 1440 -` (expect `rows: 15 PASS, 0 FAIL or MISSING` and the `footer gap` line `PASS`);
   `measure 1280 -`; `measure 1200 -`; `measure 1199 -`;
   `measure 1080 docs/evidence/r2/t4/t4-after-species-1080.png`;
   `measure 760 docs/evidence/r2/t4/t4-after-species-760.png`;
   `measure 390 docs/evidence/r2/t4/t4-after-species-390.png` (each: `horizontal scroll: none`,
   `overflow past the viewport: none`); `states` (expect `14/14 PASS, 16 SKIP`: the pop-up rows
   print `SKIP` while no `.plant-modal` exists); write `docs/evidence/r2/t4/t4-states.md` as
   `# R2 T4 — /species states (1440)` + the full `states` output in a `text` block;
   `regress node_modules/.cache/r2/after-t4 node_modules/.cache/r2/before` (expect four `diff … 0`).
10. **(main)** Check the 1080/760/390 shots: sidebar pills scroll horizontally at ≤1080; 2 card
    columns at 1080 and 760, 1 at 390; no clipped text; the title image scales down.
11. **(main)** Code commit (rule 8). Then write `docs/evidence/r2/t4/t4-figma.json` from
    Appendix I (`<T3>` = T3 code commit, `<T4>` = this code commit, both short hashes).
12. **(main)** `bash node_modules/.cache/r2/r2.sh compare <T3> <T4> docs/evidence/r2/t4 t4 docs/evidence/r2/t4/t4-figma.json`
    (it stops the :3001 server; about 5 minutes); then `ls -l docs/evidence/r2/t4` shows
    `t4-species-figma.jpg`.
13. **(main)** Open `t4-species-figma.jpg`: regions line up between New and Figma. Done commit
    (rule 8) with `docs/evidence/r2/t4/`.

**Test plan:** step 9 (rows, widths, states, other pages), step 10 (shots), step 13. States
covered (Appendix G, T4 rows): counts (9 / 4 / 1,2,1,1,1); area filter + results line; search
"vine" → **3** (Jade Vine and Red Jade Vine by common name, Kabatete by its scientific name
"Woody vine"; status tags are not searched); search "zzz" → empty message; sort Z–A first card Waling-Waling Orchid; scientific sort
last card Philippine Tree Fern; `?area=<Tree World id>` preselects it; keyboard: Tab reaches search, sidebar
buttons, sort, first card button with a visible focus ring.

**Done when:**
- [x] 1440: `rows: 15 PASS`; `footer gap` `PASS` (127 accepted by the owner, see Outcome).
- [x] 1280…390: no horizontal scroll, no overflow; step 10 checks pass.
- [x] `t4-states.md`: `14/14 PASS`, 16 `SKIP`; `regress` prints four `diff … 0`.
- [x] Step 8's re-grep shows no dead selector.
- [x] `node_modules/.cache/r2/states.mjs` holds rows 01–14 and the row-15 probe (step 8a).

**Evidence:** `t4-species-figma.jpg` (Old | New | Figma), the 1080/760/390 shots, `t4-states.md`.

**Commit:** `feat(species): Species page to the RESULT design`

### ✅ T5 — PlantDetails pop-up

**Model:** Opus 5.5, high (main session); grunt (Haiku) for the batched checks.

**Read:** *Decisions* D5, D8, D10, D16–D22; *Figma node map*; *Facts the edits rely on*; *Test
environment*; this task; Appendices C, D (*CSS spec (pop-up)*), G (rows 15–30) and H;
`node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md` and the *Native History API*
section named in T4's Read line.

**Grunt:** "R2 T5 check" (serve, `states` full, `modal` shots at 1440/1080/390, side-by-side
images, `regress`). **Main:** the code, `states.mjs` rows 15–30 and `modal.mjs` (step 4a),
judging the shots, the commits.

**Files:** new `app/species/PlantDetails.jsx`, `app/species/PlantGallery.jsx`;
`app/species/SpeciesBrowser.jsx`, `app/pages.css`; evidence
`docs/evidence/r2/t5/t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg`,
`t5-modal-photos-1440.png`, `t5-modal-1080.png`, `t5-modal-390.png`, `t5-states.md`.

**Steps:**

1. **`PlantGallery.jsx`** (`"use client"`), props `{ photos, name, tall }`: D19. Root
   `div.plant-gallery` (`.plant-gallery--tall` when `tall`: 447 high, else 401). Empty →
   `.plant-gallery__empty` with "No photo yet". Otherwise `<img src={photo.src} alt={photo.alt ||
   name}>` of the current photo. Buttons `button.plant-gallery__nav.plant-gallery__nav--prev`
   (`type="button"`, `aria-label="Previous photo"`, "‹") / `button.plant-gallery__nav.plant-gallery__nav--next`
   (`aria-label="Next photo"`, "›"), and `p.plant-gallery__count` ("{i} / {n}", i from 1), all
   only when `photos.length > 1`; ‹ at photo 1 goes to the last, › at the last goes to photo 1
   (the gallery wraps; Previous/Next plant do not). The parent passes `key={plant.id}` so the
   index starts at 0 for each plant.
2. **`PlantDetails.jsx`** (`"use client"`), props `{ plant, area, index, total, onPrev, onNext,
   onClose }`. `const ModelViewer = dynamic(() => import("../map2/ModelViewer"), { ssr: false })`.
   State `tab` (`"model"` when `plant.model`, else `"photos"`), reset on `plant.id` change. Markup
   (classes in Appendix D *CSS spec (pop-up)*): backdrop `div.plant-modal-backdrop` (closes on
   pointer-down on itself) > `div.plant-modal` `role="dialog" aria-modal="true"
   aria-labelledby="plant-modal-title"` > `div.plant-modal__tags` (pills, each a
   `span.plant-modal__pill` plus a modifier: `--area` {area}, `--status` {plant.tag}, `--model`
   "3D model" with a model; the row is omitted when all three are absent) > `div.plant-modal__body` >
   `div.plant-modal__media` (with a model: `div.plant-modal__tabs` of two `button.plant-modal__tab`
   (`type="button"`) with `aria-pressed`, labels "3D model" / "Photos"; then on the 3D tab
   `div.plant-modal__viewer` > `<ModelViewer model={plant.model} hotspots={plant.hotspots} />`,
   on the Photos tab `<PlantGallery key={plant.id} photos={plant.photos} name={plant.name} />`;
   without a model: `<PlantGallery key={plant.id} photos={plant.photos} name={plant.name} tall />`)
   + `div.plant-modal__details` > `<h2
   id="plant-modal-title" className="plant-modal__name" tabIndex={-1}>`, `p.plant-modal__sci`,
   `dl.plant-modal__facts` (each `div.plant-modal__fact` > `dt` + `dd`, D16),
   `div.plant-modal__scroll` (sections `section.plant-modal__section` > `h3` + `p` or
   `ul`, D16, D17), `p.plant-modal__found` (`<span className="plant-modal__found-label">Found
   at:</span> <span className="plant-modal__found-value">{area}</span>`, only with `area`); then,
   after `.plant-modal__body` and still inside `.plant-modal`, `div.plant-modal__actions` >
   `div.plant-modal__steps` (`button.plant-modal__btn` "‹ Previous" `disabled={index === 0}`,
   `span.plant-modal__count` "{index + 1} of {total}", `button.plant-modal__btn` "Next ›"
   `disabled={index === total - 1}`) + `button.plant-modal__btn.plant-modal__back` "Back to
   Gallery" (all `type="button"`). Section order in the scroll area: About the plant
   (`description`, a `p`), Uses and importance (`uses`, a `ul`), Did you know? (`trivia`, a `p`),
   References (`references`, a `ul`, D17). Behaviour: D18. Focus the name heading on open and on
   every `plant.id` change; trap Tab/Shift+Tab inside `.plant-modal` (keydown handler: from the
   last focusable element wrap to the first and back); Escape calls `onClose`; while mounted set
   `document.body.style.overflow = "hidden"` and restore the previous value on unmount.
3. **`SpeciesBrowser.jsx`:** render `<PlantDetails>` when `openId` is in the visible list (index =
   its position there; `area` per D10, as for the cards); `onPrev`/`onNext` move `openId` and
   rewrite `?plant=`; `onClose` clears `openId`, removes `?plant=`, then focuses
   `document.querySelector(\`.species-card__open[data-plant-id="${closedId}"]\`)` (the plant open
   at close). When Previous/Next becomes disabled under the focus, focus the other button (D18).
   If the visible list changes while open (not possible from inside the modal, which covers the
   page) nothing else is needed.
4. **CSS** (`app/pages.css`, end of the species block from T4): Appendix D *CSS spec (pop-up)*,
   including the `ModelViewer` overrides inside `.plant-modal__viewer`
   (`.map2-viewer__stage { min-height: 0; height: 401px; border-radius: 8px }`).
4a. **(main)** In `node_modules/.cache/r2/states.mjs`, replace the `SKIP` lines of rows 15–30 with
    their checks (Appendix G; keep the probe), and write `node_modules/.cache/r2/modal.mjs`
    (Appendix H).
5. **Grunt — "R2 T5 check"** (`R` = `bash node_modules/.cache/r2/r2.sh`; write each command out
   in full in the prompt). Which shot pairs with which Figma variant: Rafflesia manillana (has a
   model) ↔ `648:6113` "3d plant" = `node_modules/.cache/figma-r2/modal-3d.png`; Jade Vine (no
   model, 3 photos) ↔ `648:6112` "plants" = `node_modules/.cache/figma-r2/modal-plain.png`.
   1. `R serve`.
   2. `R states`; write `docs/evidence/r2/t5/t5-states.md` as
      `# R2 T5 — /species states incl. pop-up (1440)` + the full output in a `text` block (expect
      `30/30 PASS`, no `SKIP`).
   3. `R modal node_modules/.cache/r2/shot-rafflesia-1440.png "Rafflesia manillana"` → note the
      printed `modal box X,Y,W,H`.
   4. `magick node_modules/.cache/r2/shot-rafflesia-1440.png -crop <W>x<H>+<X>+<Y> +repage node_modules/.cache/figma-r2/modal-3d.png -background '#111' -gravity north +append -quality 85 docs/evidence/r2/t5/t5-modal-3d-compare.jpg`
      (the numbers from step 3).
   5. `R modal docs/evidence/r2/t5/t5-modal-photos-1440.png "Jade Vine"` → note its box.
   6. `magick docs/evidence/r2/t5/t5-modal-photos-1440.png -crop <W>x<H>+<X>+<Y> +repage node_modules/.cache/figma-r2/modal-plain.png -background '#111' -gravity north +append -quality 85 docs/evidence/r2/t5/t5-modal-plain-compare.jpg`.
   7. `R modal node_modules/.cache/r2/shot-narra-1440.png "Narra"` (no model, no photo, no new
      fields; for the main session to look at, not committed).
   8. `W=1080 bash node_modules/.cache/r2/r2.sh modal docs/evidence/r2/t5/t5-modal-1080.png "Rafflesia manillana"`
      and `W=390 bash node_modules/.cache/r2/r2.sh modal docs/evidence/r2/t5/t5-modal-390.png "Rafflesia manillana"`.
   9. `R regress node_modules/.cache/r2/after-t5 node_modules/.cache/r2/before` (four `diff … 0`).
6. **(main)** Check the compares: tags, tabs, media size, name, facts, sections, Found at and the
   footer bar line up with Figma; the Narra shot shows the dashed "No photo yet" area, no facts
   row, only "About the plant", no "Found at"; the 1080/390 shots stack per D22 with nothing
   clipped.

**Test plan:** `states` pop-up rows (Appendix G): opens on card click with focus on the name;
`?plant=` set; Escape closes and returns focus to the card button; Next/Previous and "n of N"; ends
disabled; 3D tab shows `.map2-viewer`, Photos tab shows the gallery; a no-model plant has no tabs
and no "3D model" pill; empty sections hidden for Narra; References line with a URL is a link; Tab
stays inside; backdrop click closes; `/species?plant=<Jade Vine id>` opens on load; Three.js is
not loaded before a 3D tab is shown (no script contains `webgl2` until then; Appendix G row 17).

**Done when:**
- [x] `t5-states.md`: `30/30 PASS`.
- [x] `states.mjs` has all 30 rows and `modal.mjs` exists (step 4a).
- [x] Compares checked (step 6); `regress` prints four `diff … 0`; build passes.

**Evidence:** `t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg` (New | Figma: the pop-up is
new, there is no old state), `t5-modal-photos-1440.png`, `t5-modal-1080.png`, `t5-modal-390.png`,
`t5-states.md`.

**Commit:** `feat(species): plant details pop-up with 3D model and photo gallery`

### ✅ T6 — Docs, audit, evidence, PR

**Model:** Sonnet 5.5, high (main session: audit and fixes); grunt (Haiku) runs the checks.

**Read:** *Decisions*; *Figma node map*; *Test plan (milestone)*; *Risks*; *Traceability*; *Open
questions*; this task; Appendix I (the format `t6-figma.json` follows); `docs/REDESIGN_PLAN.md`
(*Progress* → R2 checklist, *Accepted deviations*, *Open items*).

**Grunt:** "R2 T6 check" (serve, `measure 1440`, `states`, listing the evidence). **Main:** the
audit and fixes, doc edits, `t6-figma.json`, `compare`, the PR body, every commit, push, release
and `gh pr` command, `stop`/`db-down`, the vault.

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
   > ACCEPTED in one table per section (header, search, sidebar, results head, list and cards,
   > pop-up 3D variant, pop-up photos variant, footer position), one row per item, with file:line.
2. **(main)** Each `MISMATCH`/`PARTIAL`: fix (then grunt `bash node_modules/.cache/r2/r2.sh serve`,
   `… measure 1440 -`, `… states`: all `PASS`) and commit `fix(species): <what> (R2 audit)`; or,
   when a fix would contradict a decision here, add intended deviation 10, 11, … with its reason.
   Record the counts and outcomes in the T6 Progress row's Outcome.
3. **(main)** Doc edits (below). Commit `AGENTS.md`, `README.md` and the two agent files as
   `docs(r2): Species docs, agents and accepted deviations [skip deploy]`; `docs/REDESIGN_PLAN.md`
   and this file go in step 6.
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
   - **P.1–P.8** `docs/REDESIGN_PLAN.md` (line numbers checked at the plan commit `a1dea79`;
     find each by its quoted text): Plant detail `:36`, Production deploys `:49`, Data heading
     `:105`, Species "area" `:111`, R2 Progress row `:172`, R1 "Migration `0009`" `:195`, R2
     checklist `:210`–`218`, `R4 D15 replaces R0 D7` `:318`, *Open items* `:331`.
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
5. **(main)** `bash node_modules/.cache/r2/r2.sh compare b374b2e <LAST> docs/evidence/r2/t6 t6 docs/evidence/r2/t6/t6-figma.json`
   (it stops :3001). Then **grunt — "R2 T6 check"**: `bash node_modules/.cache/r2/r2.sh serve`;
   `… measure 1440 -`; `… states`; `ls -l docs/evidence/r2/*/`.
6. **(main)** Commit `docs/REDESIGN_PLAN.md`, this file, `docs/evidence/r2/t6/`:
   `docs(redesign): R2 docs, accepted deviations and evidence [skip deploy]`.
7. **(main) Publish.** `<n>` is **27**, the draft PR opened at approval (confirm with
   `gh pr view feat/species-redesign --json number,isDraft,baseRefName`). Write
   `node_modules/.cache/r2/pr-body.md` (below; image URLs
   `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file>`), then:
   `git push -u origin feat/species-redesign`;
   `gh release create pr-<n>-evidence docs/evidence/r2/*/*.png docs/evidence/r2/*/*.jpg --prerelease --target feat/species-redesign --title "PR #<n> evidence (R2)" --notes "Screenshots for PR #<n>."`;
   `gh pr edit <n> --title "feat(r2): Species page and plant pop-up to the RESULT design" --body-file node_modules/.cache/r2/pr-body.md`;
   `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName,title` (expect `false`,
   `feat/redesign`).
   PR body (shape of PR #26): `## What and why` (deliverables; D2, D4, D5, D6, D9 one line each),
   `## Test steps` (the milestone test plan as numbered steps on `npm run build && npm start` with
   a migrated database, including the admin gallery flow), `## Test evidence`
   (**Automated / command output**: build tail, final `measure 1440`, `states`, migration output,
   regress results, audit summary; `### Old | New | Figma`: `t6-species-figma.jpg` inline,
   `t4-species-figma.jpg` in `<details>`; the two pop-up compares; the 1080/760/390 and pop-up
   shots; the admin compare), `## Production` (migration `0009` adds columns and a table and copies
   photo rows; old code unaffected; nothing reaches production before Ship). **No AI attribution
   line.** Do not merge.
8. **(main)** Fill in the T6 Progress row and this file's Status line ("in PR #<n>") with the PR
   link; commit `docs(redesign): R2 PR open [skip deploy]`; `git push`.
9. **(main)** `bash node_modules/.cache/r2/r2.sh stop`, `bash node_modules/.cache/r2/r2.sh db-down`;
   vault Handoff (PR link; next: R1 3D map,
   `/plan-milestone R1`; R1's migration is `0010`; the owner may drop `/map2` entirely after R1).

**Test plan:** audit resolved; final `measure 1440` all `PASS`, `states` all `PASS`; the PR page
shows every image inline.

**Done when:**
- [x] Every audit finding fixed or recorded.
- [x] `docs/REDESIGN_PLAN.md` diff: P.1–P.8; `AGENTS.md` A.1–A.2; `README.md` R.1–R.2; agents F.1–F.2.
- [x] `gh pr view`: `isDraft: false`, base `feat/redesign`; images render inline.

**Evidence:** `t6-species-figma.jpg` (Old | New | Figma, `b374b2e` → last code commit).

**Commits:** `fix(species): <what> (R2 audit)` (only for fixes);
`docs(r2): Species docs, agents and accepted deviations [skip deploy]`;
`docs(redesign): R2 docs, accepted deviations and evidence [skip deploy]`;
`docs(redesign): R2 PR open [skip deploy]`.

## Test plan (milestone)

1. Every task's test plan, in order, on the production build (`r2.sh serve`) against `r2-pg`
   with the fixture.
2. `/species` at 1440: every Appendix F row `PASS`; the footer band's layout box 154 below the browse
   section (`footer gap` measures 127: the band's ≈−27px margin collapses, accepted by the owner in T4).
3. `/species` at 1280, 1200, 1199, 1080, 760, 390: no horizontal scroll or overflow; layout per D22.
4. Behaviour (`states`, Appendix G): counts, area filter, search, empty state, three sorts and
   their order, results line, URL `?area=`/`?plant=`, pop-up open/close/focus/trap, prev/next and
   ends, tabs, gallery, hidden empty fields, reference links, lazy Three.js.
5. Admin (T3 flow): new fields saved and validated; gallery upload (multiple), reorder, remove
   (file deleted), 12-photo limit, cover on the admin list; plant delete removes its photo files.
6. Migration: `0009` applies once; existing photos appear as the first gallery photo.
7. Accessibility: `h1` "Every plant has a name and story!"; `h2` "Browse by area"; `h3` per card; every control reachable by Tab with a visible focus ring; the
   pop-up is a labelled modal dialog; images have alts.
8. Regression: `/`, `/about`, `/faq`, `/map2` at 1440 pixel-identical to the baseline after each
   task; `/map2`'s own profile still opens (manual: `http://127.0.0.1:3001/map2?species=2`,
   Rafflesia manillana on a fresh `r2-pg`).
9. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding fixed
   or recorded, the Old | New | Figma image and the pop-up compares plus the 1080/760/390 shots
   inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| ITC Flora unlicensed for web use | REDESIGN_PLAN Risks (accepted) | The title SVG has outlined glyphs; the Ship item's re-export list gains it (P.8 deviation 1) | T1, T6 |
| Migration on production | REDESIGN_PLAN *Production deploys* | Additive only; old code ignores new columns and keeps `photo_path`; `pg_dump` rule unchanged | T2, PR *Production* |
| Migration number clash with R1 | New (D6) | R2 takes `0009`; P.2/P.3/P.5 renumber R1 to `0010` in the plan | T6 |
| Old code reading a migrated DB loses photos | New (D9) | Columns kept and copied, not moved; after a rollback old code shows the photo as of the migration (later gallery edits are invisible to it) | T2 |
| A commit between T2 and T3 breaks the admin photo | New | T2 is additive only; the write path changes in one commit (T3) | T2, T3 |
| Saving a plant drops its migrated or fixture photos (paths outside `/uploads/species/`) | New | `parseSpeciesForm` keeps the plant's stored paths (`keepPaths`) | T3 step 4, step 9 flow |
| The T3 admin flow leaves changed test content behind | New | `r2.sh fixture` right after the flow | T3 step 9 |
| Orphaned upload files (removed photos, deleted plants) | New (gallery) | Update deletes paths no longer listed; delete removes all; flow test checks the files | T3 step 9 |
| Abandoned form leaves uploaded files | Pre-existing (single photo had it too) | Accepted; recorded under *Open questions* | — |
| Three.js inflates `/species` | New (D20) | `next/dynamic` + render only on the 3D tab; `states` row 17 checks that no script contains `webgl2` before a 3D tab opens (chunk file names are hashed, so a URL check would prove nothing) | T5 |
| `ModelViewer` sized for the `/map2` dialog (min-height 560) | Fact | Scoped overrides under `.plant-modal__viewer` | T5 step 4 |
| Title export placed from its node box lands off | Vault trap (TEXT_PATH) | Located on the render (x 81, y 213); `h1` padded to Figma's 104 layout box; measure rows | T4 |
| Modal focus/scroll bugs | New | D18 spec; `states` checks focus, trap, Escape, return | T5 |
| Removing shared CSS breaks another page | New (D24) | Grep-decided deletes; `regress` zero-pixel checks of four pages | T4 steps 7–9 |
| Area naming from sample data (National Corner, Toyota Palm Forest…) | REDESIGN_PLAN Open items | Areas come from the database; R1 reseeds 30 places; MBG edits in the admin | — |
| Lazy images blank in full-page shots | Vault trap | `measure.mjs` forces eager loading | T4 |
| A stray dev server or another DB answers | Vault trap | `r2.sh` only; :3001 and :5433 | Test environment |
| `pkill -f` kills the calling shell | Vault trap | `r2.sh stop` by process group | rule 7 |
| Smooth scroll breaks pointer tests | Vault trap | `states.mjs` scrolls with `behavior: "instant"` | T4, T5 |
| 3D map performance / re-placing places | REDESIGN_PLAN Risks | Not touched by R2 (R1) | — |

## Traceability

| R2 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| Full-width search | T4 | `t4-species-figma.jpg` region 2; measure row `.species-search input` PASS; `states` search rows; audit search table |
| "Browse by area" sidebar (All, 3D Plant Models, places with published plants + counts); places = existing `map2_stations` until R1 | T2 (data), T4 | Region 3; rows sidebar/items PASS; `states` counts 9/4/1,2,1,1,1 and filter rows; audit sidebar table |
| Results line + sort dropdown | T4 | Region 4; rows results line/sort PASS; `states` sort/results-line rows |
| New cards (photo, status pill, name, scientific name, area, "View Description →") | T4 | Region 5; rows card PASS; audit cards table; 1080/760/390 shots |
| "View Description" opens the plant profile pop-up | T5 | `t5-modal-3d-compare.jpg`, `t5-modal-plain-compare.jpg`; `states` pop-up rows; audit pop-up tables |
| *(added at approval)* Migration `0009_species_profile`: family, origin, uses, trivia, references; `species_photos` gallery (R2 D6, D9) | T2 | `t2-data-compare.md`; build pass |
| *(added at approval)* Admin: profile fields and photo gallery editor (up to 12, cover first) (R2 D6, D9) | T3 | `t3-admin-plant-compare.jpg`, `t3-admin-flow.md` |
| *(added at approval)* PlantDetails pop-up: tabs, gallery, facts, sections, previous/next (Figma `648:6114`, R2 D5, D16–D20) | T5 | `t5-states.md`, pop-up compares and shots |
| *(added at approval)* `SpeciesExplorer`, `PageHeader` and the old species CSS removed (R2 D24) | T4 | step 8 re-grep; `regress` 0 px |

Admin flow detail: `t3-admin-flow.md` (T3 step 9, Appendix K).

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
| `.species-page` | `background-color: var(--green-deep)` (D27; was Figma's frame fill) |
| `.species-head` | `position: relative; z-index: 1; height: 240px; padding: 83px 80px 0` |
| `.species-head__title` | `margin: 0; height: 104px; line-height: 0` |
| `.species-head__title-img` | `display: block; width: 1098px; max-width: 100%; height: auto; margin: 12px 0 0 1px` |
| `.species-head__lede` | `margin: 16px 0 0; max-width: 1018px; color: #fff; font-size: 18px; line-height: 22px` |
| `.species-browse` | `position: relative; z-index: 1; padding: 21px 0 56px; margin-bottom: 154px` |
| `.species-search` | `padding: 28px 56px 52px` (Figma's search frame is fixed 128 tall: 28 + 48 + 52; the layout below starts at y 507) |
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
| `.species-list` | `padding-block: 14px; border-block: 1px solid #b9beb3` (D4 amended 2026-12-06; replaced `.species-group` and `.species-group__head`) |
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
| `.plant-modal__viewer` | `height: 401px; border-radius: 8px; overflow: hidden`; `.plant-modal__viewer .map2-viewer__stage { min-height: 0; height: 401px; border-radius: 8px }` (two classes beat the one-class `.map2-viewer__stage` rules of `globals.css` at every breakpoint); `.plant-modal__viewer .map2-viewer__hint { top: 8px; bottom: auto }` (owner, 2026-12-06, T5: at 380px the bottom hint overlapped "Reset view") |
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

## Appendix E — `node_modules/.cache/r2/r2.sh` (verbatim, T1 step 1)

Adapted from `docs/redesign/R3-landing.md` Appendix F (same `serve`/`stop`/`db-up` logic). It
contains no `r3`.

```bash
#!/usr/bin/env bash
# R2 test helper (docs/redesign/R2-species.md, Appendix E). Not committed: it lives in
# node_modules/.cache/r2/. Every Bash tool call starts a new shell, so this script sets the
# whole environment itself; never rely on an `export` from an earlier call.
#
#   bash node_modules/.cache/r2/r2.sh <command> [args]
#
# Anyone (grunt or main):
#   serve                      stop :3001, npm run build, start next on 127.0.0.1:3001
#   stop                       stop the :3001 server this script started (by its process group)
#   measure <width> [<png>|-]  layout check of /species (Appendix F); <png> = full-page shot
#   states                     /species behaviour checks at 1440 (PASS/FAIL/SKIP)
#   regress <prefix> [<base>]  1440 shots of /, /about, /faq, /map2; with <base>, AE diff to it
#   modal <png> <plant>        pop-up shot of <plant> (common name); width from env W (1440)
#   admin <png> <path>         sign in as the test admin; 1440 full-page shot of <path>
# Main session only (git worktrees, Docker, database writes):
#   run <script.mjs> [args]    node node_modules/.cache/r2/<script.mjs> <base url> [args]
#   compare <old> <new> <task-dir> <task> [<figma-json>]   compare.sh for species=/species
#   db-up                      start r2-pg on 127.0.0.1:5433 if needed, migrate, seed
#   fixture                    apply fixture.sql (Appendix B) to r2-pg
#   db-down                    stop r2-pg (it was started with --rm, so it is deleted)
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
H=node_modules/.cache/r2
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
    node "$H/measure.mjs" "$BASE/species" "${1:?width}" $shot
    ;;
  states)
    node "$H/states.mjs" "$BASE/species"
    ;;
  regress)
    prefix=${1:?prefix} base=${2:-}
    for p in home about faq map2; do
      u=/$p; [ "$p" = home ] && u=/
      node "$H/measure.mjs" "$BASE$u" 1440 "$prefix-$p-1440.png" | grep -E '^(width|horizontal|overflow|screenshot)'
      if [ -n "$base" ]; then
        echo "diff $p: $(magick compare -metric AE "$base-$p-1440.png" "$prefix-$p-1440.png" null: 2>&1 || true)"
      fi
    done
    ;;
  modal)
    node "$H/modal.mjs" "$BASE/species" "${W:-1440}" "${1:?png}" "${2:?plant}"
    ;;
  admin)
    node "$H/admin-shot.mjs" "$BASE" admin@example.test r2-test-pass "${1:?png}" "${2:?path}"
    ;;
  run)
    script=${1:?script}; shift
    node "$H/$script" "$BASE" "$@"
    ;;
  compare)
    old=${1:?old ref} new=${2:?new ref} dir=${3:?task dir} task=${4:?task}
    stop_server
    if [ -n "${5:-}" ]; then
      FIGMA_CONFIG=$5 scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" species=/species
    else
      scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" species=/species
    fi
    ;;
  db-up)
    if ! docker ps --format '{{.Names}}' | grep -qx r2-pg; then
      docker run -d --rm --name r2-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass \
        -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine >/dev/null
    fi
    timeout 60 bash -c 'until docker exec r2-pg pg_isready -U mbg -q; do sleep 1; done'
    npm run -s db:migrate
    ADMIN_EMAIL=admin@example.test ADMIN_PASSWORD=r2-test-pass ADMIN_NAME="R2 test" npm run -s db:seed
    ;;
  fixture)
    docker exec -i r2-pg psql -U mbg -d mbg -v ON_ERROR_STOP=1 <"$H/fixture.sql"
    ;;
  db-down)
    docker stop r2-pg
    ;;
  *)
    sed -n 2,21p "$0"; exit 2
    ;;
esac
```

## Appendix F — `node_modules/.cache/r2/measure.mjs` (verbatim, T1 step 1)

Adapted from `docs/redesign/R3-landing.md` Appendix D. Rows are page px at 1440 on the seeded
database plus the fixture. The `.species-area` row: x 56 + border 1 + padding 12 = 69 and width
280 − 2 − 24 = 254 against Figma's 68 and 256 (strokes inside): within the 2px tolerance; y 519 + 1
+ 16 + title 19 + margin 9 = 564. `footer gap` is the footer's top minus the browse section's
bottom. The plan expected margin 154 collapsed with the footer's `margin-top: -1px` (153), but the
footer band's `margin-top` (≈−27px, export overflow) collapses too, so it measures **127**: the
band's layout box still sits 154 below, as in Figma. The owner accepted 127 in T4; the check line
stays as written and prints `FAIL` for it. List rows (D4 amended): results head 33 + gap 24 → list
y 576; + line 1 + padding 14 → grid 591; + grid padding 10 → card 601.
Elements inside the horizontally scrolling sidebar list (≤1080) are not overflow.

```js
// R2 layout check for /species (docs/redesign/R2-species.md, Appendix F). Not committed: it
// lives in node_modules/.cache/r2/. Run it through r2.sh: bash node_modules/.cache/r2/r2.sh measure <width> [<png>|-]
// r2.sh regress also runs it on other pages: their rows print MISSING and regress filters them out.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", shot] = process.argv.slice(2);
const width = Number(widthArg);

// Expected boxes at 1440 (Figma frame 550:773; seeded database + fixture):
// [selector, x, y, w, h, tolerance]. null = not checked. querySelector = the first match.
const EXPECT = [
  [".nav", 0, 0, 1440, 118, 2],
  [".species-head", 0, 118, 1440, 240, 1],
  [".species-head__title", 80, 201, null, 104, 1],
  [".species-head__title-img", 81, 213, 1098, 79, 1],
  [".species-head__lede", 80, 321, null, 22, 2],
  [".species-search input", 56, 407, 1328, 48, 1],
  [".species-areas", 56, 519, 280, null, 1],
  [".species-area", 68, 564, 256, 37, 2],
  [".species-results", 368, 519, 1016, null, 1],
  [".species-sort select", null, 519, null, 33, 2],
  [".species-list", 368, 576, 1016, null, 2],
  [".species-grid", 368, 591, 1016, null, 2],
  [".species-card", 378, 601, 325, 426, 2],
  [".species-grid > li:nth-child(2) .species-card", 713, 601, 325, 426, 2],
  [".species-card__photo", 393, 616, 295, 220, 2],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
// Load lazy images (card photos, the footer logo) before checks and shots (vault trap).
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
  const overflow = [...document.querySelectorAll(".page *")]
    .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && el.getClientRects().length)
    .filter((el) => !el.closest(".forest-backdrop, .species-areas__list"))
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`)
    .slice(0, 20);
  const headings = [...document.querySelectorAll("h1, h2, h3")].map((h) => {
    const img = h.querySelector("img");
    return `${h.tagName}: ${(h.textContent.trim() || (img && img.alt) || "").replace(/\s+/g, " ")}`;
  });
  const images = [...document.querySelectorAll(".page img")]
    .filter((i) => !i.closest(".forest-backdrop"))
    .map((i) => `${i.getAttribute("src")} alt="${i.alt}" ok=${i.complete && i.naturalWidth > 0}`);
  const buttons = [...document.querySelectorAll(".species-browse button")]
    .map((b) => (b.getAttribute("aria-label") || b.textContent).trim().replace(/\s+/g, " "));
  const browse = document.querySelector(".species-browse");
  const footer = document.querySelector(".footer");
  const footerGap = browse && footer
    ? Math.round(footer.getBoundingClientRect().top - browse.getBoundingClientRect().bottom)
    : null;
  return {
    pageHeight: document.documentElement.scrollHeight,
    hscroll: document.documentElement.scrollWidth > innerWidth,
    boxes, overflow, headings, images, buttons, footerGap,
  };
}, EXPECT.map((e) => e[0]));

console.log(`width ${width}, page height ${data.pageHeight}`);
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
if (data.footerGap !== null) {
  const ok = Math.abs(data.footerGap - 154) <= 2;
  console.log(`footer gap ${data.footerGap}` + (width === 1440 ? ` ${ok ? "PASS" : "FAIL"} (want 154±2)` : ""));
}
console.log(`horizontal scroll: ${data.hscroll ? "YES" : "none"}`);
console.log(`overflow past the viewport: ${data.overflow.length ? data.overflow.join(", ") : "none"}`);
console.log("headings:\n  " + data.headings.join("\n  "));
console.log("images:\n  " + data.images.join("\n  "));
console.log("buttons:\n  " + data.buttons.join("\n  "));
if (shot) { await page.screenshot({ path: shot, fullPage: true }); console.log(`screenshot ${shot}`); }
await browser.close();
```

## Appendix G — `states.mjs` checks (1440)

**Written by the main session** (a spec, not a verbatim file): rows 01–14, the probe and the
`SKIP` path in T4 (step 8a); rows 15–30 in T5 (step 4a). Copy the skeleton of
`docs/redesign/R3-landing.md` Appendix E (launch with `reducedMotion: "reduce"`, `check()`,
`style()`, output, PASS count) and implement these checks in order, one `check()` line each,
numbered `01`…`30` at the start of the line. Before row 15 run one probe: if clicking Rafflesia
manillana's card shows no `.plant-modal` within 2 s (T4), rows 15–30 print `SKIP <n> <name>` and
the script ends; the summary is then `14/14 PASS, 16 SKIP`, else `30/30 PASS`. Names and numbers
come from *Test environment* → *The nine plants*. **Ids are read from the page, never hard-coded.**
Scroll with `behavior: "instant"` before pointer actions (vault trap). Focus-ring checks read
`` `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}` `` as R3 does.

1. All count `9`; 3D Plant Models count `4`; place counts in order `1, 2, 1, 1, 1`.
2. Results line `Showing 9 plants · All, sorted by name (A to Z)`.
3. Cards in Name A–Z order (the nine names, *Test environment*); no `.species-group` or
   `.species-group__head`; `.species-list` top and bottom borders `1px solid rgb(185, 190, 179)`.
4. Click Tree World → 2 cards (Jade Vine, Philippine Tree Fern); both card areas `Tree World`;
   URL has `area=<id>` (keep this id as `treeWorldId` for row 10); line `Showing 2 plants · Tree
   World, sorted by name (A to Z)`.
5. Click 3D Plant Models → 4 cards; URL `area=3d`; click All → URL has no `area`.
6. Type `vine` → 3 cards; line ends ` · matching “vine”`.
7. Type `zzz` → `.species-list > .species-empty` text exact; clear the search.
8. Sort Z–A → first card `Waling-Waling Orchid`, last card `Jade Vine`.
9. Sort scientific → first card `Red Jade Vine`, last card `Philippine Tree Fern`; reset sort.
10. Load `/species?area=<treeWorldId>` → the Tree World button has `aria-pressed="true"` and the
    results line names Tree World.
11. Keyboard (from a fresh load of `/species`): focus the search input, Tab → the All button is
    focused and matches `:focus-visible`; keep pressing Tab (at most 12 times) until the sort
    `select` is focused, then once more → the first card's `.species-card__open` is focused, and
    its `.species-card` reads `solid 2px rgb(233, 233, 145)`.
12. Hover an area button → background `rgba(45, 59, 33, 0.6)`.
13. Card hover → border colour `rgb(233, 233, 145)`.
14. Every card button's `aria-label` starts `View description of `.
15. Click Rafflesia manillana's card (centre of the card, not the button) → `.plant-modal` visible;
    `document.activeElement` is `#plant-modal-title`; URL has `plant=<id>`.
16. Pills: `Molave Forest`, `RARE · PARASITIC`, `3D model`; tabs `3D model` (pressed), `Photos`.
17. Lazy Three.js. From the start of the script, keep the body of every response whose
    `request().resourceType()` is `script` (`page.on("response")`, `await res.text()`), tagged
    with whether row 15 had happened. Row 17: no script loaded **before** row 15 contains the
    string `webgl2` (Three's renderer has it; Next's own code does not); after
    `.plant-modal__viewer .map2-viewer` appears, wait for network idle → at least one script
    loaded **after** row 15 contains `webgl2`. (Chunk URLs are hashed, so a URL check proves
    nothing.)
18. Facts `FAMILY Rafflesiaceae`, `ORIGIN Luzon, Philippines`, `STATUS Endangered`; section
    headings `About the plant, Uses and importance, Did you know?, References`; the References
    link `href` = `https://en.wikipedia.org/wiki/Rafflesia_manillana`, `target="_blank"`.
19. `Found at: Molave Forest`; counter `6 of 9`.
20. Click Photos → `.plant-gallery img` alt `Forest floor`; no nav buttons (1 photo).
21. Next → name `Red Jade Vine`, counter `7 of 9`, tab reset to `3D model`.
22. Escape → modal gone; focus on Red Jade Vine's card button; URL has no `plant`.
23. Open Jade Vine → no tabs, no `3D model` pill; pills `Tree World`, `VULNERABLE`; gallery count
    `1 / 3`, image alt `Jade vine flowers`; Next photo → `2 / 3`. Keep the `plant=` value from the
    URL as `jadeVineId` for row 28.
24. Previous disabled on Jade Vine (`1 of 9`); press Next ×8 → `9 of 9`, Next disabled and focus on
    Previous.
25. Tab ×20 inside the modal → focus never leaves `.plant-modal`.
26. Backdrop click (corner of the backdrop) → modal closes.
27. Open Narra → no `.plant-modal__facts`, only the `About the plant` section (seed
    description), no `.plant-modal__found` (Narra has no place), `.plant-gallery__empty` reads
    `No photo yet`.
28. Load `/species?plant=<jadeVineId>` → modal open with `Jade Vine`.
29. While open, `document.body.style.overflow` is `hidden`; after close it is restored.
30. Back to Gallery closes and returns focus.

Expected: T4 `14/14 PASS` + 16 `SKIP`; T5 `30/30 PASS`.

## Appendix H — `node_modules/.cache/r2/modal.mjs`

**Written by the main session in T5** (step 4a; a spec). Arguments (from `r2.sh modal`): `<url> <width>
<png> <plant common name>`. Launch Chromium as `measure.mjs` does (Appendix F: `PLAYWRIGHT_MODULE`,
`CHROMIUM`), viewport `<width>`×900, `reducedMotion: "reduce"`; go to `<url>`, wait for network
idle; find the card button whose `aria-label` is `View description of <plant>` (exit 1 with
`no card for <plant>` if missing), scroll it to the centre with `scrollIntoView({ block: "center",
behavior: "instant" })` (vault trap: smooth scroll), click it, wait for `.plant-modal`; wait
1500 ms (model or photo load); save a **viewport** screenshot to `<png>`; print
`modal box X,Y,W,H` from `.plant-modal`'s bounding box (rounded integers) and `screenshot <png>`.

## Appendix I — `docs/evidence/r2/t4/t4-figma.json` (T4 step 11)

Format: `scripts/evidence/figma-compare.mjs:6`–`12` and the R3 example
`docs/evidence/r3/t2/t2-figma.json`. Write this file, replacing `<T3>` and `<T4>` with the short
hashes (T4 step 11). A region is drawn only on the panels that define it: region 4 has no `old`
(the old page had no results head). Paths resolve against the config's folder.

```json
{
  "task": "t4",
  "title": "R2 Species page",
  "oldRef": "<T3>",
  "newRef": "<T4>",
  "pages": [
    {
      "name": "species",
      "old": "/species",
      "new": "/species",
      "label": "/species",
      "figma": "figma-src/r2-figma-species.jpg",
      "figmaNode": "Species and Plants 550:773",
      "regions": [
        {
          "title": "Header",
          "old": { "sel": ".page-header" },
          "new": { "sel": ".species-head" },
          "figma": { "rect": [0, 118, 1440, 240] },
          "oldText": "Flat \"Species & Plants\" page header.",
          "newText": "Figma SVG title (D21) in a 104px h1 and the lede; header 240 tall.",
          "figmaText": "347:720 header: title 572:922 (ITC Flora Bold 64, texture), lede 347:723 Inter 18."
        },
        {
          "title": "Search",
          "old": { "sel": ".search" },
          "new": { "sel": ".species-search" },
          "figma": { "rect": [0, 379, 1440, 128] },
          "oldText": "White search pill above the category chips.",
          "newText": "Yellow full-width pill, 1328x48 at y 407, in a 128-tall band.",
          "figmaText": "638:1515 search frame (fixed 128) with input 638:1516."
        },
        {
          "title": "Browse by area",
          "old": { "sel": ".chip-row" },
          "new": { "sel": ".species-areas" },
          "figma": { "rect": [56, 519, 280, 688] },
          "oldText": "Category chips (dropped, D3).",
          "newText": "All, 3D Plant Models, divider, then the database's places with counts (D10, D11).",
          "figmaText": "638:1519 area filter; its place names are sample data."
        },
        {
          "title": "Results line and sort",
          "new": { "sel": ".species-results__head" },
          "figma": { "rect": [368, 519, 1016, 33] },
          "oldText": "None: the old page had no results line or sort.",
          "newText": "\"Showing 9 plants · All, sorted by name (A to Z)\" and a 3-option sort (D4, D14).",
          "figmaText": "638:1576 results line, 638:1577 sort."
        },
        {
          "title": "Card list",
          "old": { "sel": ".species__grid" },
          "new": { "sel": ".species-list" },
          "figma": { "rect": [368, 576, 1016, 945] },
          "oldText": "612px photo cards with map links.",
          "newText": "One sorted grid between two lines, no letter headings (D4 amended); 325x426 cards: photo, status pill, name, scientific name, area, View Description.",
          "figmaText": "638:1579 group, card 645:2948; Figma's letters are #21211C (invisible)."
        }
      ]
    }
  ]
}
```

**T6 (`docs/evidence/r2/t6/t6-figma.json`):** the same file with `"task": "t6"`, `"oldRef":
"b374b2e"`, `"newRef": "<LAST>"` and `"figma": "../t4/figma-src/r2-figma-species.jpg"`.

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

## Appendix K — `node_modules/.cache/r2/admin-flow.mjs` (spec, T3 step 9)

**Written by the main session in T3.** It runs through `bash node_modules/.cache/r2/r2.sh run
admin-flow.mjs`, so `process.argv[2]` is the base URL and the working directory is the repo root.
Launch Chromium and sign in exactly as `admin-shot.mjs` does (Appendix J; `admin@example.test` /
`r2-test-pass`), viewport 1440×900. Print one line per check: `✅ C<n> <what>` or
`❌ C<n> <what> (got <value>)`, then `<passed>/9 ✅`. Exit 1 if any check fails.

Helpers: **save** = click `form:has(input[name="family"]) button[type="submit"]` and wait for
`.admin-toast__text` with the expected text; **items** = `.admin-photos__item`; **thumb n** = the
`src` of `.admin-photos__thumb` in item n; **on disk** = `fs.existsSync("public" + path)`. Jade
Vine is `/admin/map/plants/1` (Appendix J note); C1 first checks that
`input[name="common_name"]` is `Jade Vine`.

| # | Steps | Expect |
|---|-------|--------|
| C1 | Open Jade Vine | 3 items; the Cover badge (`.admin-photos__cover`) only in item 1; thumb 1 `/images/jade-vine.jpg` |
| C2 | Click "Move earlier" in item 3, then "Move earlier" in item 2 (the same photo, now second); save; reload | toast `Species saved.`; after reload thumb 1 `/images/forest-full.webp`, still 3 items (the migrated/fixture paths survive a save) |
| C3 | `setInputFiles` on the "Add photos" input with `node_modules/.cache/r2/test-a.png` and `test-b.png`; wait for 5 items; save; reload | 5 items; thumbs 4 and 5 start `/uploads/species/`; both on disk. Also print (info, not a check) the HTTP status of thumb 4: `next start` may not serve files added after the build; nginx serves `/uploads/` in production |
| C4 | Note thumb 5's path; click "Remove" in item 5; save; reload | 4 items; that path is no longer on disk |
| C5 | Fill `family` = `Fabaceae`, `uses` = `Ornamental vine` + newline + `Bat pollinated`; save; reload | both values kept |
| C6 | Fill `family` with 121 × `a`; click submit | a `.field__error` with `That family is too long.`; after reload `family` is still `Fabaceae` |
| C7 | Copy `test-b.png` to `node_modules/.cache/r2/limit-1.png` … `limit-9.png` (`fs.copyFileSync`); `setInputFiles` with the nine | 12 items; the message `Only 12 photos per plant; the rest were skipped.`; the file input is disabled. Do **not** save (reload to discard) |
| C8 | `/admin/map/plants/new`: `common_name` = `R2 test plant`, add `test-a.png`, wait for 1 item, submit | URL matches `/admin/map/plants/<id>?notice=species-added`; toast `Species added.`; 1 item, its path on disk (note it) |
| C9 | `/admin/map/plants`: in the `li.admin-card` containing `R2 test plant`, click "Delete" then "Confirm" | URL ends `?notice=species-deleted`; toast `Species deleted.`; C8's path is no longer on disk |

After the run the main session applies `r2.sh fixture` (T3 step 9) to restore Jade Vine.
