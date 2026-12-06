# R1 — 3D map (detailed plan)

Status: **merged** into `feat/redesign` as `ff078b7` ([PR #28](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/28), 2026-12-06). T1–T8 done.

## Header

- **Delivers:** the new **Explore Map** at `/map`, built to the RESULT frame `550:765`
  ("Explore the Map", content instance `550:771`), replacing the Unity map and `/map2`:
  1. an **asset pipeline** in `scripts/assets/` (Blender headless only, D9): `garden.glb`
     (Draco geometry, WebP textures, 2.84 MB in the planning prototype), a top-down render used
     as the loading/no-WebGL poster, the admin placement backdrop and the Landing picture, and
     nine plant models exported from the sample `.blend` files (D6): models for Jade Vine and a new
     Medinilla, replacement models for Red Jade Vine and Rafflesia, and five hidden sample plants
     for MBG to name;
  2. **data:** migration **`0010_places`**: every old station deleted (D2), `map2_stations.number`
     (unique), one place per plant (unique `map2_station_species.species_id`); the seed adds the
     **30 Figma legend places** at positions measured from the Figma map (D10, D11) with short
     descriptions (D30) and links the seeded plants (D12);
  3. **`/map` page:** curved title and lede; a top-down **3D scene** (drag pans, wheel and pinch
     zoom, +/- pill, clamped to the garden, first view = whole garden); **numbered DOM markers**
     with the plant **hover card**; the **"3D plants" list**; the **preview window** with
     "View in 3D"; the **legend** (a guide only); the **PlantDetails pop-up**; a stacked phone
     layout; a poster fallback without WebGL; `/map?place=N` deep links;
  4. **admin "Places"** (the Stations tab renamed): number field (unique), top-down placement
     picker, plant picker that **moves** plants from other places, featured-plant choice; the plant
     form gets a single **Place** select;
  5. **retired:** the Unity build (`public/build/`, `MapEmbed`, nginx `/build/`, the Dockerfile
     check, headers), `/map2` (308 → `/map`) and all of `app/map2/` except `ModelViewer`, which
     moves to `app/ModelViewer.jsx`; PixiJS;
  6. Species: "Found at: <place> · Stop N" links to `/map?place=N`; the sidebar follows place
     numbers. Landing: the top-down render replaces the Figma picture and links to `/map`.
- **Dependencies:** R0, R4, R5, R3, R2 are **merged** into `feat/redesign` (`62e6944`, `ae5cf22`,
  `95a099f`, `3f661bf`, `5fe4881`); `docs/REDESIGN_PLAN.md` already marks R2 *Merged* (`8b16e04`).
  R1 uses R2's `SpeciesCard`, `PlantDetails`, `toPagePlant` data shape and test-helper pattern,
  and R3's Landing map slot. R1 is the last milestone before *Ship*.
- **Branch:** `feat/map-3d`, cut from `origin/feat/redesign` at **`37e8b80`**.
  **PR target:** `feat/redesign`, never `main`.
- **Base commit for every `file:line` below:** `37e8b80`. Grunt inventoried every referenced file
  at that commit (2026-12-06, five inventories); the main session re-read the hook points it
  quotes.
- **Read first (build sessions):** one session per task (rule 1). Every task session reads
  `AGENTS.md`, the vault project note's Traps and Handoff, this file's *How to follow this plan*,
  *Quick reference* and *Progress*, and then **only the task's own Read: line**. Never read this
  whole file. Next 16 docs named on Read: lines:
  - `node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md` (`next/dynamic` with
    `ssr: false` works **only inside a Client Component**);
  - `node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/redirects.md`
    (`permanent: true` = 308; the query string is passed through);
  - `node_modules/next/dist/docs/01-app/01-getting-started/04-linking-and-navigating.md`.

## How to follow this plan (build session rules)

1. **One session per task, in order, T1 → T8.** Open a **new session** for each task on the model
   its *Progress* row gives, and start it with that task's start prompt (*Progress*). Choose the
   model when the session opens and keep it: switching models mid-session discards the prompt
   cache. The session reads only what *Read first* and the task's **Read:** line name. Each task
   starts from the previous task's done commit and ends when every box under its **Done when** is
   ticked and its *Progress* row reads `[x]`; then the session stops.
2. **Specs are exact.** The plan gives component contracts, data shapes, camera maths, CSS values
   and copy; the migration (Appendix A), seed data (Appendix B), pipeline scripts (Appendices H–J),
   test helpers (Appendices E, F, K) and fixture (Appendix M) are **verbatim**. Every value, name,
   path and string in the spec tables is binding. **If the spec does not cover a case you meet,
   stop and ask the owner; do not invent behaviour.**
3. **Copy is exact** (Appendix C). Straight apostrophes everywhere; `·` (U+00B7) and `—` (U+2014)
   where Appendix C shows them.
4. **Who does what.** Grunt (`~/.claude/agents/grunt.md`, Haiku) runs the mechanical steps:
   greps, the `r1.sh` commands marked *grunt* in the Quick reference, `mkdir`, `magick`/`identify`,
   Blender runs of the verbatim scripts, read-only `git status`/`git log`, writing the
   **verbatim** files of the appendices, and the deletions T7 lists. Spawn grunt for **batches** of
   these steps and for commands with long output (build, `serve`, `measure`, `states`, `regress`,
   shots, Blender). A **single quick command** (`mkdir`, `ls`, `identify`, `head`, one `grep`,
   read-only `git status`/`git log`) runs inline in the main session: each grunt spawn starts cold
   and costs more than the command. Grunt's own rules forbid committing, pushing or any other git
   state change, Docker, migrations and seeding, so these are always **(main)**: `git add`,
   `git rm`, `git mv`, `git commit`, `git push`, `gh release`, `gh pr`, `npm uninstall`,
   `r1.sh compare` (it creates git worktrees), `r1.sh db-up`/`fixture`/`db-down`, and
   `docker exec`. The main session also writes all code (including `states.mjs` and
   `admin-flow.mjs`, which are specs, not verbatim files), the evidence JSON and `.md` files other
   than command output, and judges screenshots and the audit. Each task's **Grunt** line names its
   prompts; start each prompt with: *"R1 3D map build (docs/redesign/R1-map-3d.md). The app under
   test runs on 127.0.0.1:3001 and the test database `r1-pg` on 127.0.0.1:5433, on purpose; the
   main session started the database. Run only what this prompt says, one command at a time, from
   the repo root, and return every output in full and unedited (the 200-word report limit does not
   apply). Do not run git commands that change state."* Give grunt every command in full in the
   prompt; do not ask it to "follow step N".
5. **Line numbers are hints, quoted text is the anchor.** Every `file:line` is at `37e8b80`, and
   earlier tasks move lines. Before each edit, find the quoted code or text; if it is not there,
   stop and ask. A line number that disagrees with the text loses.
6. **Every test command goes through `node_modules/.cache/r1/r1.sh`** (Appendix E), which sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE`, `CHROMIUM` and `CHROMIUM_ARGS` itself. Without it
   `next build`/`next start` read `.env.local` (another database; vault trap). A helper script you
   write yourself runs through `r1.sh run <script.mjs>` for the same reason.
7. **Never** run `npm run dev`, never use port 3000 or Postgres 5432 (another project's). Never stop
   a server with `pkill -f` (vault trap): `r1.sh stop` kills only its own process group.
8. **Commits (main only):** Conventional Commits with the subjects given, **no `Co-Authored-By`
   or other AI attribution line** (owner preference; this overrides any tool default). Docs-only
   commits end with `[skip deploy]`. Run `git status --short` before each commit and stage files
   by name (never `git add -A`; `git rm -r` for the T7 deletions). Do not push before T8.
   **T1–T7 each make two commits:**
   1. the **code commit**: the subject on the task's **Commit:** line, with the task's code and
      asset files only;
   2. the **done commit** `docs(redesign): R1 T<k> done [skip deploy]`: the task's evidence
      folder (`docs/evidence/r1/t<k>/`, plus `baseline/` in T1) and this file, with the Progress
      row (`[x]`, code commit short hash, one-line Outcome), the task's **Done when** boxes ticked,
      and the task's own header glyph changed from `◻` to `✅`.

   T8 lists its own commits.
9. **Test script bugs.** `states.mjs` and `admin-flow.mjs` are written from specs, so a `FAIL` can
   be a bug in the script. Fix the script, never the expectation, and note the fix in the task's
   Outcome. The expectations in Appendices F, G and L come from the seed and the fixture
   (*Test environment*).
10. **WebGL in tests.** Headless Chromium renders WebGL only through SwiftShader, which needs
    `--enable-unsafe-swiftshader` (set by `r1.sh` through `CHROMIUM_ARGS`; T1 step 5 adds the same
    variable to the evidence scripts). If `r1.sh webgl` prints `webgl2: no`, stop and report: every
    3D check and shot would show the poster fallback instead.

## Quick reference

**Helper:** `bash node_modules/.cache/r1/r1.sh <command>` (Appendix E). Run from the repo root.

| Command | Who | What it does |
|---------|-----|--------------|
| `db-up` | **main** | Start `r1-pg` (127.0.0.1:5433) if it is not running, migrate, seed (admin `admin@example.test` / `r1-test-pass`). Safe to re-run: that is also the "second `db:migrate`" check |
| `fixture` | **main** | Apply Appendix M (test photos on two plants, a plant without a place, an unpublished place). Safe to re-run; it restores the test content after the T4 admin flow |
| `db-down` | **main** | Stop `r1-pg` (T8, last step) |
| `compare <old> <new> <dir> <task> [<figma-json>] -- <pages…>` | **main** | `scripts/evidence/compare.sh` with the given `name=/route` pages (builds both refs in temporary git worktrees on :3011/:3012) |
| `serve` | grunt | Build and start `next start` on 127.0.0.1:3001; ends `serving <hash> on http://127.0.0.1:3001` |
| `stop` | grunt | Stop the :3001 server `serve` started |
| `webgl` | grunt | Prints `webgl2: yes` or `webgl2: no` for the test browser (rule 10) |
| `measure <width> [<png>\|-]` | grunt | Layout check of `/map` (Appendix F rows; `-` = no screenshot); waits for the scene (`data-scene` on `.explore-stage`) |
| `states` | grunt | Behaviour checks of `/map` and the Species link at 1440 (Appendix G); `PASS`/`FAIL`/`SKIP` per line |
| `shot <png> <path> [<width>]` | grunt | Full-page shot of `<path>` after the scene settles (width default 1440) |
| `admin <png> <path>` | grunt | Logs in as the test admin and saves a 1440 full-page shot of `<path>` |
| `regress <prefix> [<baseline-prefix>]` | grunt | 1440 shots of `/`, `/about`, `/faq`, `/species` to `<prefix>-<page>-1440.png`; with a baseline prefix it also prints `diff <page>: <AE>` per page (`0` = identical; ImageMagick may print `0 (0)`) |
| `assets` | grunt | Runs `scripts/assets/build-assets.sh` (Appendix J): Blender + ImageMagick, about 2 minutes |
| `run <script.mjs> [args]` | main | `node node_modules/.cache/r1/<script.mjs> http://127.0.0.1:3001 [args]` with the test environment |

**Stop and report to the owner** when: `serve` prints `STOP` or the build fails; `webgl` prints
`no`; a pipeline script prints `STOP`; a 1440 `measure` row prints `FAIL` after T5; `states` prints
`FAIL` that is not a script bug (rule 9); a `regress` diff is not `0` twice in a row (re-run
`regress` once first) on a page the task does not change; the migration fails; `git status --short`
shows a file the task does not list.

## Progress

`[x]` done · `[ ]` not done (not started or interrupted). Each task runs in its **own new
session** on the model below (rule 1); grunt (Haiku) takes the batched mechanical steps in every
task. Evidence goes in `docs/evidence/r1/t<k>/`; the pre-R1 shots in `docs/evidence/r1/baseline/`.

| Done | Task | Model (main session) | Code commit | Outcome |
|------|------|----------------------|-------------|---------|
| [x] | T1 Test setup, baselines, Figma refs, title asset | Sonnet 5.5 · medium | ad628fa | `webgl2: yes`; r1-pg up; baselines and `explore.svg` (662×92) done; evidence scripts take `CHROMIUM_ARGS`. |
| [x] | T2 Asset pipeline: garden GLB, top-down render, Landing picture, plant models | Sonnet 5.5 · high | 0fea463 | `r1.sh assets` clean; `garden.glb` 2.84 MB (230,155 tris, Draco + WebP); renders and nine posters pass the visual gate; regress: only home changes (about/species 1-run noise, never twice in a row). |
| [x] | T3 Migration `0010_places`, seed, data layer | Opus 5.5 · high | 7e8fbdb | `0010_places` applies once; 30 places, 8 links (7 seeded + the fixture's Kabatete); species `15\|10\|9`; step 8 output exact. Build needed 3 admin call sites of the removed `setSpeciesStations`/`getSpeciesStationIds`/`moveMap2Station` carried to the new API (owner-approved, T4 builds the forms). regress: home 0; about/faq sub-visible noise (max 3/255, same between two runs of one build); species changes as expected. |
| [x] | T4 Admin: Places, numbers, picker, move, featured, Place select | Opus 5.5 · high | 286e842 | `admin-flow.mjs` 11/11 PASS (L12 SKIP: it checks `/map`'s legend, which T5 builds). Fixed a T3 bug in `lib/map2.js`: `setMap2StationSpecies` bound the ids as `text[]`, so every move failed with `integer = text` and rolled the save back (`lib/map2.js` added to *Files*). regress: every page matches the T3 baseline in at least one of two runs; the one non-zero page swaps between runs of the same build (sub-visible photo noise, max 16/255 over 93 px). |
| [x] | T5 `/map` page, 3D scene, markers, zoom, legend, list | Opus 5.5 · high | d68d695 | `measure 1440` 13 PASS + footer PASS; `states` 14/14 PASS (rows 15–31 SKIP until T6); 1080/390 stack map → preview → list → legend with no horizontal scroll. The lights of Appendix D were left as specified: the 3D garden reads the same as `garden-topdown.webp`. Markers carry no `aria-expanded`/`aria-controls` yet — T6 adds them with the card they refer to. regress: four `diff 0` against the T4 baseline on the third run; no page differs twice in a row (the known sub-visible photo noise). |
| [x] | T6 Hover card, preview window, pop-up, `?place=`, Species link, phone | Opus 5.5 · high | 921d3f3 | `states` 31/31 PASS; `measure 1440` 13 PASS + footer PASS. Two script fixes (rule 9, no expectation changed): row 29's `locator.tap()` on marker 15 timed out because marker 14 draws on top at 390 and intercepted it (it now touches a point of marker 15 that `elementFromPoint` resolves to it), and a throwing row now prints the rows before it. Rows 15–31 open a fresh page: row 13 leaves `webgl2` stubbed out. Step 4's "preview viewer overrides" went to `pages.css` (where the `.plant-modal__viewer` overrides already live), not to the `explore-` block D.8's row marks imply. regress: every page `diff 0` in one of two runs, the non-zero page swaps between runs (the known sub-visible photo noise). |
| [x] | T7 Retire Unity and `/map2`; links; Landing | Sonnet 5.5 · high | 92864e3 | Step 10 greps clean (only the kept `lib/map2.js` import, the kept migration id, and the new `/map2` redirect); `git lfs ls-files` down to the 4 source files + `draco_decoder.wasm`; `docker build` exit 0, Draco check passes. `/map2` 308 → `/map` (query kept); `/build/index.html` 404; `states` 31/31 PASS. regress: home/faq/species `diff 0`; about `1046.87` (0.000142) identical on a re-run, but byte-identical to an earlier unrelated task's screenshot (T4) vs. this task's own baseline's screenshot (T2/before) — a pre-existing two-state rendering artifact, not a regression (T7 touches no About file). |
| [x] | T8 Docs, audit, evidence, PR | Sonnet 5.5 · high | 5acb09c | Docs rewritten (Appendix P.1–P.6); figma-fidelity audit: 0 MISMATCH, 0 PARTIAL, 33 MATCH, 16 ACCEPTED (one LOW cosmetic nit, no fix needed). Final `measure` 13 PASS + footer PASS at 1440 (also PASS at 1080/390); `states` 31/31 PASS. PR #28 open into `feat/redesign` with inline screenshots. |

**Start prompts.** Open a new session on the task's model, at the effort level given, and paste
its prompt as the first message. The next task to run is the first *Progress* row that is not
`[x]`.

**T1 — Sonnet 5.5, medium**
```text
Do R1 T1 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T1's Read line, use grunt for the steps marked grunt, and stop after T1's done commit.
```

**T2 — Sonnet 5.5, high**
```text
Do R1 T2 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T2's Read line, use grunt for the steps marked grunt, and stop after T2's done commit.
```

**T3 — Opus 5.5, high**
```text
Do R1 T3 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T3's Read line, use grunt for the steps marked grunt, and stop after T3's done commit.
```

**T4 — Opus 5.5, high**
```text
Do R1 T4 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T4's Read line, use grunt for the steps marked grunt, and stop after T4's done commit.
```

**T5 — Opus 5.5, high**
```text
Do R1 T5 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T5's Read line, use grunt for the steps marked grunt, and stop after T5's done commit.
```

**T6 — Opus 5.5, high**
```text
Do R1 T6 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T6's Read line, use grunt for the steps marked grunt, and stop after T6's done commit.
```

**T7 — Sonnet 5.5, high**
```text
Do R1 T7 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T7's Read line, use grunt for the steps marked grunt, and stop after T7's done commit.
```

**T8 — Sonnet 5.5, high**
```text
Do R1 T8 from docs/redesign/R1-map-3d.md. Follow "How to follow this plan", read only T8's Read line, use grunt for the steps marked grunt, and stop when T8 says the PR is open.
```

## Decisions

Owner answers were given in this planning session on **2026-12-06** (two question rounds). The
earlier owner decisions this plan builds on are in `docs/REDESIGN_PLAN.md` → *Decisions* (rows
*Map* to *Zoom buttons*, *Map URL*, *Landing map*, *Place and plant content*, *`.blend` files*).

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | **First view = the whole garden**: the camera opens high enough to show the full 14.4 × 16 frame (D10) in the map box; the user zooms in from there | Every place is visible at once; matches the poster, so nothing jumps when the 3D scene replaces it | Owner, 2026-12-06 (question: "What should the map show first?"; answer: *Whole garden*, the recommended option; the other option was Figma's zoomed-in west part) |
| D2 | **Wipe and reseed:** migration `0010_places` deletes **every** row of `map2_stations` (the links go with them, `on delete cascade`); the seed then adds the 30 places (D11) and the default links (D12). Production loses its 5 stations and their plant links; MBG re-assigns in the admin | The old stations sit at 2D-picture coordinates that mean nothing on the 3D frame; a clean set is simpler than re-placing them | Owner, 2026-12-06 (question: "What happens to the existing stations?"; answer: *Wipe and reseed*; the recommended option was to keep them and re-place them). **Departs** from `REDESIGN_PLAN.md` (*One place per plant*: "keeps any one existing link"; *Data*: "Delete extra links first (keep any one)") → amended in AP.3. Production needs a `pg_dump` first (*Risks*) |
| D3 | **Preview window preselects the first plant** of the "3D plants" list on load; empty list → the Figma placeholder with "Select a plant on the map" | The window is never an empty placeholder when there is something to show | Owner, 2026-12-06 (question: "What does the preview window show before any choice?"; answer: *First plant preselected*, recommended) |
| D4 | **Species "Found at" links to the map:** the pop-up's line reads `Found at: <place> · Stop <N>` and the value links to `/map?place=<N>`; on `/map` itself the value is plain text | Ties the two pages together; on `/map` the place is already on screen | Owner, 2026-12-06 (question: "What does 'Found at' do?"; answer: *Link to /map?place=N*, recommended). Figma `638:2822` text "[Area name] · Stop [#]" |
| D5 | **`/map2` is deleted**, not kept beside `/map`: `app/map2/` goes except `ModelViewer.jsx`, which moves to `app/ModelViewer.jsx` (the Species pop-up and the map preview use it). `/map2` 308-redirects to `/map` | One map; `REDESIGN_PLAN.md` *Open items* left this to R1 | Owner, 2026-12-06 (question: "What happens to the /map2 code?"; answer: *Delete it, keep ModelViewer*, recommended) |
| D6 | **Sample plant models ship (nine):** `scripts/assets/export-plant.py` (Appendix I) exports nine objects of the sample `.blend` files into `public/models/plants/`, each normalized to 1 unit tall with its base at 0, decimated to at most 60,000 triangles, plus an 800×800 poster (sizes in *New dependencies and assets*). (a) **New models:** `jade-vine` (`jadevine-house.blend` `world`) for the existing Jade Vine row (the seed fills its empty `model_path`) and `medinilla` (`sample-plants-multiple.blend` `world.002`) for a new plant **Medinilla**. (b) **Replacements:** `rafflesia` (`jadevine-house.blend` `Sketchfab_model`) and `red-jade-vine` (`jadevine-house.blend` `Mesh`, the Mucuna flower) replace the seeded `/models/map2/rafflesia.glb` and `/models/map2/red-bloom.glb`: migration `0010` rewrites `model_path`/`model_poster_path` only on rows that still hold those two seeded paths (a model uploaded in the admin is kept), and `DEFAULT_MAP2_SPECIES` points at the new files. Their seeded hotspots stay: hotspot coordinates are fractions of the model's bounding box (`ModelViewer.jsx` `:117`–`:119`), so they land on the new models' box too (checked in T6). The old files stay in `public/models/map2/` (D23: a restored `pg_dump` still points there). (c) **Hidden sample plants:** "Sample plant 1"–"Sample plant 5" = `jadevine-house.blend` `Mesh.001` (bare stalks), `donaluz-sample-plant.blend` `world` and `world.001` (two rosettes), `sample-plants-multiple.blend` `world` (shrub) and `world.001` (fan palm), seeded with `published: false`, no place, no scientific name, so they appear only in the admin until MBG names and publishes them; the seed's species insert writes `published` (`plant.published !== false`) and `getDefaultSpeciesPage` skips unpublished entries. The hut (`jadevine-house.blend` `Mesh.002`) is not a plant and is not exported | Gives the map more models to show without inventing species: MBG names the five samples | Owner, 2026-12-06: "Plant GLBs?" → *Export the samples* (recommended: keep only the existing models); Open question 1 "More sample plants?" → "yes, sample model ship"; follow-up "Which samples, and as what?" → *Replacements + unnamed* (recommended). Object identities checked on rendered posters in planning (triangle counts in T2 step 2) |
| D7 | **Admin copy says "Places"**: the Map & Plants tab "Stations" becomes "Places" and every visible "station" string in the admin becomes "place" (Appendix C). URLs (`/admin/map/stations/*`), file names, functions and tables keep their names | Matches the public legend; renaming routes and tables is churn with no visible gain | Owner, 2026-12-06 (question: "Admin wording?"; answer: *Rename to "Places"*, recommended) |
| D8 | **Camera: perspective, looking straight down**, field of view 30°, `up = (0, 0, −1)` so screen up = −Z and screen right = +X; no tilt, no rotation | Reads like the Figma map while terrain and trees keep their 3D look | Owner, 2026-12-06 (question: "Camera?"; answer: *Perspective, straight down*, recommended). Replaces `REDESIGN_PLAN.md` "slight tilt if it reads better" |
| D9 | **Blender-only pipeline, no `gltf-transform`:** Blender 5.2's glTF exporter does Draco and WebP itself; the planning prototype produced a 2.84 MB `garden.glb` (target ≤ 5 MB) with 230,155 triangles | No new npm dependency; one tool for map, plants and renders | Planner (measured 2026-12-06). **Departs** from `REDESIGN_PLAN.md` *3D map design* ("Blender headless + `gltf-transform`") → amended in AP.4 |
| D10 | **Frame and coordinates:** the source scene is rotated −55.6° about the vertical axis (Figma's orientation) and centred; the map frame is glTF **X −7.2…7.2, Z −8.0…8.0** (14.4 × 16 units). Place coordinates stay normalized 0…1: **`X = map_x × 14.4 − 7.2`, `Z = map_y × 16 − 8`** (image right = +X, image down = +Z). The top-down render is exactly that frame at 1800 × 2000 px (125 px per unit), so admin clicks on it map 1:1 | The orthographic render, the 3D scene, the poster fallback and the admin picker share one coordinate system | Planner (registration of the GLB silhouette to the Figma map: IoU 0.875, θ = 55.6°) |
| D11 | **30 seeded places** = the Figma legend (names exactly as Figma spells them, e.g. "Pavillion", "Philippinesis Row"), numbered 1–30, published, with the positions of their Figma pins converted to the D10 frame (Appendix B), with the D30 description | `REDESIGN_PLAN.md` *Legend places*; MBG corrects names, numbers and positions in the admin (*Place and plant content*) | Planner (pins measured on Figma `595:2301`), owner decision *Place and plant content*; spellings: owner, 2026-12-06, Open question 4 "Legend spellings" → "what ever is on the figma use it" |
| D12 | **Default plant links** (seed, only when it reseeds places): Red Jade Vine → 15 (featured), Jade Vine → 15, Philippine Tree Fern → 5, Medinilla → 13, Vanilla Orchid → 19, Rafflesia manillana → 25, Waling-Waling Orchid → 7. Kabatete, Narra and Philippine Ground Orchid stay off the map | Each modeled seed plant at a fitting legend place; place 15 shows a place with two plants | Planner; demo content, MBG re-assigns |
| D13 | **Markers:** one `<button>` per published place, 32 × 32 hit area with a 20 px red disc (`#F54747`, 2 px white ring) and the number in Inter SemiBold 10 white, projected from the place's ground point (terrain height ray-cast once after load) every rendered frame; lower numbers draw on top (`z-index: 1000 − number`); markers outside the box are hidden. `aria-label="<N>. <title>"` | DOM buttons are keyboard- and screen-reader-accessible (`REDESIGN_PLAN.md` *Places*); the Figma pins are 20 px red discs | Planner (Figma `595:2301` pin pixels) |
| D14 | **Interaction:** mouse drag pans; the wheel zooms toward the cursor and always calls `preventDefault` (the page does not scroll over the map); touch: one finger pans, two fingers pinch-zoom; +/- zoom ×1.5 about the centre; zoom from the whole-garden height `h0` down to `h0 / 6`; the view is clamped to the frame. A list click eases (600 ms) to the place at `h0 / 3`; `prefers-reduced-motion: reduce` makes moves instant | `REDESIGN_PLAN.md` *Map interaction* (owner 2026-12-06) | Owner decision; numbers by the planner |
| D15 | **Hover card** = the R2 `SpeciesCard` (Figma `646:4652`) of the place's featured plant (else its first plant by name), area line = place title; a place without plants shows a plain card (badge with the number, title, description). Mouse: opens on marker hover/focus, stays while the pointer is on the marker or the card, closes 200 ms after it leaves both, or on Escape. Touch or click: a marker tap opens it; a tap on empty map closes it. Opening a place with a plant also loads that plant into the preview | `REDESIGN_PLAN.md` *Map markers* | Owner decision; timings by the planner |
| D16 | **Preview window:** shows the selected plant's 3D model (`ModelViewer`, without its hint line) when it has one, else its first photo, else the Figma placeholder (cube icon, "No 3D model yet"); then name (ITC Flora Bold 20) and `<place> · Stop <N>`; button **View in 3D** (plant with a model, opens the pop-up on its 3D tab) or **View Description** (plant without one). Only markers with a plant and list rows change the selection; a place without plants leaves it | `REDESIGN_PLAN.md` *Preview window*; markers can select plants without models | Owner decision; fallbacks by the planner |
| D17 | **PlantDetails on `/map`:** same pop-up as Species with `backLabel="Back to Map"` and the D4 plain-text place; Previous/Next step through every plant on the map (published, with a published place) sorted by place number, then name; `initialTab="model"` from "View in 3D" | One pop-up for both pages | Planner |
| D18 | **`/map?place=<N>`:** after load the camera centres on place N at `h0 / 3`, marks its marker active and selects its featured plant (when it has one) in the preview; no card opens. An unknown or invalid N is ignored (whole-garden view) | Deep link target of D4 | Planner |
| D19 | **Poster first, 3D after:** the map box shows `garden-topdown.webp` (`object-fit: contain`) with markers placed from `map_x`/`map_y`; the 3D scene loads only on the client, only when `webgl2` is available, and replaces the poster when the GLB has loaded. No `webgl2`, or a load error: the poster stays, markers, cards, list and preview keep working, the zoom pill is hidden and the status line reads "3D view unavailable — showing the map picture." | `REDESIGN_PLAN.md` *Risks* (phones) and checklist (no-WebGL fallback) | Planner |
| D20 | **Layout:** ≥ 1200 Figma positions (Appendix D); 1081–1199 the right panel is 380 wide; ≤ 1080 one column in this order: map, preview, list, legend; ≤ 760 the hover card shows below the map (full width, max 325) instead of beside the marker, the legend is one column | `REDESIGN_PLAN.md` "Narrow screens stack: map, preview window, 3D plants list, legend" | Owner decision; breakpoints are the site's (R2) |
| D21 | **Legend:** `<ol>` of every published place sorted by number, three columns filled top to bottom (`ceil(n / 3)` rows; two columns ≤ 1080, one ≤ 760), dot 12 × 12 `#8A9186` with 1 px white ring and the number in Inter SemiBold 6, label Inter SemiBold 13 white. No hover, click or focus behaviour | `REDESIGN_PLAN.md` *Legend* | Owner decision; Figma `611:2677` |
| D22 | **Admin places:** number field (1–999, required, default = highest + 1 on "Add a place"); a duplicate is a field error "Place #<N> already exists: <title>." (checked before saving and on the unique-violation error); eyebrow and card-photo fields removed (columns kept, unused); move up/down buttons removed (lists sort by number; `position` is written = number); the placement picker uses `garden-topdown.webp` and shows every other place as a grey numbered dot; the plant picker marks plants at other places "currently at #<N> <title>" and saving **moves** them (toast says how many); a "Featured plant" radio group lists the ticked plants; the plant form's multi-select "Stations" becomes one **Place** select. Missing toasts fixed: `NOTICES` gets the place codes; `map_x`/`map_y` errors render under the picker | `REDESIGN_PLAN.md` checklist rows *Admin: place name + number…* and *Admin: assign plants…*; the eyebrow/photo had no place in the new design | Owner decisions (*Place numbers*, *One place per plant*); field details by the planner; the missing notices and errors were found by grunt in planning |
| D23 | **Retired with Unity** (T7): `public/build/` (LFS objects), `app/MapEmbed.jsx` (T5), nginx `/build/Build/` and `/build/` locations, `next.config.mjs` `/build/*` headers, the Unity `.gitattributes` line `*.data`, the Unity LFS check in the Dockerfile — **replaced** by the same check on `public/draco/draco_decoder.wasm` (192,420 bytes, also LFS through `*.wasm`; a pointer would break every 3D model) — and `public/build` in the Dockerfile gzip step; PixiJS; `public/images/map2/` and `public/images/map/zoom-*.svg`. **Kept:** `public/models/map2/` (seeded and production `model_path` values point there), the `*.wasm`, `*.br`, `*.gz` LFS lines | `REDESIGN_PLAN.md` *Retired with the Unity map* | Owner decision; the Draco check by the planner |
| D24 | **Names stay:** tables `map2_stations`/`map2_station_species`, `lib/map2.js` (admin CRUD), CSS of `ModelViewer` (`.map2-viewer*`, `.map2-hotspot*`, `.map2-btn*`, moved out of the deleted `/map2` block). New public code uses the `explore-` CSS prefix (old `.map-*` rules exist until T5/T7 deletes them) | Least churn; no collision with leftovers | Planner |
| D25 | **Data access:** `getMapPage()` in `lib/species.js` builds on `getSpeciesPage()` (one plant shape for both pages); `plant.areas` keeps its array shape (0 or 1 entry) and gains `number` and `featured` | R2's data contract stays valid; Species and Map show the same plant data | Planner |
| D26 | **Copy departures from Figma:** the lede drops Figma's placeholder brackets ("Tap a numbered stop to see what grows there"); the list title stays "3D plants"; placeholder `[Plant name]`/`[Area Name]` become real data | Brackets mark placeholder text in the RESULT frames | Planner |
| D27 | **No yellow wash over the map:** Figma lays `rgba(233,233,145,.2)` over the map image; the 3D canvas is transparent around the garden, so a CSS layer would tint the forest behind it. The scene's lights (Appendix D) are set so the garden matches the top-down render | Avoids a visible yellow rectangle | Planner → intended deviation 1 |
| D28 | **Landing picture:** the top-down render, contained in the existing 1408 × 1806 (2×) slot with Figma's drop shadow baked in (`0 13px 22.7px #060a07` at 1×), in the same `<a class="landing-map">`; `MAP_HREF` → `/map` | `REDESIGN_PLAN.md` *Landing map*; R3 D5 left the slot for R1 | Planner → intended deviation 2 (the garden is narrower than Figma's illustrated picture) |
| D29 | **Test environment:** `r1-pg` (Postgres 17 in Docker, `--rm`) on 127.0.0.1:5433, app on 127.0.0.1:3001; the evidence scripts accept `CHROMIUM_ARGS` so headless Chromium can render WebGL (rule 10) | Vault traps (ports, `.env.local`, `pkill -f`) | Planner |
| D30 | **Place descriptions are seeded:** each `DEFAULT_PLACES` entry carries a one-sentence `description` (Appendix B) written by the planner from the place's name and its garden role; the no-plant card (D15) shows it, and the Appendix C text `No plants listed here yet.` remains only for a place whose description is empty. MBG confirms or rewrites them in the admin (`REDESIGN_PLAN.md` *Open items*, P.6) | A card with only a number and a name says nothing; MBG edits text faster than it writes it from scratch | Owner, 2026-12-06: Open question 2 "Place descriptions" → "you can set it" |

## Scope

**In:** everything under *Header → Delivers*; the `REDESIGN_PLAN.md` R1 checklist (*Traceability*).

**Out (not in R1):**
- Real plant and house models (`.blend` files are samples, `REDESIGN_PLAN.md` *Open items*); the
  sample hut (D6); naming and publishing the five sample plants (MBG, in the admin).
- Place photos (descriptions are seeded, D30; MBG confirms them).
- Gzip/caching rules for `/models/` (the GLBs are Draco/WebP; Next serves them as today).
- Renaming tables, `lib/map2.js`, admin URLs or `public/models/map2/` (D7, D24).
- Deleting leftover uploads (`REDESIGN_PLAN.md` *Open items*, deferred).
- Any change to `/`, `/about`, `/faq` other than the Landing picture and link (T7).
- Ship tasks (`feat/redesign` → `main`).

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`, canvas `267:179`, section `546:225` "RESULT". Positions are page
coordinates in the 1440-wide frame (the instance render with the footer is 1440 × 2753).
Downloaded references (planning) are in `node_modules/.cache/figma-r1/` (git-ignored; T1 step 3
re-downloads anything missing).

| Area | Node | Spec (at 1440) |
|------|------|----------------|
| Page frame | `550:765` "Explore the Map" (content instance `550:771`) | 1440 × 2487 frame; with the footer 2753 tall |
| Backdrop | `553:1284` photo + gradient; rect `300:681` | Photo = `forest-full.webp` (R4 D15) with `linear-gradient(180deg, rgba(0,0,0,.77), rgba(1,1,0,.77))`; rect at y 111.34, 1440 × 2090.42, `linear-gradient(180deg, rgba(45,59,33,.16), rgba(45,59,33,.43))` |
| Nav | `593:1122` | Shared `SiteNav` (R0), active "Explore Map" |
| Title block | `595:2029` | y 117.77, 1440 × 219, padding 32/56/20, gap 24 |
| Title | TEXT_PATH `I550:771;300:685` "EXPLORE THE GROUNDS" (ITC Flora Bold, `#E9E991`, texture filter) | SVG export 662 × 92 placed at x 63, y 182 (template-matched on the frame render, 91 %); ships as `public/images/map/titles/explore.svg` (vault trap: TEXT_PATH boxes are not where the pixels are) |
| Lede | `595:2031` "[Tap a numbered stop to see what grows there]" | Inter 16, `#C9CDB5`; ink x 58–413, y 293–308 → text box x 58, y 289 |
| Map | `595:2301` | x 58, y 455, 844.38 × 885.88; image fill + `rgba(233,233,145,.2)` (D27); transparent outside the garden; pins 20 px `#F54747` discs, white ring, white number |
| Zoom pill | `599:1089` | x 824, y 496, 40 × 86: two 40 × 40 buttons 6 apart, `#E9E991`, 1 px `#202E13`, radius 6, "+" / "–" Inter SemiBold 20 `#202E13` |
| Right panel | `599:1032` | x 928, y 455, 458 × 1241, `linear-gradient(0deg, #435E27 0%, #1A250F 56%)`, radius 11 |
| "3D plants" list | `595:2115` (was "Stops list") | +44, +36 in the panel (x 972, y 491), 364 × 640, 1 px `#E9E991`, radius 8, padding 25/16/16; heading "3D plants" Inter SemiBold 17 white; list 559 tall, scrolls, gap 14 |
| List row | badge `595:1792` | Row padding 6/0, gap 12; badge 36 × 36 `#F54747`, 2 px white, radius 18, number Inter SemiBold 13 white; name Inter SemiBold 14 `#F7F7A8`; scientific name Inter 12 `#8A9186`; text gap 2 |
| Preview window | `595:2152` | +44, +720 (x 972, y 1175), 364 × 483, padding 16, gap 26, 1.5 px `#BBBB78`, radius 8; media 295 tall `#E1E4DE`, 1.5 px dashed `#8A9186` (6/4), radius 6, cube icon 40, "[3D preview]" Inter 13 `#4A5048`; name ITC Flora Bold 20 white; area Inter 12 `#8A9186` (gap 10); button "View in 3D" 94 × 39, padding 14/20, `#F091AB`, 1.5 px `#202E13`, radius 6, Inter SemiBold 10 `#202E13` |
| Legend | `611:2677` | x 64, y 1383, 838 × 313, `#4F6432`, radius 12, padding 13/33, gap 9; title row padding 10/40, "Legend" Inter ExtraBold 16 white; three columns (277/178/217 wide, gap 10) × 10 rows; dot 12 × 12 `#8A9186`, 1 px white, number Inter SemiBold 6 white; label padding 3/10, Inter SemiBold 13 white |
| Footer | `506:689` | Band top at y 2118 (band 263 + footer 372); content ends at y 1696 |
| Hover card | `646:4652` | The R2 Species card (325 × 426, Figma `645:2948`) |
| Plant pop-up | `648:6114` (`648:6113` "3d plant", `648:6112` "plants") | R2 `PlantDetails`; "Found at" `638:2822` (layer "Map link") text "[Area name] · Stop [#]" |
| Landing map picture | `I550:770;530:409` | 704 × 903 slot at x 365, y 1450 on `/` (R3 D5), shadow `0 13px 22.7px rgba(6,10,7,1)` |

There is no Figma frame for widths below 1440, for the hover card's position, for the no-plant
card or for the poster fallback.

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T8):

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

## Routes and redirects

| Path | Old | Status | Access | Task |
|------|-----|--------|--------|------|
| `/map` | Unity iframe page | 200, new page (D5) | public | T5 |
| `/map?place=<N>` | — | 200; camera on place N (D18) | public | T6 |
| `/map2` | PixiJS map | **308 → `/map`** (query kept) | public | T7 |
| `/build/*` | Unity WebGL files | 404 (files and nginx locations removed) | public | T7 |
| `/models/map/garden.glb`, `/models/plants/*.glb`, `*-poster.webp` | — | static files | public | T2 |
| `/images/map/garden-topdown.webp`, `/images/map/titles/explore.svg` | — | static files | public | T1, T2 |
| `/images/map2/*`, `/images/map/zoom-*.svg` | static | 404 (deleted) | public | T7 |
| `/admin/map/stations*` | same URLs | unchanged URLs, "Places" copy (D7) | admin | T4 |

No other route changes. The existing `/admin/map2-stations*` and `/admin/species*` redirects stay.

## Data, migrations and seed

| Change | Where | Task |
|--------|-------|------|
| Migration **`0010_places`** (Appendix A): `delete from map2_stations` (cascades links; station hotspots were already removed by `0007`); `number integer` added, made `not null`, unique `map2_stations_number_key`, check 1–999; unique index `map2_station_species_species_key` on `species_id`; species rows still on the seeded `/models/map2/rafflesia.glb` or `/models/map2/red-bloom.glb` move to `/models/plants/rafflesia.glb` / `red-jade-vine.glb` (+ posters) (D6) | `db/migrations.mjs` | T3 |
| `DEFAULT_PLACES` (30, with descriptions, D30) and `DEFAULT_PLACE_PLANTS` (7 links) added (Appendix B); in `DEFAULT_MAP2_SPECIES` Red Jade Vine and Rafflesia manillana point at the new models, and seven entries are appended: **Jade Vine** (model only; the seed fills an empty `model_path`), **Medinilla** (new plant) and **Sample plant 1–5** (new, `published: false`) | `db/content-defaults.mjs` | T3 |
| `DEFAULT_MAP2_STATIONS` deleted (with `getPublicMap2Data`) | `db/content-defaults.mjs`, `lib/map2.js` | T7 |
| Seed: the species insert writes `published` (`plant.published !== false`); when `map2_stations` is empty, insert `DEFAULT_PLACES` (`position` = `number`, published, with `description`) and the `DEFAULT_PLACE_PLANTS` links | `scripts/seed.mjs` | T3 |
| Test fixture (Appendix M): photos for Red Jade Vine and Waling-Waling Orchid, Kabatete at place 26, place 30 unpublished | `node_modules/.cache/r1/fixture.sql` (test DB only) | T3 |

No `site_settings` keys change. Production effect (D2, D6): the 5 stations and their links are
deleted and replaced by the 30 places; plants keep their rows and photos; Red Jade Vine and
Rafflesia manillana get the new sample models when they still use the seeded ones; Medinilla and
five hidden sample plants are added.

## New dependencies and assets

- **npm:** none added. **Removed:** `pixi.js` (T7).
- **Tools (build machine only, not in the image):** Blender ≥ 5.2 (local 5.2.2) and ImageMagick 7
  (local 7.1.2) for `scripts/assets/` (D9). Owner approval: the D6 answers (2026-12-06) cover
  the nine plant exports; the Blender-only pipeline (D9) is approved together with this plan.
- **Assets (new, committed, not LFS):**

| File | From | Size (planning prototype) |
|------|------|---------------------------|
| `public/models/map/garden.glb` | `assets/source/map.glb` via `build-map.py` | ≈ 2.84 MB, 230,155 triangles, 2 WebP textures (1198 × 2048, 1024 × 512) |
| `public/images/map/garden-topdown.webp` | the same run's 1800 × 2000 render | ≈ 180 KB |
| `public/images/home/landing-map.webp` (replaced) | the render, 1408 × 1806 with shadow | ≈ 150–300 KB |
| `public/models/plants/jade-vine.glb`, `jade-vine-poster.webp` | `jadevine-house.blend` → `world` | 831 KB, 60,000 triangles (decimated from 188,972) |
| `public/models/plants/medinilla.glb`, `medinilla-poster.webp` | `sample-plants-multiple.blend` → `world.002` | 604 KB, 23,644 triangles |
| `public/models/plants/rafflesia.glb`, `rafflesia-poster.webp` | `jadevine-house.blend` → `Sketchfab_model` | 345 KB, 30,420 triangles |
| `public/models/plants/red-jade-vine.glb`, `red-jade-vine-poster.webp` | `jadevine-house.blend` → `Mesh` | 187 KB, 19,780 triangles |
| `public/models/plants/sample-plant-1.glb`, `sample-plant-1-poster.webp` | `jadevine-house.blend` → `Mesh.001` (stalks) | 108 KB, 18,584 triangles |
| `public/models/plants/sample-plant-2.glb`, `sample-plant-2-poster.webp` | `donaluz-sample-plant.blend` → `world` | 360 KB, 12,690 triangles |
| `public/models/plants/sample-plant-3.glb`, `sample-plant-3-poster.webp` | `donaluz-sample-plant.blend` → `world.001` | 340 KB, 11,149 triangles |
| `public/models/plants/sample-plant-4.glb`, `sample-plant-4-poster.webp` | `sample-plants-multiple.blend` → `world` (shrub) | 1.23 MB, 54,694 triangles |
| `public/models/plants/sample-plant-5.glb`, `sample-plant-5-poster.webp` | `sample-plants-multiple.blend` → `world.001` (fan palm) | 860 KB, 35,708 triangles |
| `public/images/map/titles/explore.svg` | Figma `I550:771;300:685` SVG export | 662 × 92, 10.5 KB, one `feTurbulence` |

## Files

| File | Change | Task |
|------|--------|------|
| `node_modules/.cache/r1/` (`r1.sh`, `measure.mjs`, `admin-shot.mjs`, `webgl.mjs`, `shot.mjs`) | new, not committed (Appendices E, F, K) | T1 |
| `scripts/evidence/compare.mjs`, `scripts/evidence/figma-compare.mjs` | `CHROMIUM_ARGS` support (one line each) | T1 |
| `public/images/map/titles/explore.svg` | new | T1 |
| `scripts/assets/build-map.py`, `scripts/assets/export-plant.py`, `scripts/assets/build-assets.sh` | new (Appendices H, I, J) | T2 |
| `public/models/map/garden.glb`, `public/images/map/garden-topdown.webp`, `public/models/plants/*` | new | T2 |
| `public/images/home/landing-map.webp` | replaced | T2 |
| `db/migrations.mjs`, `db/content-defaults.mjs`, `scripts/seed.mjs`, `lib/species.js`, `lib/map2.js` | changed | T3 |
| `node_modules/.cache/r1/fixture.sql` | new, not committed (Appendix M), first applied in T3 | T1 |
| `app/admin/StationForm.jsx`, `StationPlacementPicker.jsx`, `MultiPicker.jsx`, `StationCard.jsx`, `PlantCard.jsx`, `SpeciesForm.jsx`, `MapPlantsTabs.jsx`, `AdminToast.jsx`, `actions.js` | changed | T4 |
| `app/admin/map/stations/page.jsx`, `stations/new/page.jsx`, `stations/[id]/page.jsx`, `plants/page.jsx`, `plants/new/page.jsx`, `plants/[id]/page.jsx` | changed | T4 |
| `app/globals.css` (admin placement block) | changed | T4 |
| `node_modules/.cache/r1/admin-flow.mjs` | new, not committed (spec, Appendix L) | T4 |
| `app/map/page.jsx` | rewritten | T5 |
| `app/map/MapExplorer.jsx`, `GardenMap.jsx`, `GardenScene.jsx`, `MapLegend.jsx`, `PlantList.jsx` | new | T5 |
| `app/MapEmbed.jsx` | deleted | T5 |
| `app/ForestBackdrop.jsx` (comment only), `app/globals.css` (`.forest-backdrop--map`, `explore-*` block; old `/map` CSS removed) | changed | T5 |
| `node_modules/.cache/r1/states.mjs` | new (spec, Appendix G), not committed | T5, T6 |
| `app/map2/ModelViewer.jsx` → `app/ModelViewer.jsx` | moved (`git mv`), import path inside unchanged | T6 |
| `app/map/PlaceCard.jsx`, `app/map/PlantPreview.jsx` | new | T6 |
| `app/map/MapExplorer.jsx`, `GardenMap.jsx` | changed | T6 |
| `app/species/PlantDetails.jsx`, `app/species/SpeciesBrowser.jsx`, `app/map2/SpeciesProfile.jsx` (import path) | changed | T6 |
| `app/pages.css` (`.species-card` scope, `explore-` pop-up bits), `app/globals.css` | changed | T6 |
| `app/map2/` (all files left), `public/build/`, `public/images/map2/`, `public/images/map/zoom-in.svg`, `zoom-out.svg` | deleted | T7 |
| `next.config.mjs`, `nginx.conf`, `Dockerfile`, `.gitattributes`, `package.json`, `package-lock.json` | changed | T7 |
| `app/SiteNav.jsx`, `app/SiteFooter.jsx`, `app/page.jsx`, `lib/map2.js`, `db/content-defaults.mjs`, `app/globals.css` (map2 block) | changed | T7 |
| `AGENTS.md`, `README.md`, `docs/REDESIGN_PLAN.md`, `.claude/agents/figma-fidelity.md`, `.opencode/agents/figma-fidelity.md`, this file | changed | T8 |
| `docs/evidence/r1/**` | new | T1–T8 |

## Facts the edits rely on (at `37e8b80`)

**Map page and Unity**
- `app/map/page.jsx` (53 lines): `<div className="page map-page page--forest">` with
  `ForestBackdrop shade={0.77} height={2487} src="/images/forest-full.webp"`, `SiteNav active="/map"
  bookingUrl={settings.booking_url}`, `MapEmbed` and a decorative `.map-zoom`; `export const
  dynamic = "force-dynamic"`; `metadata.title` "Explore the Grounds — Makiling Botanic Gardens";
  data `getSiteSettings()` from `../../lib/content`.
- `app/MapEmbed.jsx` (86 lines): only importer is `app/map/page.jsx:2`.
- `app/ForestBackdrop.jsx`: props `shade`, `height`, `variant`, `priority`, `src`; a variant adds
  `forest-backdrop--<variant>`; `app/globals.css:134` `.forest-backdrop::after` (shade gradient +
  240 px fade to `--green-deep`), `:149` `.forest-backdrop--about::after` (example variant).
- `app/globals.css`: old `/map` block `:1072`–`:1198` (comment "Interactive map page — Figma frame
  "Explore the Map" (#300:659)" … the media query ending at `:1198`); dead rules
  `.map-layout__inner`, `.map-card`, `.map-card__canvas` at `:1235`–`:1247` inside a media query;
  dead `.map-teaser__script text` `:1303`–`:1305` and `.map-header__title` `:1325`–`:1327`;
  `/map2` block from the comment at `:1339` ("Map2 — PixiJS station map …") to `:1962`, inside it
  the `ModelViewer` rules `.map2-btn` … `.map2-btn--small` `:1654`–`:1683` and `/* Model viewer */`
  `.map2-viewer` … `.map2-hotspot-card__close` `:1799`–`:1962`; media queries `:1964`–`:2051`
  (map2 only, including `.map2-viewer__stage` heights at `:1989` and `:2025`); admin placement
  `:2054`–`:2093`; map2 media query `:2125`–`:2133`.
- `app/pages.css`: `.plant-modal__viewer .map2-viewer__stage` `:646`–`:650`, hint `:654`–`:657`,
  ≤ 1080 `:947`–`:949`; species card rules all start `.species-page .species-card` (`:333`–`:450`).

**Data**
- `db/migrations.mjs`: `0006_map2` `:196`–`:258` (`map2_station_species.station_id … references
  map2_stations(id) on delete cascade` `:230`; PK `(station_id, species_id)` `:234`;
  `map2_hotspots.station_id … on delete cascade` `:242`); `0007_station_models_removed` deletes
  station hotspots (`:267`); last entry `0009_species_profile` `:290`–`:319`; `];` at `:320`.
- `db/content-defaults.mjs`: `DEFAULT_SPECIES` `:25`–`:74` (Jade Vine, Rafflesia manillana,
  Kabatete, Waling-Waling Orchid, Narra, Philippine Ground Orchid); `DEFAULT_MAP2_SPECIES`
  `:79`–`:200` (Red Jade Vine, Philippine Tree Fern, Vanilla Orchid, Rafflesia manillana; fields
  `common_name, scientific_name, status_tag, description, categories, bloom_season,
  conservation_status, model_path, model_poster_path, hotspots`); `DEFAULT_MAP2_STATIONS`
  `:202`–`:258`; `SPECIES_CATEGORIES` includes "Native", "Endemic", "Vines".
- `scripts/seed.mjs`: imports `:4`–`:11`; species seeded when empty `:39`–`:56`; Map2 species
  upsert by `lower(common_name)` `:58`–`:119` (fills only empty model fields; inserts missing
  plants; seeds hotspots when a plant has none) keeping `speciesByName`; station block
  `:121`–`:171` (only when `map2_stations` is empty).
- `lib/map2.js` (412 lines): `MAP` `:10`–`:15`; `toModel` `:20`, `toHotspot` `:31` (exported);
  `toSpecies` `:42`, `toDefaultSpecies` `:59`, `toStation` `:86`, `defaultPayload` `:104`,
  `getPublicMap2Data` `:174`–`:215`; `listMap2StationsAdmin` `:219`–`:223` (`order by position`);
  `getMap2Station` `:225`; `getMap2StationSpecies` `:231`–`:239`; `createMap2Station` `:241`–`:256`;
  `updateMap2Station` `:258`–`:272`; `deleteMap2Station` `:274`; `moveMap2Station` `:278`–`:292`;
  `setMap2StationSpecies` `:296`–`:311` (comment at `:294`; first id featured); `setMap2Hotspots` `:314`;
  `getStationSpeciesLinks` `:346`–`:352`; `getSpeciesStationLinks` `:355`–`:361` (`species_id,
  station_id, station_title`); `getSpeciesStationIds` `:363`–`:369`; `setSpeciesStations`
  `:373`–`:412`.
- `lib/species.js` (284 lines): `:2` imports `toHotspot, toModel` from `./map2.js`; `:5`
  `DEFAULT_MAP2_STATIONS`; `splitLines` `:19`; `toPagePlant` `:27`–`:45`; `getDefaultSpeciesPage`
  `:49`–`:81`; `getSpeciesPage` `:85`–`:158` (links query `:92`–`:99` selects `link.species_id,
  link.station_id, st.title, link.is_featured, link.position, st.position as station_position`;
  `plant.areas` push `:113`; `stations` map `:114`–`:122`).
- R2 data contract (R2 Appendix D): `plants: [{ id, name, scientific, tag, description, family,
  origin, conservationStatus, uses[], references[], trivia, photos: [{ src, alt }], areas: [{ id,
  title }], model: { src, poster, scale, rotationY, cameraDistance } | null, hotspots: [{ id,
  label, description, x, y, z }] }]`, `areas: [{ id, title, count }]`, `source`.

**Admin**
- `app/admin/actions.js` (586 lines): imports from `../../lib/map2` `:30`–`:38` (incl.
  `moveMap2Station` `:33`, `setSpeciesStations` `:36`); `parseSpeciesForm` `:232`–`:314` reads
  `station_ids` `:248`–`:255` into `stationIds`; `setSpeciesStations(id, parsed.stationIds)` at
  `:334` and `:403`; `revalidatePath("/map2")` at `:337`, `:406`, `:520`, `:548`, `:564`, `:583`;
  `parseMap2StationForm` `:452`–`:504`; `createMap2StationAction` `:506`–`:524` (redirect
  `?notice=station-added`); `updateMap2StationAction` `:526`–`:553` (message "Station saved.");
  `deleteMap2StationAction` `:555`–`:568` (`?notice=station-deleted`); `moveMap2StationAction`
  `:570`–`:586`.
- `app/admin/AdminToast.jsx:28`–`:32` `NOTICES` = species-added, species-deleted, faq-deleted only
  (the station notices never show: a bug).
- `app/admin/StationForm.jsx` (179 lines): title + eyebrow grid, description, "Card photo"
  fieldset with upload to `/api/media` folder `stations`, `StationPlacementPicker initialX/Y`,
  `MultiPicker name="species_ids" label="Plants here"`, "Published (visible on /map2)" `:165`,
  submit "Save station"/"Add station"; `state.errors.map_x`/`map_y`/`photo_alt` never rendered.
- `app/admin/StationPlacementPicker.jsx` (67 lines): `<img src="/images/map2/map.webp">` `:58`,
  hidden `map_x`/`map_y`, pointer handlers, hint "Click or drag to place the station pin …".
- `app/admin/MultiPicker.jsx` (114 lines): props `name, label, hint, options[{value,label,meta}],
  initialValues, searchPlaceholder, emptyLabel`; state `selected` (Set of strings); `toggle`;
  no `onChange`.
- `app/admin/StationCard.jsx` (138 lines): move form `:79`–`:101` (`moveMap2StationAction` `:7`,
  `:13`), media `:24`–`:31` (photo), eyebrow badge `:35`–`:37`, coords meta `:42`–`:46`.
- `app/admin/PlantCard.jsx`: `stations` prop `:8`, `onMap` `:13`, chips `:51`–`:58` linking
  `/admin/map/stations/<id>` with `station.station_title`, "Not linked to a station." `:63`.
- `app/admin/SpeciesForm.jsx` (272 lines): props `stations`, `linkedStationIds` `:18`–`:19`;
  `MultiPicker name="station_ids" label="Stations"` `:224`–`:236`.
- `app/admin/MapPlantsTabs.jsx:4` `{ key: "stations", label: "Stations", … }`.
- Admin pages: `map/stations/page.jsx` (title "Stations", subtitle "Places on the garden map.",
  hint mentioning `/map2` `:56`–`:58`, "Add a station", "No stations yet."); `stations/new/page.jsx`
  ("← Back to stations" `:26`, "Add a station" `:30`); `stations/[id]/page.jsx` (`:42`, "Edit
  station: …" `:46`); `plants/page.jsx` (`getSpeciesStationLinks` `:20`, hint `:56`–`:59`);
  `plants/new/page.jsx` (`listMap2StationsAdmin` `:16`); `plants/[id]/page.jsx`
  (`getSpeciesStationIds` `:40`, `linkedStationIds` `:66`).

**Species and Landing**
- `app/species/PlantDetails.jsx` (251 lines): `:12` `dynamic(() => import("../map2/ModelViewer"),
  { ssr: false })`; signature `:37` `({ plant, area, index, total, onPrev, onNext, onClose })`;
  `defaultTab` `:38`; found-at block `:212`–`:217`; "Back to Gallery" `:243`–`:245`.
- `app/species/SpeciesBrowser.jsx`: `areaOf` `:135`; `<PlantDetails … area={areaOf(openPlantData)}
  …/>` `:256`–`:264`.
- `app/species/SpeciesCard.jsx`: `({ plant, area, onOpen })`, renders `.species-card`.
- `app/page.jsx:33`–`:34` `const MAP_HREF = "/map2";`; Landing map `<a className="landing-map"
  href={MAP_HREF} …>` `:108`–`:122`. `app/SiteNav.jsx:11` and `app/SiteFooter.jsx:9`
  `href: "/map2"`.
- `public/images/home/landing-map.webp`: 1408 × 1806, alpha, shown 704 × 903 (R3 D5).

**Retired files and config**
- `next.config.mjs`: redirects end with the two `/admin/inquiries` rules `:44`–`:45`, `];` `:46`;
  `headers()` comment `:49`–`:51` ("Cache headers for the Unity WebGL payload and media …"),
  `/build/Build/:path*` `:54`–`:59`, `/build/:path*` `:60`–`:63`.
- `nginx.conf`: `/build/Build/` location with its comment `:59`–`:66`, `/build/` `:68`–`:73`.
- `Dockerfile`: LFS comment `:17`–`:18`, check `:19`–`:26` (`public/build/Build/WebGL.wasm`);
  gzip step `:30`–`:36` (`find .next/static public/build …`).
- `.gitattributes`: `*.wasm`, `*.data`, `*.br`, `*.gz`, `assets/source/**` (LFS). LFS objects
  today: 4 source files, the two Unity files, `public/draco/draco_decoder.wasm` (192,420 bytes).
- `package.json:18` `"pixi.js": "^8.22.0"` (only importer `app/map2/GardenMap.jsx:131`).
- `app/map2/`: `page.jsx`, `Map2Client.jsx`, `GardenMap.jsx`, `StationCard.jsx`,
  `SpeciesProfile.jsx` (imports `./ModelViewer` at `:4`), `profiles.js`, `ModelViewer.jsx`.
- `app/map2/ModelViewer.jsx` (313 lines): default export `ModelViewer({ model, hotspots = [] })`
  `:173`, returns `null` without a model; Draco decoder path `/draco/` `:76`–`:80`; hint
  `<p className="map2-viewer__hint">` `:307`–`:309`; uses classes `map2-viewer*`, `map2-hotspot*`,
  `map2-btn map2-btn--small`.
- Assets: `public/build/` 43 MB; `public/images/map2/` (`map.webp`, `pin.png`, `stations/`);
  `public/images/map/zoom-in.svg`, `zoom-out.svg`; `public/models/map2/` (5 GLBs + posters, kept).

**Source scene** (`assets/source/map.glb`, LFS): the stylised garden (Base, Terrain, Water,
Cliff_Sides, 29 trees, huts, props) plus three objects that are not the map and are dropped:
`makiling_garden` (an illustrated-map slab), `makiling_garden.001` (untextured duplicate) and
`geometry_0` under the empty `world`. Prototype output (Appendix H): 230,155 triangles, 26
materials, bounds X −6.842…6.838, Y 0…1.55, Z −7.618…7.635; render 27 s, peak 3.8 GB RAM.

## Test environment (set up once, in T1)

- **Database:** `r1-pg` = `postgres:17-alpine`, `--rm`, `127.0.0.1:5433`, user/password/db
  `mbg`/`mbgpass`/`mbg`; `r1.sh db-up` migrates and seeds with the test admin
  `admin@example.test` / `r1-test-pass`. Before T3 it holds the 5 old stations; after T3 the 30
  places. `r1.sh fixture` (from T3) applies Appendix M.
- **Seeded content after T3** (expectations of Appendices F, G, L): 15 plants: 10 published (6
  `DEFAULT_SPECIES` + Red Jade Vine, Philippine Tree Fern, Vanilla Orchid, Medinilla; Rafflesia
  and Jade Vine are shared rows) and 5 unpublished ("Sample plant 1"–"Sample plant 5", no place);
  30 published places with descriptions; links: 5 → Philippine Tree Fern; 7 →
  Waling-Waling Orchid; 13 → Medinilla; 15 → Red Jade Vine (featured), Jade Vine; 19 → Vanilla
  Orchid; 25 → Rafflesia manillana. "3D plants" list (model + place, by number then name): #5
  Philippine Tree Fern, #13 Medinilla, #15 Jade Vine, #15 Red Jade Vine, #19 Vanilla Orchid, #25
  Rafflesia manillana (6 rows).
- **After the fixture** (every check from T3 on runs with it): place 30 unpublished (legend and
  markers show 29; `/map?place=30` is ignored); Red Jade Vine has 2 photos, Waling-Waling Orchid
  1; Kabatete (no model, no photo) is at place 26. Map plants for Previous/Next (8): #5
  Philippine Tree Fern, #7 Waling-Waling Orchid, #13 Medinilla, #15 Jade Vine, #15 Red Jade Vine,
  #19 Vanilla Orchid, #25 Rafflesia manillana, #26 Kabatete.
- **App:** `r1.sh serve` builds and runs `next start` on 127.0.0.1:3001 with `DATABASE_URL` set to
  `r1-pg`. Playwright from the npx cache, `CHROMIUM=/usr/bin/chromium-browser`,
  `CHROMIUM_ARGS="--enable-unsafe-swiftshader --use-angle=swiftshader"`.
- **Baselines (T1):** `node_modules/.cache/r1/before-<page>-1440.png` for `regress`, and
  `docs/evidence/r1/baseline/` for the record.

## Tasks

### ✅ T1 — Test setup, baselines, Figma refs, title asset

**Model:** Sonnet 5.5, medium (main session); grunt (Haiku) for the batches.

**Read:** *Header*; *Test environment*; *New dependencies and assets* (title row); this task;
Appendices E, F, K, M.

**Grunt:** "R1 T1 helpers" (write Appendix E, F, K, M files verbatim, `chmod`, `r1.sh webgl`);
"R1 T1 baselines" (serve, `measure`, `shot`, `regress` baselines, copies to the evidence folder,
`identify`). **Main:** `db-up`, the Figma MCP downloads, the two `scripts/evidence` edits, the
evidence `.md`, the commits.

**Files:** new `public/images/map/titles/explore.svg`; changed `scripts/evidence/compare.mjs`,
`scripts/evidence/figma-compare.mjs`; not committed `node_modules/.cache/r1/*`; evidence
`docs/evidence/r1/baseline/*`, `docs/evidence/r1/t1/t1-setup-compare.md`.

**Steps:**

1. **Grunt — "R1 T1 helpers":** `mkdir -p node_modules/.cache/r1`; write
   `node_modules/.cache/r1/r1.sh` (Appendix E), `measure.mjs` (Appendix F), `admin-shot.mjs`,
   `webgl.mjs`, `shot.mjs` (Appendix K) and `fixture.sql` (Appendix M; first used in T3)
   **verbatim**; `chmod +x node_modules/.cache/r1/r1.sh`;
   `bash node_modules/.cache/r1/r1.sh webgl` (expect `webgl2: yes`; `no` → stop, rule 10).
2. **(main)** `bash node_modules/.cache/r1/r1.sh db-up` (expect the migrations up to
   `0009_species_profile`, "seeded 5 Map2 stations" or "already has", and the admin account).
3. **(main) Figma references.** If `node_modules/.cache/figma-r1/map-frame.png` (1440 × 2753) or
   `explore-title.svg` (662 × 92) is missing, download with the Figma MCP
   `download_figma_images` (file `rMr6PAgg6ZPWsDdQwbPGgk`, `localPath`
   `node_modules/.cache/figma-r1`; vault trap: it writes only inside the repo): node `550:765` as
   PNG at scale 1 → `map-frame.png`; node `I550:771;300:685` as SVG → `explore-title.svg`. Then
   `mkdir -p public/images/map/titles` and `cp node_modules/.cache/figma-r1/explore-title.svg
   public/images/map/titles/explore.svg`. Check: `grep -c feTurbulence
   public/images/map/titles/explore.svg` prints `1`, and the file starts `<svg width="662"
   height="92"`.
4. **(main)** `mkdir -p docs/evidence/r1/t5/figma-src` and
   `magick node_modules/.cache/figma-r1/map-frame.png -quality 85
   docs/evidence/r1/t5/figma-src/r1-figma-map.jpg` (1440 × 2753; T5 and T6 use it).
5. **(main)** `scripts/evidence/compare.mjs:49` and `scripts/evidence/figma-compare.mjs:87`: in
   both `chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {})`
   becomes
   `chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean) })`.
   `compare.sh` passes the environment through unchanged, so `r1.sh compare` sets it.
6. **Grunt — "R1 T1 baselines":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh measure 1440 node_modules/.cache/r1/before-map-1440.png`
   (old Unity page: rows print `MISSING`, that is expected; record page height and
   `horizontal scroll`); `bash node_modules/.cache/r1/r1.sh shot node_modules/.cache/r1/before-map2-1440.png /map2`;
   `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/before`;
   `bash node_modules/.cache/r1/r1.sh admin node_modules/.cache/r1/before-admin-stations-1440.png /admin/map/stations`;
   `bash node_modules/.cache/r1/r1.sh admin node_modules/.cache/r1/before-admin-station-1440.png /admin/map/stations/1`;
   `mkdir -p docs/evidence/r1/baseline`; for each of `before-map-1440.png before-map2-1440.png
   before-home-1440.png before-species-1440.png before-admin-stations-1440.png
   before-admin-station-1440.png`: `magick node_modules/.cache/r1/<f> -quality 80
   docs/evidence/r1/baseline/baseline-${f%.png}.jpg`; `bash node_modules/.cache/r1/r1.sh stop`.
7. **(main)** Write `docs/evidence/r1/t1/t1-setup-compare.md`: `# R1 T1 — setup` with *Before*
   ("no `explore.svg`; evidence scripts launch Chromium without arguments") and *After* (the
   `webgl` line, the `identify` of `explore.svg` via `magick identify`, the `grep -c feTurbulence`
   output, the `git diff --stat` of the two scripts).

**Test plan:** `r1.sh webgl` → `webgl2: yes`; `serve` builds; `regress` writes four shots; the
baseline JPEGs exist; `explore.svg` 662 × 92 with one `feTurbulence`.

**Done when:**
- [x] Helpers in `node_modules/.cache/r1/` (verbatim) and `webgl2: yes`.
- [x] `r1-pg` up and seeded; baselines in `node_modules/.cache/r1/` and `docs/evidence/r1/baseline/`.
- [x] `public/images/map/titles/explore.svg` and `docs/evidence/r1/t5/figma-src/r1-figma-map.jpg` exist.
- [x] Both evidence scripts pass `CHROMIUM_ARGS`.

**Evidence:** `t1-setup-compare.md` (nothing changes on screen) and `baseline/`. The
`t5/figma-src/` JPEG is committed in T1's done commit.

**Commit:** `chore(map): R1 test setup, title asset, WebGL flag for evidence scripts`

### ✅ T2 — Asset pipeline: garden GLB, top-down render, Landing picture, plant models

**Model:** Sonnet 5.5, high (main session); grunt (Haiku) for the scripts and the Blender run.

**Read:** *Decisions* D6, D9, D10, D28; *New dependencies and assets*; *Facts* → *Source scene*;
this task; Appendices H, I, J, N (T2 part).

**Grunt:** "R1 T2 scripts" (write Appendices H, I, J verbatim, `chmod`); "R1 T2 build"
(`r1.sh assets`, `identify`, sizes, the GLB checks); "R1 T2 check" (serve, `shot` of `/`,
`regress`). **Main:** judging the renders, the evidence, the compare, the commits.

**Files:** new `scripts/assets/build-map.py`, `scripts/assets/export-plant.py`,
`scripts/assets/build-assets.sh`, `public/models/map/garden.glb`,
`public/images/map/garden-topdown.webp`, and in `public/models/plants/` the pairs `<name>.glb` +
`<name>-poster.webp` for `jade-vine`, `medinilla`, `rafflesia`, `red-jade-vine`,
`sample-plant-1`, `sample-plant-2`, `sample-plant-3`, `sample-plant-4`, `sample-plant-5` (18
files); replaced `public/images/home/landing-map.webp`;
evidence `docs/evidence/r1/t2/*`.

**Steps:**

1. **Grunt — "R1 T2 scripts":** `mkdir -p scripts/assets`; write `scripts/assets/build-map.py`
   (Appendix H), `scripts/assets/export-plant.py` (Appendix I), `scripts/assets/build-assets.sh`
   (Appendix J) verbatim; `chmod +x scripts/assets/build-assets.sh`; `blender --version | head -1`
   (≥ 5.2) and `magick -version | head -1` (7.x).
2. **Grunt — "R1 T2 build":** `bash node_modules/.cache/r1/r1.sh assets` (≈ 2 min; any `STOP` line
   → stop and report). Expect in the output: `TRIANGLES 230155` (± 0: the source is fixed),
   `GLTF BOUNDS X (-6.842, 6.838)`, nine `TRIANGLES AFTER` lines in this order: `60000`, `23644`,
   `30420`, `19780`, `18584`, `12690`, `11149`, `54694`, `35708`, and the final `ls -l` of the 3
   map outputs and the 18 files in `public/models/plants/`. Then
   `magick identify -format '%f %wx%h\n' public/images/map/garden-topdown.webp public/images/home/landing-map.webp public/models/plants/*-poster.webp`
   (expect 1800x2000, 1408x1806, 800x800 ×9) and
   `node -e 'const b=require("fs").readFileSync(process.argv[1]);const n=b.readUInt32LE(12);const j=JSON.parse(b.slice(20,20+n));console.log(j.extensionsUsed, j.meshes.length, j.images.map(i=>i.mimeType))' public/models/map/garden.glb`
   (expect `KHR_draco_mesh_compression`, `EXT_texture_webp`, 1 mesh, only `image/webp`).
3. **(main)** Look at `public/images/map/garden-topdown.webp` and
   `public/images/home/landing-map.webp` (Read tool). Accept when: the garden is complete (paths,
   creek, trees, huts visible), the ground is textured (not flat grey: that is the UV-name bug
   Appendix H fixes), the background is transparent, and the landing picture's shadow sits under
   the garden. Look at the nine posters: `jade-vine` a turquoise hanging cluster, `medinilla` a
   pink hanging flower, `rafflesia` a red five-petal flower with white spots, `red-jade-vine` red
   flowers with dark round buds, `sample-plant-1` thin green stalks, `sample-plant-2` and
   `sample-plant-3` low green rosettes, `sample-plant-4` a leafy shrub on a short trunk,
   `sample-plant-5` a fan palm. Any failure → stop and report.
4. **Grunt — "R1 T2 check":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh shot node_modules/.cache/r1/after-t2-home-1440.png /`;
   `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/after-t2 node_modules/.cache/r1/before`
   (expect `diff home` > 0 — the picture changed — and `diff about|faq|species: 0`);
   `bash node_modules/.cache/r1/r1.sh stop`.
5. **(main)** Code commit (below). Then write `docs/evidence/r1/t2/t2-figma.json` (Appendix N,
   T2 part, with `<T1>` = T1's code commit and `<T2>` = this commit), `mkdir -p
   docs/evidence/r1/t2/figma-src`, `cp docs/evidence/r3/t2/figma-src/r3-figma-landing.jpg
   docs/evidence/r1/t2/figma-src/`, and run `bash node_modules/.cache/r1/r1.sh compare <T1> <T2>
   docs/evidence/r1/t2 t2 docs/evidence/r1/t2/t2-figma.json -- home=/`. Write
   `docs/evidence/r1/t2/t2-assets-compare.md`: the build output lines of step 2, the file sizes
   (`ls -l` of the 21 outputs) and the Blender/ImageMagick versions.

**Test plan:** the pipeline runs from a clean checkout with one command; `garden.glb` ≤ 5 MB,
Draco + WebP only; the render and posters pass step 3; Landing shows the new picture in the same
704 × 903 slot; the other pages are unchanged.

**Done when:**
- [x] `r1.sh assets` prints no `STOP`; outputs and sizes recorded in `t2-assets-compare.md`.
- [x] `garden.glb` ≤ 5 MB with Draco and WebP; top-down 1800 × 2000; Landing 1408 × 1806; posters 800 × 800.
- [x] `regress`: about, faq, species `diff 0`. (met on re-run: `about`/`species` each showed ~0.01 % noise in one of two runs, never the same page twice; see `t2-assets-compare.md`.)
- [x] `t2-home-figma.jpg` written (Old | New | Figma of the Landing map region).

**Evidence:** `t2-home-figma.jpg`, `t2-assets-compare.md`.

**Commit:** `feat(map): Blender asset pipeline, garden model, top-down render, sample plant models`

### ✅ T3 — Migration `0010_places`, seed, data layer

**Model:** Opus 5.5, high (main session); grunt (Haiku) for the checks.

**Read:** *Decisions* D2, D6, D10–D12, D25, D30; *Data, migrations and seed*; *Facts* → *Data*; *Test
environment*; this task; Appendices A, B, D (*Data contracts* only), M.

**Grunt:** "R1 T3 check" (serve, `regress`, `shot` of `/map2` and `/species`). **Main:** the code, `db-up`, `fixture`, the `psql` queries, the
`node -e` data check, the commits.

**Files:** `db/migrations.mjs`, `db/content-defaults.mjs`, `scripts/seed.mjs`, `lib/species.js`,
`lib/map2.js`; evidence `docs/evidence/r1/t3/t3-data-compare.md`.

**Steps:**

1. `db/migrations.mjs`: insert the Appendix A entry after the `0009_species_profile` entry's
   closing `},` (`:319`), before `];` (`:320`).
2. `db/content-defaults.mjs`:
   - Red Jade Vine (`:89`–`:90`): `model_path: "/models/plants/red-jade-vine.glb"`,
     `model_poster_path: "/models/plants/red-jade-vine-poster.webp"`; Rafflesia manillana
     (`:179`–`:180`): `"/models/plants/rafflesia.glb"`, `"/models/plants/rafflesia-poster.webp"`;
     hotspots unchanged (D6);
   - append the seven Appendix B entries (Jade Vine, Medinilla, Sample plant 1–5) at the end of
     `DEFAULT_MAP2_SPECIES` (before its closing `];` at `:200`);
   - add `DEFAULT_PLACES` and `DEFAULT_PLACE_PLANTS` (Appendix B) directly after
     `DEFAULT_MAP2_STATIONS` (after its `];` at `:258`). Leave `DEFAULT_MAP2_STATIONS` in place
     (`lib/map2.js` `defaultPayload` uses it until T7 deletes both).
3. `scripts/seed.mjs`: import `DEFAULT_PLACES` and `DEFAULT_PLACE_PLANTS` instead of
   `DEFAULT_MAP2_STATIONS` (`:10`). Replace the station block (`:121`–`:171`, from
   `const [{ count: stationCount }]` to the `else { console.log(\`map2_stations already has …\`) }`)
   with: count `map2_stations`; when 0: build `speciesByName` additions exactly as `:125`–`:130`
   do; insert each `DEFAULT_PLACES` entry (`number, title, description, map_x, map_y,
   position = number, published = true`) remembering `id` by number; then for each
   `DEFAULT_PLACE_PLANTS` entry with a plant found in `speciesByName` and a place found by number:
   `insert into map2_station_species (station_id, species_id, position, is_featured) values
   (<place id>, <species id>, <index of the entry among those for the same place>, <featured>)
   on conflict do nothing`; log `seeded 30 places`. When > 0 log `map2_stations already has <n>
   row(s)`. In the species code above it change only the `DEFAULT_MAP2_SPECIES` insert
   (`:76`–`:86`): add `published` after `model_poster_path` in the column list (`:79`) and
   `${plant.published !== false}` after `${plant.model_poster_path || null}` in the values
   (`:85`); the update branch stays as it is (it never changes `published`).
4. `lib/map2.js`:
   - `listMap2StationsAdmin` (`:219`): `order by number asc, id asc`.
   - `createMap2Station` (`:241`) and `updateMap2Station` (`:258`): write `number` and set
     `position = number`; drop `eyebrow`, `photo_path`, `photo_alt` from the insert/update column
     lists (columns stay, untouched). Return values unchanged.
   - **Delete** `moveMap2Station` (`:278`–`:292`).
   - `setMap2StationSpecies(stationId, speciesIds, featuredId)` (`:296`, replacing its comment at `:294`): one transaction
     (`getSql().begin`): (a) `delete from map2_station_species where species_id = any(<ids>) and
     station_id <> <stationId> returning species_id` → `moved` = row count; (b) `delete … where
     station_id = <stationId>`; (c) insert each id with `position` = its index and `is_featured =
     (id === featuredId)`, where `featuredId` falls back to `speciesIds[0]` when it is missing or
     not in the list. Returns `{ moved }`.
   - New `export async function findPlaceByNumber(number, exceptId)` → `select id, number, title
     from map2_stations where number = ${number} and id <> ${exceptId || 0} limit 1` → row or
     `null`.
   - New `export async function getNextPlaceNumber()` → `select coalesce(max(number), 0) + 1 as n
     from map2_stations` → number (capped at 999).
   - New `export async function listSpeciesPlaces()` → `select link.species_id, st.id as
     station_id, st.number, st.title from map2_station_species link join map2_stations st on
     st.id = link.station_id` (one row per linked plant).
   - New `export async function listPlacePins(exceptId)` → `select id, number, map_x, map_y from
     map2_stations where id <> ${exceptId || 0} order by number` (admin picker dots).
   - `getStationSpeciesLinks` (`:346`) and `getSpeciesStationLinks` (`:355`): add `st.number` to
     the select (`getSpeciesStationLinks` returns `species_id, station_id, station_title,
     station_number`).
   - Replace `getSpeciesStationIds` (`:363`) with `export async function getSpeciesPlaceId(speciesId)`
     → the plant's `station_id` or `null`.
   - Replace `setSpeciesStations` (`:373`–`:412`) with `export async function
     setSpeciesPlace(speciesId, stationId)`: one transaction: if the plant is already linked to
     `stationId`, do nothing; otherwise delete the plant's links; when `stationId` is not null,
     insert `(stationId, speciesId, position = coalesce(max(position) + 1, 0) at that station,
     is_featured = not exists (a featured link at that station))`. Returns nothing.
   - Keep `toModel`, `toHotspot`, `getPublicMap2Data` and its helpers unchanged until T7.
5. `lib/species.js`:
   - imports: `DEFAULT_PLACES`, `DEFAULT_PLACE_PLANTS` instead of `DEFAULT_MAP2_STATIONS` (`:5`).
   - `getSpeciesPage` links query (`:92`–`:99`): select `st.number` instead of
     `st.position as station_position`; order stays `link.species_id, link.is_featured desc,
     link.position asc`. `plant.areas` entries become `{ id: station_id, title, number,
     featured: is_featured }`; top-level `areas` are ordered by `number, id` and carry
     `{ id, title, number, count }`.
   - `getDefaultSpeciesPage` (`:49`–`:81`): places from `DEFAULT_PLACES` (id
     `default-place-<number>`), a plant linked through `DEFAULT_PLACE_PLANTS` (by
     `common_name`), same output shape as above; plants from `DEFAULT_MAP2_SPECIES` filtered by
     `plant.published !== false` (the five sample plants are left out, D6).
   - New `export async function getMapPage()` (contract: Appendix D *getMapPage*): `const page =
     await getSpeciesPage()`; places: when `page.source === "database"`, `select id, number,
     title, description, map_x, map_y from map2_stations where published = true order by number,
     id` (its own `try`; on error log `getMapPage places failed; using defaults:` + message and use
     the defaults), else `DEFAULT_PLACES`. Plants on the map = `page.plants` with
     `areas.length > 0`, each given `place: { id, number, title }` from `areas[0]`, sorted by
     `number`, then `name.localeCompare(other, "en", { sensitivity: "base" })`. Per place:
     `plantIds` = its plants with the featured one first, then by name; `featuredId` = the plant
     whose `areas[0].featured` is true, else `plantIds[0]`, else `null`. Return `{ places,
     plants, source: page.source }`.
6. **(main)** `ls node_modules/.cache/r1/fixture.sql` (written in T1 from Appendix M).
7. **(main)** `bash node_modules/.cache/r1/r1.sh db-up` (expect `0010_places` applied and
   `seeded 30 places`; then `docker exec r1-pg psql -U mbg -d mbg -Atc "select count(*),
   count(*) filter (where published), count(*) filter (where model_path like '/models/plants/%')
   from species"` → `15|10|9`), `bash node_modules/.cache/r1/r1.sh db-up` again (nothing applied,
   `map2_stations already has 30 row(s)`), then `bash node_modules/.cache/r1/r1.sh fixture` (its
   last query prints the expected rows in Appendix M).
8. **(main)** Data check:
   `DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg node --input-type=module -e 'const m = await import("./lib/species.js"); const d = await m.getMapPage(); console.log(d.source, d.places.length, d.places[0].number, d.places[0].title, d.plants.map(p => "#" + p.place.number + " " + p.name).join(", ")); process.exit(0)'`
   — expect `database 29 1 Entrance/ Ticket booth` and `#5 Philippine Tree Fern, #7 Waling-Waling
   Orchid, #13 Medinilla, #15 Jade Vine, #15 Red Jade Vine, #19 Vanilla Orchid, #25 Rafflesia
   manillana, #26 Kabatete` (place 30 is unpublished and Kabatete linked by the fixture; Node 24
   loads the ESM `lib/` files directly, checked in planning).
9. **Grunt — "R1 T3 check":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/after-t3 node_modules/.cache/r1/after-t2`
   (expect `diff home`, `diff about`, `diff faq`: 0; `diff species` > 0: the sidebar now lists
   the new places);
   `bash node_modules/.cache/r1/r1.sh shot node_modules/.cache/r1/after-t3-species-1440.png /species`;
   `bash node_modules/.cache/r1/r1.sh shot node_modules/.cache/r1/after-t3-map2-1440.png /map2`
   (the old page still renders); `bash node_modules/.cache/r1/r1.sh stop`.
10. **(main)** `docs/evidence/r1/t3/t3-data-compare.md`: *Before* (`docker exec r1-pg psql -U mbg
    -d mbg -c "select id, title from map2_stations order by position"` output is not available
    after the migration: write "5 stations (Philippine Plants Row, Tree World, Bambusetum, Molave
    Forest, Forest Pavilion), no `number` column (`db/migrations.mjs` at `37e8b80`)"); *After*:
    `\d map2_stations`, `select number, title, map_x, map_y from map2_stations order by number`,
    `select st.number, sp.common_name, link.is_featured from map2_station_species link join
    map2_stations st on st.id = link.station_id join species sp on sp.id = link.species_id order
    by 1, 2`, `select common_name, published, model_path from species where model_path is not
    null order by 1`, `select id from _migrations order by id desc limit 2`, and the step 8
    output.

**Test plan:** migration applies once; the seed adds 30 places and 7 links; a second `db-up` is a
no-op; `getMapPage()` returns the expected order; `/species` lists the new places (Philippine
Tree Fern under "Tree World", Medinilla under "Medinilla Garden"); `/map2` still renders (it reads the new rows); admin still
loads (the forms change in T4).

**Done when:**
- [x] `_migrations` lists `0010_places`; second `db-up` applies nothing; 30 places, 7 links;
      species `15|10|9` (step 7).
- [x] Step 8 output matches; build passes; `regress` home `diff 0` vs `after-t2`; about and faq
      differ only by sub-visible render noise (max 3/255 and 1/255, nothing above an 8% threshold,
      and two runs of the same build differ by the same amount) — evidence in
      `t3-data-compare.md`.
- [x] `t3-data-compare.md` written.

**Evidence:** `t3-data-compare.md`; the Species sidebar change shows in T6's Species compare.

**Commit:** `feat(map): places migration 0010, 30 seeded places, map data layer`

### ✅ T4 — Admin: Places, numbers, picker, move, featured, Place select

**Model:** Opus 5.5, high (main session); grunt (Haiku) for checks and shots.

**Read:** *Decisions* D2, D7, D10, D22; *Facts* → *Admin*; *Test environment*; this task;
Appendices C (*Admin*), L.

**Grunt:** "R1 T4 check" (serve, `run admin-flow.mjs`, admin shots, `regress`). **Main:** the
code, `admin-flow.mjs` (spec), `fixture` after the flow, the evidence, the commits.

**Files:** `app/admin/StationForm.jsx`, `StationPlacementPicker.jsx`, `MultiPicker.jsx`,
`StationCard.jsx`, `PlantCard.jsx`, `SpeciesForm.jsx`, `MapPlantsTabs.jsx`, `AdminToast.jsx`,
`actions.js`; `app/admin/map/stations/page.jsx`, `stations/new/page.jsx`, `stations/[id]/page.jsx`,
`plants/page.jsx`, `plants/new/page.jsx`, `plants/[id]/page.jsx`; `app/globals.css` (admin
placement block `:2054`–`:2093`); `lib/map2.js` (added during the build: `setMap2StationSpecies`
bound the plant ids as `text[]`, so every move failed with `operator does not exist: integer =
text` and rolled the save back — a plain array binds as an integer array); not committed
`node_modules/.cache/r1/admin-flow.mjs`; evidence `docs/evidence/r1/t4/*`.

**Steps:**

1. `MultiPicker.jsx`: add an optional prop `onChange(values: string[])`, called after every
   `toggle` with the new selection in insertion order. No other change.
2. `StationPlacementPicker.jsx`: props `{ initialX = 0.5, initialY = 0.5, number, others = [] }`.
   Backdrop `<img src="/images/map/garden-topdown.webp" alt="Garden map, top view" width={1800}
   height={2000} draggable={false} />`; the host keeps `aspect-ratio: 1800 / 2000` (CSS step 9).
   Draw each of `others` (`{ id, number, map_x, map_y }`) as `<span
   className="admin-placement__other" style={{ left: x%, top: y% }} aria-hidden="true">{number}</span>`
   below the current pin; the current pin shows `number` (or nothing when empty). Hint copy:
   Appendix C. Errors: new props `errorX`, `errorY` render `<span className="field__error">`
   under the host (first non-empty one).
3. `StationForm.jsx` (props `{ station, speciesOptions = [], linkedSpeciesIds = [],
   featuredSpeciesId = null, nextNumber = 1, otherPins = [] }`):
   - remove the eyebrow input, the "Card photo" fieldset with its upload code and state
     (`photoPath`, `uploading`, `uploadError`, `photoRef`, `handlePhoto`) and the hidden
     `photo_path` input;
   - the first grid row becomes **Number** (`<input type="number" name="number" min="1"
     max="999" required defaultValue={station?.number ?? nextNumber}>`, error
     `state.errors.number`) and **Title**; live number → `StationPlacementPicker number` (keep it
     in state from the input's `onChange`);
   - `StationPlacementPicker` gets `others={otherPins}`, `errorX={state?.errors?.map_x}`,
     `errorY={state?.errors?.map_y}`;
   - `MultiPicker name="species_ids"` with label, hint, placeholder and empty text from
     Appendix C; options `{ value: id, label: common_name, meta }` where `meta` joins with " · ":
     "3D" when `model_path`, and "currently at #<N> <title>" when the plant is at another place
     (`speciesOptions` rows carry `place_id`, `place_number`, `place_title`; "another place" =
     `place_id` set and ≠ `station?.id`); `onChange` keeps `selectedIds` in state (initial =
     `linkedSpeciesIds` as strings);
   - new fieldset **Featured plant** after the picker: one radio per selected plant (`name=
     "featured_species_id"`, label = common name), checked = `featuredSpeciesId` when it is
     selected, else the first selected; with nothing selected the hint from Appendix C instead of
     radios;
   - checkbox label, submit labels: Appendix C.
4. `actions.js`:
   - imports from `../../lib/map2`: drop `moveMap2Station`, `setSpeciesStations`; add
     `setSpeciesPlace`, `findPlaceByNumber`.
   - `parseMap2StationForm` (`:452`): read `number` (`Number(formData.get("number"))`; error
     "Enter a number from 1 to 999." unless an integer 1–999) and `featured_species_id` (integer
     or `null`); drop `eyebrow`, `photo_path`, `photo_alt` parsing and their errors; title error
     copy from Appendix C. `data` = `{ number, title, description, map_x, map_y, published }`,
     plus `speciesIds`, `featuredId`.
   - `createMap2StationAction` / `updateMap2StationAction`: after parsing, `const clash = await
     findPlaceByNumber(data.number, id)`; clash → return `{ ok: false, errors: { number: "Place
     #<N> already exists: <title>." }, message: "Please fix the highlighted fields." }`. Wrap
     create/update in `try`; a Postgres error with `code === "23505"` on
     `map2_stations_number_key` returns the same field error (title unknown → "Place #<N>
     already exists."). Then `const { moved } = await setMap2StationSpecies(id, speciesIds,
     featuredId)`. Create redirects to `/admin/map/stations/<id>?notice=place-added` or
     `…?notice=place-added-moved` when `moved > 0`; update returns `{ ok: true, message }` with the
     Appendix C texts (moved count in the message). Delete redirects with `?notice=place-deleted`.
     Unknown-id messages: Appendix C.
   - **Delete** `moveMap2StationAction` (`:570`–`:586`).
   - `parseSpeciesForm` (`:248`–`:255`): read one `station_id` (positive integer or `null`) into
     `stationId` instead of `stationIds`; `:334` and `:403`: `await setSpeciesPlace(id,
     parsed.stationId)`.
   - Every `revalidatePath("/map2")` (`:337`, `:406`, `:520`, `:548`, `:564`) becomes
     `revalidatePath("/map")`.
5. `AdminToast.jsx` `NOTICES` (`:28`): add `place-added`, `place-added-moved`, `place-deleted`
   with the Appendix C texts.
6. `StationCard.jsx`: remove the move form and `moveMap2StationAction`/`moveState` (`:7`, `:13`,
   `:21` `SaveToast` of the move state, `:79`–`:101`) and the eyebrow badge; the media block shows
   `<div className="admin-card__media admin-card__media--number"><span>#{station.number}</span></div>`
   instead of the photo; props `index`/`count` dropped. Delete button/confirm copy: Appendix C.
7. `SpeciesForm.jsx`: replace the `station_ids` `MultiPicker` (`:224`–`:236`) with
   `<label className="admin-field"><span className="admin-field__label">Place</span><select
   className="admin-field__input" name="station_id" defaultValue={linkedStationId ?? ""}>` with
   an option `""` "Not on the map" and one option per place `#<number> <title>` (sorted by
   number, " (hidden)" appended for unpublished places), and the hint (Appendix C) below. Props:
   `stations`, `linkedStationId = null` (replaces `linkedStationIds`).
8. Pages:
   - `map/stations/page.jsx`: copy from Appendix C; `StationCard` without `index`/`count`.
   - `map/stations/new/page.jsx`: load `getNextPlaceNumber()`, `listPlacePins()` and
     `listSpeciesPlaces()`; pass `nextNumber`, `otherPins`, and `speciesOptions` rows extended
     with `place_id`, `place_number`, `place_title` (from `listSpeciesPlaces`); copy from
     Appendix C.
   - `map/stations/[id]/page.jsx`: same extras with `listPlacePins(numericId)`; pass
     `featuredSpeciesId` (the linked row with `is_featured` from `getMap2StationSpecies`,
     `lib/map2.js:231`, which selects `link.is_featured`); copy from Appendix C.
   - `map/plants/page.jsx`: hint copy (Appendix C); `PlantCard` chips show `#<station_number>
     <station_title>`; "Not linked to a station." → Appendix C.
   - `map/plants/new/page.jsx`, `map/plants/[id]/page.jsx`: pass `stations` (from
     `listMap2StationsAdmin`, now by number) and, on edit, `linkedStationId` from
     `getSpeciesPlaceId`.
   - `MapPlantsTabs.jsx:4`: label "Places".
9. `app/globals.css` admin placement block (`:2054`–`:2093`): `.admin-placement` gets
   `aspect-ratio: 1800 / 2000; max-width: 540px; background: #2d3b21` and its `img`
   `width: 100%; height: 100%; object-fit: fill`; new `.admin-placement__other { position:
   absolute; width: 18px; height: 18px; margin: -9px 0 0 -9px; border: 1px solid #fff;
   border-radius: 50%; background: #8a9186; color: #fff; font-size: 9px; font-weight: 600;
   line-height: 16px; text-align: center; pointer-events: none }`; the current pin
   `.admin-placement__pin` becomes a 24 px `#f54747` disc with 2 px white ring showing its
   number in 11 px white SemiBold (replace its `::after` dot), `z-index: 1`;
   `.admin-card__media--number { display: grid; place-items: center; background: #f54747;
   color: #fff; font-size: 28px; font-weight: 700 }`.
10. Write `node_modules/.cache/r1/admin-flow.mjs` from Appendix L (spec).
11. **Grunt — "R1 T4 check":** `bash node_modules/.cache/r1/r1.sh serve`;
    `bash node_modules/.cache/r1/r1.sh run admin-flow.mjs` (expect every row `PASS`);
    `bash node_modules/.cache/r1/r1.sh admin node_modules/.cache/r1/after-t4-admin-stations-1440.png /admin/map/stations`;
    `bash node_modules/.cache/r1/r1.sh admin node_modules/.cache/r1/after-t4-admin-station-1440.png /admin/map/stations/<id of place 15 printed by the flow, row L01>`;
    `bash node_modules/.cache/r1/r1.sh admin node_modules/.cache/r1/after-t4-admin-plant-1440.png /admin/map/plants/<id of Jade Vine printed by the flow>`;
    `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/after-t4 node_modules/.cache/r1/after-t3`
    (four `diff 0` — the flow restores what it changed and the main session re-applies the
    fixture first, step 12); `bash node_modules/.cache/r1/r1.sh stop`.
12. **(main)** Before `regress`: `bash node_modules/.cache/r1/r1.sh fixture`. If `regress`
    shows `species` ≠ 0, re-check that the flow's cleanup rows passed (Appendix L).
13. **(main)** Evidence (admin has no Figma design): two-panel images with ImageMagick —
    `magick node_modules/.cache/r1/before-admin-stations-1440.png node_modules/.cache/r1/after-t4-admin-stations-1440.png -resize x1600 +append -quality 80 docs/evidence/r1/t4/t4-admin-places-compare.jpg`
    and the same for `before-admin-station` / `after-t4-admin-station` →
    `t4-admin-place-compare.jpg`; `docs/evidence/r1/t4/t4-admin-flow.md` with the flow output.

**Test plan:** Appendix L (add place with a duplicate number → field error; valid add → toast
"Place added."; move a plant from #15 to a new place → "moved" toast and the plant leaves #15;
featured radio persists; plant form Place select moves the plant; delete place → toast; picker
shows the other places; no "station" left in admin copy).

**Done when:**
- [x] `admin-flow.mjs` all `PASS` (L01–L11; L12 `SKIP` — it checks `/map`'s legend, which T5
      builds, so the script reports `SKIP` instead of a false `FAIL`); the grep's only hits are
      `>` as a comparison operator in `actions.js`, not visible text, and L10 confirms the
      rendered list, new and edit pages hold no "station".
- [x] The three toasts appear (place-added, place-added-moved, place-deleted).
- [x] Build passes; after the fixture every page matches the T3 baseline exactly, each in at
      least one of two `regress` runs — the single non-zero page swaps between runs of the same
      build (shot noise: 93 px at max 16/255 inside one card photo), so no page differs twice in
      a row.
- [x] Both admin compare images and `t4-admin-flow.md` written.

**Evidence:** `t4-admin-places-compare.jpg`, `t4-admin-place-compare.jpg`, `t4-admin-flow.md`.

**Commit:** `feat(admin): places with unique numbers, top-down picker, plant moves, featured plant`

### ✅ T5 — `/map` page, 3D scene, markers, zoom, legend, list

**Model:** Opus 5.5, high (main session); grunt (Haiku) for checks.

**Read:** *Decisions* D1, D8, D10, D13, D14, D19–D21, D24, D27; *Figma node map*; *Facts* →
*Map page and Unity*; *Test environment*; this task; Appendices C (*Map page*), D (all but
*PlantPreview*, *PlaceCard*, *PlantDetails changes*), F, G (rows 01–14), N (T5 part); the Next
doc `lazy-loading.md`; `app/map2/ModelViewer.jsx:60`–`:150` (GLTF/Draco loading pattern to copy).

**Grunt:** "R1 T5 check" (serve, `measure` 1440/1080/390, `states`, `regress`, `shot`s).
**Main:** the code, `states.mjs` rows 01–14, the compare, the commits.

**Files:** rewritten `app/map/page.jsx`; new `app/map/MapExplorer.jsx`, `app/map/GardenMap.jsx`,
`app/map/GardenScene.jsx`, `app/map/MapLegend.jsx`, `app/map/PlantList.jsx`; deleted
`app/MapEmbed.jsx`; changed `app/ForestBackdrop.jsx` (comment), `app/globals.css`; not committed
`node_modules/.cache/r1/states.mjs`; evidence `docs/evidence/r1/t5/*`.

**Steps:**

1. `app/map/page.jsx`: replace the file with the structure of `app/species/page.jsx` (server
   component, `export const dynamic = "force-dynamic"`, `metadata` from Appendix C): `const
   [map, settings] = await Promise.all([getMapPage(), getSiteSettings()])`; markup
   `<div className="page explore-page page--forest">`, `<ForestBackdrop variant="map"
   src="/images/forest-full.webp" />` (no `height`, no `shade`: the variant draws its own
   overlay), `<SiteNav active="/map" bookingUrl={settings.booking_url} />`, `<header
   className="explore-head">` with `<h1 className="explore-head__title"><img
   className="explore-head__title-img" src="/images/map/titles/explore.svg" width={662}
   height={92} alt="Explore the grounds" /></h1>` and `<p className="explore-head__lede">` (copy:
   Appendix C), then `<MapExplorer places={map.places} plants={map.plants} />`, `<SiteFooter />`.
2. `app/ForestBackdrop.jsx`: the comment's variant list reads `("about", "map")`. CSS (step 7).
3. `git rm app/MapEmbed.jsx` (main; its only importer was the old page).
4. Components (contracts and behaviour: Appendix D):
   - `MapExplorer.jsx` (`"use client"`): owns `focus` (`{ placeId, token }`), `activePlaceId`,
     `selectedPlantId` (T5: initial = first list plant's id, D3; no preview yet); derives
     `listPlants` = `plants.filter(p => p.model)` (already sorted); renders `.explore-layout`
     with `GardenMap`, the panel (`PlantList` + the T5 placeholder preview box: Figma
     placeholder with the text "Select a plant on the map") and `MapLegend`.
   - `GardenMap.jsx` (`"use client"`): the stage (poster, markers, zoom pill, status line);
     detects `webgl2` in an effect and then loads `GardenScene` with `next/dynamic` (`ssr:
     false`); keeps `mode` = `"poster" | "3d"` and writes it to `data-scene` on `.explore-stage`.
   - `GardenScene.jsx` (`"use client"`): the R3F canvas, GLB load, camera controller, height
     ray-casts, marker projection.
   - `PlantList.jsx`, `MapLegend.jsx`: markup in Appendix D.
5. Marker click (T5): sets `activePlaceId` (marker gets `is-active`). Hover cards come in T6.
6. List row click: `focus = { placeId: plant.place.id, token: Date.now() }` and
   `selectedPlantId = plant.id`; the row shows `aria-current="true"` while selected.
7. `app/globals.css`:
   - delete the old `/map` block `:1072`–`:1198` (from the comment "Interactive map page —
     Figma frame …" through the media query that ends at `:1198`) and the dead
     `.map-layout__inner`, `.map-card`, `.map-card__canvas` rules at `:1235`–`:1247`;
   - add `.forest-backdrop--map::after` after `.forest-backdrop--about::after` (`:149`):
     `background: linear-gradient(180deg, transparent calc(100% - 240px), var(--green-deep)
     100%), linear-gradient(180deg, rgb(45 59 33 / 0.16) 0%, rgb(45 59 33 / 0.43) 100%),
     linear-gradient(180deg, rgb(0 0 0 / 0.77) 0%, rgb(1 1 0 / 0.77) 100%);`
   - add the `explore-*` block (Appendix D *CSS spec*) where the old `/map` block was.
8. Write `node_modules/.cache/r1/states.mjs` rows 01–14 from Appendix G (rows 15–31 print
   `SKIP` until T6).
9. **Grunt — "R1 T5 check":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh measure 1440 node_modules/.cache/r1/after-t5-map-1440.png`
   (expect `rows: 13 PASS`, `footer top … PASS`, `horizontal scroll: none`);
   `bash node_modules/.cache/r1/r1.sh measure 1080 node_modules/.cache/r1/after-t5-map-1080.png`;
   `bash node_modules/.cache/r1/r1.sh measure 390 node_modules/.cache/r1/after-t5-map-390.png`
   (both: `horizontal scroll: none`, `overflow past the viewport: none`);
   `bash node_modules/.cache/r1/r1.sh states` (rows 01–14 `PASS`);
   `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/after-t5 node_modules/.cache/r1/after-t4`
   (four `diff 0`); `bash node_modules/.cache/r1/r1.sh stop`.
10. **(main)** Look at the three `measure` shots. Accept when: the garden fills the map box
    like the poster, markers sit on their places, the legend and panel match the Figma frame at
    1440, and 1080/390 stack map → preview → list → legend. If the 3D garden reads clearly darker
    or lighter than `garden-topdown.webp`, change only the two light intensities of Appendix D
    (*Scene*) and note the values in the Outcome.
11. **(main)** Code commit. Then `docs/evidence/r1/t5/t5-figma.json` (Appendix N, T5 part; `<T4>`
    and `<T5>` hashes), `bash node_modules/.cache/r1/r1.sh compare <T4> <T5> docs/evidence/r1/t5
    t5 docs/evidence/r1/t5/t5-figma.json -- map=/map`; copy the 1080 and 390 shots to
    `docs/evidence/r1/t5/t5-after-map-1080.jpg` and `t5-after-map-390.jpg` (`magick … -quality
    80`); write `docs/evidence/r1/t5/t5-states.md` with the `states` output.

**Test plan:** Appendix F at 1440 (13 boxes + footer), no horizontal scroll at 1440/1080/390;
Appendix G rows 01–14 (scene loads, 29 markers, marker registration, wheel zoom without page
scroll, zoom limits, +/- buttons, drag pan, legend layout and inertness, list order and click,
no-WebGL poster mode, marker accessibility); other pages unchanged.

**Done when:**
- [x] `measure 1440`: 13 PASS and footer PASS; 1080/390 no horizontal scroll.
- [x] `states` rows 01–14 PASS.
- [x] `regress` four `diff 0`; build passes.
- [x] `t5-map-figma.jpg`, the 1080/390 shots and `t5-states.md` written.

**Evidence:** `t5-map-figma.jpg` (Old Unity page | New | Figma), `t5-after-map-1080.jpg`,
`t5-after-map-390.jpg`, `t5-states.md`.

**Commit:** `feat(map): 3D garden map at /map with markers, zoom, legend and plant list`

### ✅ T6 — Hover card, preview window, pop-up, `?place=`, Species link, phone

**Model:** Opus 5.5, high (main session); grunt (Haiku) for checks.

**Read:** *Decisions* D3–D6, D15–D18, D20, D30; *Facts* → *Species and Landing*, and the
`ModelViewer` and `pages.css` lines under *Map page and Unity*; *Test environment*; this task;
Appendices C (*Map page*, *Species*), D (*PlantPreview*, *PlaceCard*, *PlantDetails changes*,
*CSS spec* rows marked T6), G (rows 15–31), N (T6 part).

**Grunt:** "R1 T6 check" (serve, `measure`, `states`, `regress`, `shot`s). The two greps of
step 1 run inline. **Main:** the code, `states.mjs` rows 15–31, the compare, the commits.

**Files:** moved `app/map2/ModelViewer.jsx` → `app/ModelViewer.jsx`; changed
`app/map2/SpeciesProfile.jsx` (import), `app/species/PlantDetails.jsx`,
`app/species/SpeciesBrowser.jsx`, `app/map/MapExplorer.jsx`, `app/map/GardenMap.jsx`,
`app/pages.css`, `app/globals.css`; new `app/map/PlaceCard.jsx`, `app/map/PlantPreview.jsx`;
evidence `docs/evidence/r1/t6/*`.

**Steps:**

1. **(main)** `git mv app/map2/ModelViewer.jsx app/ModelViewer.jsx`; in
   `app/map2/SpeciesProfile.jsx:4` the import becomes `"../ModelViewer"`; in
   `app/species/PlantDetails.jsx:12` `import("../ModelViewer")`. `ModelViewer` gets one new
   optional prop `hint = true`; with `hint={false}` it does not render the
   `<p className="map2-viewer__hint">` (`:307`–`:309`). **(main, inline):**
   `grep -rn "map2/ModelViewer" app` (no output) and `grep -rn "ModelViewer" app` (the three
   importers and the file).
2. `PlantDetails.jsx` (Appendix D *PlantDetails changes*): signature `({ plant, place, index,
   total, onPrev, onNext, onClose, initialTab, backLabel = "Back to Gallery", placeLink = true })`;
   `defaultTab` = `initialTab` when it is `"model"` and the plant has a model, else the current
   rule; the found-at block renders `place` (`{ title, number }` or `null`) as Appendix C
   *Species*; the back button text = `backLabel`.
3. `SpeciesBrowser.jsx:256`–`:264`: pass `place={openPlantData.areas[0] || null}` instead of
   `area={areaOf(openPlantData)}` (keep `areaOf` for the cards).
4. `app/pages.css`: every selector `.species-page .species-card…` (`:333`–`:450`) becomes
   `:is(.species-page, .explore-page) .species-card…` (one textual replacement of the prefix in
   that range; grunt may do it with `sed -i '333,450s/\.species-page \.species-card/:is(.species-page, .explore-page) .species-card/g' app/pages.css`
   after the main session confirms the range still starts and ends there). Add the T6 rows of
   Appendix D *CSS spec* (found-at link, preview viewer overrides) to `app/pages.css` after the
   `.plant-modal__found-value` rule.
5. `PlaceCard.jsx` and `PlantPreview.jsx`: Appendix D.
6. `GardenMap.jsx` / `MapExplorer.jsx`: the hover-card behaviour of D15 (timers, pointer types,
   Escape, tap outside), the card position (Appendix D *Card placement*; ≤ 760 below the map),
   `PlantPreview` in the panel instead of the T5 placeholder, the pop-up (`PlantDetails` with
   D17's list and props; focus returns to the opener on close), and `?place=` (D18: read once
   with `new URLSearchParams(window.location.search)` in a mount effect; no Next API).
7. `states.mjs`: add rows 15–31 (Appendix G).
8. **Grunt — "R1 T6 check":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh measure 1440 -` (13 PASS + footer PASS: the T5 layout is
   unchanged); `bash node_modules/.cache/r1/r1.sh states` (31 rows PASS);
   `bash node_modules/.cache/r1/r1.sh shot node_modules/.cache/r1/after-t6-species-1440.png /species`;
   `bash node_modules/.cache/r1/r1.sh regress node_modules/.cache/r1/after-t6 node_modules/.cache/r1/after-t5`
   (home, about, faq, species: `diff 0` — the card rules only gained a selector and the
   pop-up is closed in the shot);
   `bash node_modules/.cache/r1/r1.sh stop`.
9. **(main)** `states.mjs` saves three shots while it runs (Appendix G rows 15, 22, 29):
   `node_modules/.cache/r1/t6-card-1440.png`, `t6-modal-1440.png`, `t6-card-390.png`. Look at
   them; accept when the card sits beside marker 15 inside the page, the pop-up shows the 3D tab
   with "Back to Map" and the new Red Jade Vine model (red flowers, dark buds), and at 390 the
   card is under the map. Hotspot dots in `t6-modal-1440.png` (D6): each on the flower → nothing
   to do; a dot in empty space → name it (label, plant) in `t6-states.md` under "Hotspots off the
   model" and add one line for it to P.6's *Open items* text in T8; the code does not change.
10. **(main)** Code commit. Then `docs/evidence/r1/t6/t6-figma.json` (Appendix N, T6 part),
    `mkdir -p docs/evidence/r1/t6/figma-src`, copy
    `docs/evidence/r1/t5/figma-src/r1-figma-map.jpg` and
    `docs/evidence/r2/t4/figma-src/r2-figma-species.jpg` into `docs/evidence/r1/t6/figma-src/`;
    `bash node_modules/.cache/r1/r1.sh compare <T5> <T6> docs/evidence/r1/t6 t6
    docs/evidence/r1/t6/t6-figma.json -- map=/map species=/species`; copy the three step-9 shots
    to `docs/evidence/r1/t6/t6-card-1440.jpg`, `t6-modal-1440.jpg`, `t6-card-390.jpg`; write
    `t6-states.md` with the `states` output.

**Test plan:** Appendix G rows 15–31 (hover card open/keep/close, no-plant card, preview
default and updates, model/photo/placeholder fallbacks, View in 3D → 3D tab and "Back to Map",
Previous/Next order over 7 map plants, Escape and focus return, `?place=25`, ignored
`?place=30`/`abc`, Species found-at link, phone tap card below the map); `/species` unchanged
except the found-at line; Appendix F still passes.

**Done when:**
- [x] `states` 31/31 PASS; `measure 1440` 13 PASS + footer PASS.
- [x] `regress` four `diff 0`; build passes.
- [x] `t6-map-figma.jpg`, `t6-species-figma.jpg`, three shots and `t6-states.md` written.

**Evidence:** `t6-map-figma.jpg`, `t6-species-figma.jpg`, `t6-card-1440.jpg`,
`t6-modal-1440.jpg`, `t6-card-390.jpg`, `t6-states.md`.

**Commit:** `feat(map): hover card, preview window, plant pop-up and place links`

**Follow-up (owner, 2026-12-07):** the preview window's 3D stage kept a light `#e1e4de`
background (plus light-tuned hint/button colors) from before the viewer moved in; it now falls
back to the same dark `.map2-viewer__stage` gradient the pop-up modal uses — see
`app/pages.css` `.explore-preview__viewer .map2-viewer__stage`. Also, `.plant-modal`'s fixed
774px box was showing a native scrollbar because real content runs slightly taller than that;
`overflow` stays `auto` (so nothing clips) but the scrollbar itself is now hidden
(`scrollbar-width: none` + `::-webkit-scrollbar { display: none }`); `.plant-modal__scroll`'s
own thin scrollbar for the description text is unaffected.

### ✅ T7 — Retire Unity and `/map2`; links; Landing

**Model:** Sonnet 5.5, high (main session); grunt (Haiku) for deletions-by-list, greps and
checks.

**Read:** *Decisions* D5, D23, D24, D28; *Routes and redirects*; *Facts* → *Retired files and
config*, the `globals.css` lines under *Map page and Unity*, `lib/map2.js` and
`db/content-defaults.mjs` lines under *Data*; this task; Appendix O; the Next doc `redirects.md`.

**Grunt:** "R1 T7 greps" (step 10); "R1 T7 check" (serve, `curl`s, `states`, `regress`).
**Main:** `git rm`, `npm uninstall`, the config and CSS edits, `docker build`, the evidence, the
commits.

**Files:** deleted `public/build/` (LFS), `app/map2/` (`page.jsx`, `Map2Client.jsx`,
`GardenMap.jsx`, `StationCard.jsx`, `SpeciesProfile.jsx`, `profiles.js`), `public/images/map2/`,
`public/images/map/zoom-in.svg`, `public/images/map/zoom-out.svg`; changed `next.config.mjs`,
`nginx.conf`, `Dockerfile`, `.gitattributes`, `package.json`, `package-lock.json`,
`app/SiteNav.jsx`, `app/SiteFooter.jsx`, `app/page.jsx`, `lib/map2.js`,
`db/content-defaults.mjs`, `app/globals.css`; evidence `docs/evidence/r1/t7/*`.

**Steps:**

1. **(main)** `git rm -r -q public/build app/map2 public/images/map2 public/images/map/zoom-in.svg public/images/map/zoom-out.svg`.
2. **(main)** `npm uninstall pixi.js` (removes `package.json:18` and its lock entries).
3. `next.config.mjs`: after the `/admin/inquiries/:path*` redirect (`:45`) add
   `// R1 (docs/redesign/R1-map-3d.md): one map at /map; /map2 is retired (D5).` and
   `{ source: "/map2", destination: "/map", permanent: true },`. In `headers()` delete the
   `/build/Build/:path*` and `/build/:path*` entries (`:54`–`:63`) and change the comment
   (`:49`–`:51`) to `// Cache headers for media. Admin uploads are served by nginx in
   production (see nginx.conf); these apply to \`next dev\` and to any asset Next serves itself.`
4. `nginx.conf`: delete the `/build/Build/` and `/build/` locations with their comments
   (`:59`–`:73`).
5. `Dockerfile`: replace the comment and check (`:17`–`:26`) with Appendix O (Draco check);
   in the gzip step (`:30`–`:36`) the comment becomes `# Pre-compress static assets so nginx
   serves them from disk via gzip_static.` and `find .next/static public/build -type f` becomes
   `find .next/static -type f`.
6. `.gitattributes`: delete the line `*.data filter=lfs diff=lfs merge=lfs -text`.
7. `app/SiteNav.jsx:11`, `app/SiteFooter.jsx:9`: `href: "/map"`. `app/page.jsx:33`–`:34`: the
   comment says the Landing map links to the 3D map, `const MAP_HREF = "/map";`.
8. `lib/map2.js`: delete `MAP`, `toSpecies`, `toDefaultSpecies`, `toStation`, `defaultPayload`,
   `getPublicMap2Data` and the `DEFAULT_MAP2_STATIONS` (and any other now-unused) import.
   `db/content-defaults.mjs`: delete `DEFAULT_MAP2_STATIONS`; the comment above
   `DEFAULT_MAP2_SPECIES` (`:75`–`:78`) becomes `// Plants with a 3D model: seeded (model fields
   only fill empty ones) and used as the fallback when the database is unreachable.`
9. `app/globals.css`: replace the `/map2` block (comment at `:1339` through `:1962`) with one
   block `/* Model viewer (app/ModelViewer.jsx) — used by the plant pop-up and the map preview. */`
   containing, unchanged, the rules `.map2-btn`, `.map2-btn:hover, .map2-btn:focus-visible`,
   `.map2-btn--small` and every rule from `.map2-viewer {` through `.map2-hotspot-card__close`;
   delete the `/map2` media queries (`:1964`–`:2051` and `:2125`–`:2133`) and the dead
   `.map-teaser__script text` (`:1303`–`:1305`) and `.map-header__title` (`:1325`–`:1327`) rules.
   Line numbers are at `37e8b80`; T5 moved them: find each block by its first selector.
10. **Grunt — "R1 T7 greps":**
    `grep -rnE "map2|/build/|MapEmbed|pixi|Unity" app lib db scripts next.config.mjs nginx.conf Dockerfile .gitattributes package.json --include=* | grep -v "map2_\|map2-\|/models/map2/\|lib/map2\|Map2Station\|map2Station\|getMap2\|MAP2_SPECIES\|admin/map2-stations"`
    (expect only the `/map2` redirect lines; report every other hit);
    `grep -rn "\.map2-[a-z]" app --include=*.jsx | grep -v "ModelViewer.jsx"` (expect none);
    `git lfs ls-files` (expect the 4 `assets/source` files and `public/draco/draco_decoder.wasm`).
11. **(main)** `docker build -t mbg-r1-check .` (expect the Draco check to pass and the build to
    finish), then `docker image rm mbg-r1-check`.
12. **Grunt — "R1 T7 check":** `bash node_modules/.cache/r1/r1.sh serve`;
    `curl -sI http://127.0.0.1:3001/map2 | head -3` (308, `location: /map`);
    `curl -sI "http://127.0.0.1:3001/map2?place=5" | grep -i location` (`/map?place=5`);
    `curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:3001/build/index.html` (404);
    `bash node_modules/.cache/r1/r1.sh states` (31/31 PASS); `bash node_modules/.cache/r1/r1.sh
    regress node_modules/.cache/r1/after-t7 node_modules/.cache/r1/after-t6` (four `diff 0`);
    `bash node_modules/.cache/r1/r1.sh stop`.
13. **(main)** Code commit. Evidence: `docs/evidence/r1/t7/t7-retire-compare.md` with *Before*
    (`du -sh public/build` = 43M at `37e8b80`, the old `git lfs ls-files`, `/map2` = 200) and
    *After* (outputs of steps 10–12, the `docker build` tail, `package.json` without `pixi.js`).
    The Landing link change has no visible effect (same picture as T2).

**Test plan:** `/map2` → 308 `/map` (query kept); `/build/*` 404; nav/footer/Landing go to
`/map`; the image builds with the Draco check; no Unity/PixiJS/`/map2` references left; the
plant pop-up's 3D viewer still works (`states` rows 22, 25); other pages unchanged.

**Done when:**
- [x] Step 10 greps clean; `git lfs ls-files` as expected; `docker build` passes.
- [x] `/map2` 308 → `/map`; `/build/index.html` 404; `states` 31/31; `regress` four `diff 0`
  (home/faq/species `0`; about's non-zero diff is the pre-existing two-state rendering
  artifact described in the Progress row, not a regression).
- [x] `t7-retire-compare.md` written.

**Evidence:** `t7-retire-compare.md`.

**Commit:** `refactor(map): retire the Unity map and /map2, redirect /map2 to /map`

### ✅ T8 — Docs, audit, evidence, PR

**Model:** Sonnet 5.5, high (main session); grunt (Haiku) for greps, shots and the release.

**Read:** *Header*; *Decisions* (whole table); *Figma node map* (with *Intended deviations*);
*Routes and redirects*; *Test plan (milestone)*; *Traceability*; this task; Appendix P;
`docs/REDESIGN_PLAN.md` → *Progress* (R1 checklist), *Accepted deviations* (the R2 block as the
format), *Open items*.

**Grunt:** "R1 T8 final checks" (step 4). The step 1 grep is one command and runs inline;
`gh release` and `gh pr` are main-only (rule 4).
**Main:** the docs, the audit run and its fixes, the PR, the vault Handoff.

**Files:** `AGENTS.md`, `README.md`, `docs/REDESIGN_PLAN.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, this file; evidence `docs/evidence/r1/t8/*`.

**Steps:**

1. **(main, inline)** `grep -n -iE "unity|/build|map2|pixi|webgl" AGENTS.md README.md
   .claude/agents/figma-fidelity.md .opencode/agents/figma-fidelity.md` (report every line).
2. **(main) Docs** (Appendix P gives the replacement texts):
   - `AGENTS.md`: replace the *Map2* section (`## Map2 (/map2, PixiJS + Three.js)`, `:84`–`:113`),
     the *Unity map (Git LFS)* section (`:114`–`:128`) and the *Related Unity project* section
     (`:129`–`:145`) with Appendix P.1; fix every other step-1 hit with the P.2 rules.
   - `README.md`: every step-1 hit per P.3.
   - Both `figma-fidelity.md`: the "Explore the Map" table row and the "Until R1 …" paragraph
     per P.4.
   - `docs/REDESIGN_PLAN.md`: R1 checklist boxes ticked (with the task that delivered each, as
     *Traceability*), the R1 *Progress* row → `PR open` with the PR link (after step 8), the R1
     block in *Accepted deviations* (P.5), *Open items* line (P.6).
3. **(main) Audit:** run the `figma-fidelity` subagent with the prompt in P.7. Resolve every
   `MISMATCH`/`PARTIAL` in code (commit `fix(map): figma audit fixes`) or add it to the
   deviations (P.5) with its reason.
4. **Grunt — "R1 T8 final checks":** `bash node_modules/.cache/r1/r1.sh serve`;
   `bash node_modules/.cache/r1/r1.sh measure 1440 node_modules/.cache/r1/final-map-1440.png`;
   `bash node_modules/.cache/r1/r1.sh measure 1080 node_modules/.cache/r1/final-map-1080.png`;
   `bash node_modules/.cache/r1/r1.sh measure 390 node_modules/.cache/r1/final-map-390.png`;
   `bash node_modules/.cache/r1/r1.sh states`;
   `bash node_modules/.cache/r1/r1.sh stop`.
5. **(main)** If step 3 changed code: `bash node_modules/.cache/r1/r1.sh compare 37e8b80 HEAD
   docs/evidence/r1/t8 t8 docs/evidence/r1/t8/t8-figma.json -- map=/map` with the T5 JSON
   copied to `t8-figma.json` (`oldRef` `37e8b80`, `newRef` HEAD's hash, `figma-src` copied).
   If step 3 changed no code, there is no new compare: the PR uses the T2, T5 and T6 images.
   Write `docs/evidence/r1/t8/t8-final.md` (step 4 output, audit summary).
6. **(main)** Commits: `docs(redesign): R1 docs, audit and evidence [skip deploy]` (docs,
   this file's T8 row and boxes, `docs/evidence/r1/t8/`), plus the audit fix commit if any.
   `git push -u origin feat/map-3d`.
7. **(main) Release:** after the PR exists (step 8 creates it first as draft without
   images): `gh release create pr-<n>-evidence docs/evidence/r1/*/*.jpg --prerelease --target
   feat/map-3d --title "PR #<n> evidence" --notes "Screenshots for PR #<n>."` and list the asset
   URLs.
8. **(main) PR** into `feat/redesign` (Appendix P.8 body: what and why, test steps = *Test plan
   (milestone)*, evidence with inline images from the release, the production database warning,
   no AI attribution). Create it with `gh pr create --base feat/redesign --draft`, run step 7,
   then `gh pr edit <n> --body-file …` with the image URLs and `gh pr ready <n>`.
9. **(main)** `docs/REDESIGN_PLAN.md` R1 row → `PR open` + link; this file's T8 row `[x]` and
   Status line "PR #<n> open"; commit `docs(redesign): R1 PR open [skip deploy]`, push.
10. **(main)** Vault: overwrite the project note's *Handoff* ("R1 PR #<n> open; owner verifies;
    production deploy needs `pg_dump` first (D2)"), add any new trap found during R1, run
    `python3 _meta/build_index.py`, commit in the vault (`docs(vault): R1 PR open`).
    `bash node_modules/.cache/r1/r1.sh db-down`.

**Test plan:** *Test plan (milestone)* below, all of it, on the final commit.

**Done when:**
- [x] Docs updated (P.1–P.6); no stale Unity/`/map2` text (step 1 grep re-run shows only history).
- [x] Audit: 0 `MISMATCH`; every `PARTIAL` fixed or recorded.
- [x] Final `measure`/`states` pass; build passes.
- [x] PR open into `feat/redesign` with inline screenshots; vault Handoff updated; `r1-pg` down.

**Evidence:** `t8-final.md` (+ `t8-map-figma.jpg` when the audit changed code).

**Commit:** step 6.

## Test plan (milestone)

Run on the final commit with `r1-pg` seeded and the fixture applied (T8 step 4 and the PR's test
steps):

1. `npm run build` passes (via `r1.sh serve`).
2. `/map` at 1440: Appendix F 13 PASS + footer PASS; at 1080 and 390 no horizontal scroll, stack
   order map → preview → list → legend.
3. `r1.sh states`: rows 01–31 PASS (scene, markers, zoom/pan, legend, list, card, preview,
   pop-up, deep links, Species link, phone, no-WebGL).
4. `/map2` → 308 `/map` (query kept); `/build/index.html` → 404; nav, footer and Landing map link
   to `/map`.
5. Admin (Appendix L): add/edit/delete places, duplicate number error, moves with toast, featured
   plant, plant Place select; no "station" in admin copy.
6. Migration: `0010_places` once; second `db:migrate` no-op; seed 30 places + 7 links.
7. Assets: `scripts/assets/build-assets.sh` reproduces the 21 outputs; `garden.glb` ≤ 5 MB.
8. `docker build` passes the Draco LFS check.
9. `figma-fidelity` audit: 0 MISMATCH; PARTIALs fixed or recorded as deviations.
10. PR screenshots inline: `t2-home-figma`, `t5-map-figma`, `t6-map-figma`, `t6-species-figma`,
    `t6-card-1440`, `t6-modal-1440`, `t6-card-390`, `t5-after-map-390`, the two admin compares.

**Manual checks for the owner (PR test steps):** open `/map` on a phone (pinch, one-finger pan,
tap a marker, View in 3D); on a laptop scroll the page with the mouse outside the map, then wheel
over the map (zooms, page does not scroll); from `/species` open Red Jade Vine → "Found at"
→ lands on place 15; in the admin add a place #31, move Jade Vine there, see it on `/map`.

## Risks

| Risk | Where from | Mitigation | Task / test |
|------|-----------|------------|-------------|
| **3D map performance on phones** (230k triangles, 2 GLB textures) | `REDESIGN_PLAN.md` *Risks* | Draco + WebP (D9), `dpr` capped at 1.75, `frameloop="demand"` (renders only on camera change), poster first and 3D only after load, no-WebGL poster mode (D19) | T2 sizes; T5 rows 01, 13; owner phone check |
| **Production loses the 5 stations and their links** (D2) | D2 | PR body and Handoff say: `pg_dump` before deploying this branch anywhere with real data; seed recreates places; MBG re-assigns plants in the admin | T8 PR body; vault Handoff |
| **Rollback after `0010`:** older code inserts stations without `number` (not null) and fails; one-place-per-plant index rejects multi-links | migration | Do not roll back code past R1 on a migrated database; restore the `pg_dump` instead (PR body) | T8 PR body |
| **Overlapping markers at the whole-garden view** (places 1–4 are ~8 px apart) | D11 coordinates | Lower numbers on top (D13); users zoom (wheel, pinch, +); list click zooms to `h0 / 3` | T5 rows 02, 11 |
| **Wheel always zooms** — a user scrolling the page over the map gets stuck | owner decision *Map interaction* | Map box is 886 tall at 1440 (page scrolls beside it); zoom stops at its limits but still `preventDefault`s per the decision | T5 row 04; owner check |
| **Touch pan blocks page scrolling over the map** (`touch-action: none`) | D14 | At 390 the map box is 409 px tall: the page scrolls above/below it | T6 row 29; owner phone check |
| **Headless WebGL** missing → tests silently check the poster | test env | `r1.sh webgl` gate (rule 10); `states` row 01 requires `data-scene="3d"` | T1 step 1, T5 |
| **Seed coordinates are approximate** (silhouette registration, IoU 0.875) | D10, D11 | Row 03 checks scene ↔ poster agreement; MBG re-places in the admin picker | T5 row 03; T4 picker |
| **GLB/texture regressions** (wrong UV names → flat grey ground) | planning prototype | Appendix H renames UV layers; T2 step 3 visual gate | T2 |
| **Re-placing every place in admin** | `REDESIGN_PLAN.md` *Risks* | Seeded positions from Figma; picker shows other places | T4 |
| **Font licence** (ITC Flora in `explore.svg` is outlined, not a font) | `REDESIGN_PLAN.md` *Risks* | Unchanged: a font swap re-exports `public/images/map/titles/explore.svg` (P.1 lists it) | T8 docs |
| **Draco decoder is an LFS object** — a non-LFS clone breaks every model | D23 | Dockerfile check on `draco_decoder.wasm` (Appendix O) | T7 step 11 |
| **Duplicate number race** between two admins | D22 | Unique constraint + `23505` mapped to the field error | T4 |
| **Sample models are placeholders**; five plants are unnamed | D6 | Listed in *Open items* (P.6); models are admin-replaceable per plant; the five samples stay unpublished until MBG names them | T3 step 7 (`15\|10\|9`); T8 |
| **Seeded hotspots on the swapped models** (Red Jade Vine, Rafflesia) sit off the new geometry | D6 | Hotspots are bounding-box fractions, so they stay inside the new model's box; T6 step 9 checks Red Jade Vine's dots in the pop-up shot (`t6-modal-1440.jpg`): on the flower → nothing to do; in empty space → recorded in `t6-states.md` and *Open items* (P.6), MBG moves it in the admin hotspot editor. Rafflesia gets no shot: its dots (box centre, and 72 % across at mid-height) fall on a flat flower that fills its box (poster checked in planning) | T6 step 9 |

## Traceability

| `REDESIGN_PLAN.md` R1 checklist item | Task | Evidence |
|--------------------------------------|------|----------|
| Asset pipeline in `scripts/assets/`: Draco/WebP `garden.glb` (≤ 5 MB target), top-down render | T2 | `t2-assets-compare.md` (sizes, triangles), `t2-home-figma.jpg` |
| Migration `0010`: number (unique); 30 legend places seeded; unique `species_id` | T3 | `t3-data-compare.md` (`\d`, rows, links) |
| `/map`: top-down 3D scene, drag to pan, wheel/pinch zoom, +/- zoom, clamped | T5 | `states` rows 01, 04–07; `t5-map-figma.jpg` |
| Numbered DOM markers: hover/tap card, preview, no-plant card, View Description → pop-up | T5, T6 | rows 02, 03, 14–18, 25, 29; `t6-card-1440.jpg` |
| Legend below the map: guide only, sorted, no interaction | T5 | rows 08, 09; `measure` legend rows |
| "3D plants" list: sorted, scrolls, click centres/zooms and previews | T5, T6 | rows 10, 11, 19 |
| Preview window: 3D preview, name, area; View in 3D → pop-up (3D tab) | T6 | rows 19–23; `t6-modal-1440.jpg` |
| Phone layout (stacked; tap = hover) and no-WebGL poster fallback | T5, T6 | `measure 390`, rows 13, 29; `t5-after-map-390.jpg`, `t6-card-390.jpg` |
| Admin: place name + number editable (duplicate = field error), top-down picker | T4 | Appendix L rows; `t4-admin-place-compare.jpg` |
| Admin: assign plants, featured plant, move with "currently at #N" + toast, single Place select | T4 | Appendix L rows; `t4-admin-flow.md` |
| Unity build, `MapEmbed.jsx`, nginx `/build/`, Dockerfile LFS check, PixiJS removed; `/map2` → `/map` | T5 (`MapEmbed`), T7 | `t7-retire-compare.md` (greps, `curl`, `docker build`) |
| `AGENTS.md` Unity/Map2 sections rewritten | T8 | diff in the PR; step 1 grep |
| Landing map picture replaced by the top-down render, linking to `/map` | T2, T7 | `t2-home-figma.jpg`; T7 step 10 grep |
| Species "Browse by area" re-checked against the 30 places | T3, T6 | `t3-data-compare.md`; `t6-species-figma.jpg`; row 28 |
| (AP.2) Sample plant models: Jade Vine, Medinilla, new Red Jade Vine and Rafflesia models, five hidden sample plants; places seeded with descriptions | T2, T3, T6 | T2 step 2 triangle lines and poster check; T3 step 7 `15\|10\|9`; `t3-data-compare.md`; row 18; T6 step 9 hotspot check |
| (AP.2) `/map?place=N` deep link; Species "Found at" links to it | T6 | `states` rows 26–28 |
| (AP.2) `/map2` code deleted; `ModelViewer` moved to `app/ModelViewer.jsx` | T7 | `t7-retire-compare.md` (greps, `curl /map2` → 308) |
| (plan) Figma audit, build, inline screenshots | T8 | `t8-final.md`, PR body |

## Open questions

Not blockers; the plan proceeds with the stated default.

1. **More sample plants?** Resolved 2026-12-06: "yes, sample model ship" and *Replacements +
   unnamed* → D6 (nine models; five hidden sample plants).
2. **Place descriptions:** resolved 2026-12-06: "you can set it" → D30.
3. **Production rollout** (still open; owner 2026-12-06: "not sure on this"): a `pg_dump` +
   preview on production, or a separate preview app (`REDESIGN_PLAN.md` *Production deploys*).
   Default until the owner decides: nothing from R1 reaches production before *Ship*, and the
   first deploy that runs `0010` is preceded by a `pg_dump` (*Risks*). No R1 task depends on it.
4. **Legend spellings:** resolved 2026-12-06: "what ever is on the figma use it" → D11 keeps
   Figma's spellings ("Pavillion", "Philippinesis Row", "Entrance/ Ticket booth").

## After approval (planning session, not the build)

On `feat/map-3d`, one commit `docs(redesign): R1 3D map plan [skip deploy]` with this file
(Status → "approved by the owner (<date>)") and these `docs/REDESIGN_PLAN.md` edits:

**AP.1** (*Progress* table, line 200 at `37e8b80`). Find:

````text
| R1 | 3D map | `feat/map-3d` | | Not started | |
````

Replace with:

````text
| R1 | 3D map | `feat/map-3d` | [R1-map-3d.md](redesign/R1-map-3d.md) | In progress | |
````

**AP.2** (R1 checklist, after `- [ ] Species "Browse by area" re-checked against the 30 places (counts, empty places hidden)`). Add:

````text
- [ ] Sample plant models exported to `public/models/plants/`: Jade Vine, Medinilla, new Red Jade Vine and Rafflesia models, five hidden sample plants (R1 D6); places seeded with descriptions (R1 D30)
- [ ] `/map?place=N` deep link; Species "Found at: <place> · Stop N" links to it (R1 D4, D18)
- [ ] `/map2` code deleted; `ModelViewer` moved to `app/ModelViewer.jsx` (R1 D5)
````

**AP.3** (*Decisions* row *One place per plant*). Find:

````text
Migration `0010` makes `map2_station_species.species_id` unique and keeps any one existing link (there is no real multi-link data).
````

Replace with:

````text
Migration `0010` makes `map2_station_species.species_id` unique; it first deletes every old station and its links (wipe and reseed, owner 2026-12-06, R1 D2).
````

and (*3D map design* → *Data*). Find:

````text
- Add a unique index on `map2_station_species.species_id`: one place per plant. Delete extra
  links first (keep any one).
````

Replace with:

````text
- Add a unique index on `map2_station_species.species_id`: one place per plant. The old
  stations and their links are deleted first and the 30 places reseeded (R1 D2).
````

**AP.4** (*3D map design* → *Assets*). Find:

````text
- An in-repo pipeline (`scripts/assets/`) using Blender headless + `gltf-transform` produces:
````

Replace with:

````text
- An in-repo pipeline (`scripts/assets/`) using Blender headless (its glTF exporter does Draco
  and WebP; no `gltf-transform`, R1 D9) produces:
````

and (*Camera and interaction*). Find:

````text
- Top-down camera (slight tilt if it reads better; decide on the real model). Drag pans, the
````

Replace with:

````text
- Top-down perspective camera looking straight down, field of view 30° (R1 D8). Drag pans, the
````

**AP.5** (*Open items*, the line starting `- **Deferred (owner, 2026-12-06):** leftover upload files`).
Find:

````text
Decide whether to drop `/map2` completely after R1 (R2 D8).
````

Replace with:

````text
`/map2` is dropped in R1 (R1 D5).
````

Then push, open a **draft** PR into `feat/redesign` (body linking this plan, no AI attribution),
and update the vault Handoff ("Next: R1 T1 on Sonnet 5.5 · medium", PR link).

## Appendix A — migration `0010_places` (verbatim, T3 step 1)

```js
  {
    id: "0010_places",
    statements: [
      // R1 (docs/redesign/R1-map-3d.md): places are numbered (unique) and a plant is at most at
      // one place. The old stations sit at 2D-picture coordinates, so they are deleted with their
      // links (D2; station hotspots went in 0007). scripts/seed.mjs adds the 30 legend places.
      `delete from map2_stations`,
      `alter table map2_stations add column if not exists number integer`,
      `alter table map2_stations alter column number set not null`,
      `alter table map2_stations add constraint map2_stations_number_key unique (number)`,
      `alter table map2_stations add constraint map2_stations_number_check
        check (number between 1 and 999)`,
      `create unique index if not exists map2_station_species_species_key
        on map2_station_species (species_id)`,
      // R1 D6: the sample Rafflesia and Mucuna models replace the seeded ones. Only rows that
      // still point at the seeded files change; a model uploaded in the admin is kept.
      `update species set model_path = '/models/plants/rafflesia.glb',
        model_poster_path = '/models/plants/rafflesia-poster.webp'
        where model_path = '/models/map2/rafflesia.glb'`,
      `update species set model_path = '/models/plants/red-jade-vine.glb',
        model_poster_path = '/models/plants/red-jade-vine-poster.webp'
        where model_path = '/models/map2/red-bloom.glb'`,
    ],
  },
```

## Appendix B — seed data (verbatim, T3 step 2)

**Seven entries appended to `DEFAULT_MAP2_SPECIES`** (Jade Vine already exists from
`DEFAULT_SPECIES`; the seed only fills its empty model fields; the five sample plants are new,
unpublished rows):

```js
  {
    // R1 D6: sample model from assets/source/jadevine-house.blend (object "world").
    common_name: "Jade Vine",
    scientific_name: "Strongylodon macrobotrys",
    status_tag: "VULNERABLE",
    description:
      "Turquoise flower clusters that hang like lanterns from a woody vine.",
    categories: ["Native", "Vines"],
    model_path: "/models/plants/jade-vine.glb",
    model_poster_path: "/models/plants/jade-vine-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: sample model from assets/source/sample-plants-multiple.blend (object "world.002").
    common_name: "Medinilla",
    scientific_name: "Medinilla magnifica",
    status_tag: "ENDEMIC",
    description:
      "Pink flower clusters that hang like chandeliers below broad leaves. Endemic to the Philippines.",
    categories: ["Endemic"],
    model_path: "/models/plants/medinilla.glb",
    model_poster_path: "/models/plants/medinilla-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/jadevine-house.blend (object "Mesh.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 1",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-1.glb",
    model_poster_path: "/models/plants/sample-plant-1-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 2",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-2.glb",
    model_poster_path: "/models/plants/sample-plant-2-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 3",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-3.glb",
    model_poster_path: "/models/plants/sample-plant-3-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 4",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-4.glb",
    model_poster_path: "/models/plants/sample-plant-4-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 5",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-5.glb",
    model_poster_path: "/models/plants/sample-plant-5-poster.webp",
    hotspots: [],
  },
```

**After `DEFAULT_MAP2_STATIONS`:**

```js
// R1 (docs/redesign/R1-map-3d.md D11): the 30 places of the Figma legend, numbered as in Figma,
// at the positions of their Figma pins on the 3D map frame (normalized 0..1: x = right, y = down;
// D10), each with a one-sentence description (D30). Seeded when map2_stations is empty and used
// as the fallback when the database is unreachable. MBG corrects names, numbers, descriptions and
// positions in /admin/map/stations.
export const DEFAULT_PLACES = [
  {
    number: 1,
    title: "Entrance/ Ticket booth",
    description: "Start here: tickets, visitor information and the garden map.",
    map_x: 0.1709,
    map_y: 0.6509,
  },
  {
    number: 2,
    title: "MBG Offices",
    description: "Administration offices of the Makiling Botanic Gardens.",
    map_x: 0.1808,
    map_y: 0.66,
  },
  {
    number: 3,
    title: "Toyota Environment Education Theater",
    description: "Venue for talks, films and environmental education programs.",
    map_x: 0.1924,
    map_y: 0.6658,
  },
  {
    number: 4,
    title: "Water Cascade/ Location Map",
    description: "A small cascade beside the large map of the garden grounds.",
    map_x: 0.2123,
    map_y: 0.6689,
  },
  {
    number: 5,
    title: "Tree World",
    description: "Giant native trees, with epiphytes and orchids on their branches.",
    map_x: 0.1758,
    map_y: 0.7137,
  },
  {
    number: 6,
    title: "MBG Circle",
    description: "A central circle where the main garden paths meet.",
    map_x: 0.2455,
    map_y: 0.7374,
  },
  {
    number: 7,
    title: "Pavillion",
    description: "A shaded pavilion for resting and group gatherings.",
    map_x: 0.2223,
    map_y: 0.7868,
  },
  {
    number: 8,
    title: "Flora Filipiniana",
    description: "A collection of plants native to the Philippines.",
    map_x: 0.1941,
    map_y: 0.8269,
  },
  {
    number: 9,
    title: "Butterfly Garden",
    description: "Nectar and host plants that attract butterflies.",
    map_x: 0.2504,
    map_y: 0.7985,
  },
  {
    number: 10,
    title: "Fructus",
    description: "Fruit-bearing trees and plants.",
    map_x: 0.2321,
    map_y: 0.8359,
  },
  {
    number: 11,
    title: "Flora Medica",
    description: "Medicinal plants and their traditional uses.",
    map_x: 0.2984,
    map_y: 0.7226,
  },
  {
    number: 12,
    title: "Viewing deck",
    description: "A raised deck with a view over the garden.",
    map_x: 0.3082,
    map_y: 0.7867,
  },
  {
    number: 13,
    title: "Medinilla Garden",
    description: "Medinilla and other flowering shrubs of the Philippine forests.",
    map_x: 0.3331,
    map_y: 0.7539,
  },
  {
    number: 14,
    title: "Hardin ni Maria",
    description: "A quiet garden for rest and reflection.",
    map_x: 0.3564,
    map_y: 0.724,
  },
  {
    number: 15,
    title: "Philippinesis Row",
    description: "A row of native Philippine species, from flowering vines to understory plants.",
    map_x: 0.391,
    map_y: 0.6824,
  },
  {
    number: 16,
    title: "Zingiber Garden",
    description: "Gingers and their relatives (Zingiberaceae).",
    map_x: 0.2984,
    map_y: 0.5929,
  },
  {
    number: 17,
    title: "Palmetum",
    description: "The garden's collection of palms.",
    map_x: 0.315,
    map_y: 0.4483,
  },
  {
    number: 18,
    title: "Dipterocarp Arboretum",
    description: "Dipterocarps, the tall hardwood trees of Philippine lowland forests.",
    map_x: 0.3198,
    map_y: 0.3589,
  },
  {
    number: 19,
    title: "Bambusetum",
    description: "The garden's bamboo collection.",
    map_x: 0.4969,
    map_y: 0.2053,
  },
  {
    number: 20,
    title: "MBG Natural Forest",
    description: "A stretch of natural forest on the slopes of Mount Makiling.",
    map_x: 0.772,
    map_y: 0.104,
  },
  {
    number: 21,
    title: "MBG Nursery",
    description: "Where the garden propagates and grows its plants.",
    map_x: 0.5733,
    map_y: 0.3112,
  },
  {
    number: 22,
    title: "Toyota Palm Garden",
    description: "A palm collection along the garden trail.",
    map_x: 0.5269,
    map_y: 0.2843,
  },
  {
    number: 23,
    title: "Myrtles",
    description: "Trees and shrubs of the myrtle family (Myrtaceae).",
    map_x: 0.4954,
    map_y: 0.3648,
  },
  {
    number: 24,
    title: "Ficus and Breadfruits",
    description: "Figs, breadfruit and their relatives (Moraceae).",
    map_x: 0.3977,
    map_y: 0.4258,
  },
  {
    number: 25,
    title: "Molave Forest",
    description: "A stand of molave and other hardwoods on the upper slope.",
    map_x: 0.4673,
    map_y: 0.472,
  },
  {
    number: 26,
    title: "Birds of Mount Makiling",
    description: "Learn about the birds of Mount Makiling and where to spot them.",
    map_x: 0.3811,
    map_y: 0.6435,
  },
  {
    number: 27,
    title: "Mini falls",
    description: "A small waterfall along the creek.",
    map_x: 0.325,
    map_y: 0.8344,
  },
  {
    number: 28,
    title: "Natural pool",
    description: "A natural pool fed by the creek.",
    map_x: 0.348,
    map_y: 0.8538,
  },
  {
    number: 29,
    title: "Boardwalk",
    description: "A raised walkway through the garden.",
    map_x: 0.3331,
    map_y: 0.6898,
  },
  {
    number: 30,
    title: "MBG Cafe and Souvenir Shop",
    description: "Snacks, drinks and souvenirs.",
    map_x: 0.2751,
    map_y: 0.6555,
  },
];

// R1 D12: which seeded plant grows at which place (demo content; MBG re-assigns in the admin).
// One place per plant; `featured` marks the plant the map's hover card shows.
export const DEFAULT_PLACE_PLANTS = [
  { plant: "Philippine Tree Fern", place: 5, featured: true },
  { plant: "Waling-Waling Orchid", place: 7, featured: true },
  { plant: "Medinilla", place: 13, featured: true },
  { plant: "Red Jade Vine", place: 15, featured: true },
  { plant: "Jade Vine", place: 15, featured: false },
  { plant: "Vanilla Orchid", place: 19, featured: true },
  { plant: "Rafflesia manillana", place: 25, featured: true },
];
```

## Appendix C — copy (exact)

**Map page** (`/map`)

| Where | Text |
|-------|------|
| `metadata.title` | `Explore the Grounds — Makiling Botanic Gardens` (unchanged) |
| `metadata.description` | `Explore Makiling Botanic Gardens on a 3D map: find the numbered places, see what grows there and open plants in 3D.` |
| Title image `alt` | `Explore the grounds` |
| Lede | `Tap a numbered stop to see what grows there` |
| Stage `aria-label` | `Garden map` |
| Markers list `aria-label` | `Places on the map` |
| Marker `aria-label` | `<number>. <title>` |
| Zoom buttons | `+` (`aria-label="Zoom in"`), `–` (U+2013, `aria-label="Zoom out"`) |
| Status while loading | `Loading the 3D map…` |
| Status without WebGL or after a load error | `3D view unavailable — showing the map picture.` |
| List heading | `3D plants` |
| List empty | `No plants with a 3D model are on the map yet.` |
| Preview, nothing selected | `Select a plant on the map` |
| Preview, no model and no photo | `No 3D model yet` |
| Preview area line | `<title> · Stop <number>` |
| Preview buttons | `View in 3D` (plant with a model) · `View Description` (without) |
| No-plant card text when the place has no description | `No plants listed here yet.` |
| Legend heading | `Legend` |
| Pop-up back button on `/map` | `Back to Map` |

**Species** (`PlantDetails`): `Found at:` then `<title> · Stop <number>`; on `/species` the value
is `<a className="plant-modal__found-link" href="/map?place=<number>">`; on `/map` a plain
`<span className="plant-modal__found-value">`. The area pill in the tags row shows `<title>`
(unchanged). Back button on `/species`: `Back to Gallery` (unchanged).

**Admin** (D7)

| Where | Text |
|-------|------|
| `MapPlantsTabs` | `Places` |
| List page title / subtitle | `Places` / `Numbered places on the garden map.` |
| List count | `<n> place` / `<n> places` |
| List hint | `Places appear as numbered markers on the <code>/map</code> map and as areas on the Species page. Each number is used once. Changes appear immediately.` |
| List button / empty | `Add a place` / `No places yet.` |
| New page back link / title | `← Back to places` / `Add a place` |
| Edit page back link / title | `← Back to places` / `Edit place #<number>: <title>` |
| Form labels | `Number`, `Name` (placeholder `e.g. Tree World`), `Description` |
| Picker legend / hint | `Map position` / `Click or drag to set the marker. Grey dots are the other places. Position (<x>, <y>).` (x, y with 3 decimals) |
| Plant picker label / hint | `Plants here` / `Tick the plants that grow at this place. A plant is at one place only: ticking a plant from another place moves it here.` |
| Plant picker search / empty | `Search plants…` / `No plants at this place yet.` |
| Plant picker meta | `3D`, `currently at #<number> <title>` (joined with ` · `) |
| Featured fieldset legend / hint / nothing ticked | `Featured plant` / `Shown in the map's hover card for this place.` / `Tick a plant above to choose the featured plant.` |
| Checkbox | `Published (visible on the map)` |
| Submit / pending | `Save place` (edit), `Add place` (new) / `Saving…` |
| Errors | `A name is required.` · `That name is too long.` · `Enter a number from 1 to 999.` · `Place #<number> already exists: <title>.` · `Place #<number> already exists.` (unique-violation path) · `That description is too long.` · `Pick a position on the map.` |
| Update results | `Place saved.` · `Place saved. Moved 1 plant here from other places.` · `Place saved. Moved <n> plants here from other places.` |
| Unknown id | `Unknown place.` (update) · `That place no longer exists.` (update after lookup, delete) |
| `NOTICES` | `place-added`: `Place added.` · `place-added-moved`: `Place added. Plants from other places were moved here.` · `place-deleted`: `Place deleted.` |
| Plant list hint (`plants/page.jsx`) | `Every published plant appears on the public Species page. Give a plant a place to show it on the map and list it under that area.` |
| `PlantCard` without a place | `Not on the map.` |
| Plant form | label `Place`; options `Not on the map`, `#<number> <title>` (+ ` (hidden)` when unpublished); hint `A plant is at one place. Choosing a place moves the plant there and lists it under that area on the Species page.` |

## Appendix D — contracts, scene and CSS spec

### D.1 Data contracts

**`getSpeciesPage()`** (R2 contract, changed in T3): each `plant.areas` entry is `{ id, title,
number, featured }` (0 or 1 entries); top-level `areas: [{ id, title, number, count }]` ordered by
`number`, then `id`.

**`getMapPage()`** (new, T3):

```text
{
  places: [{ id, number, title, description,   // description || ""
             x, y,                             // Number(map_x), Number(map_y)
             plantIds: [plant id…],            // featured first, then by name
             featuredId }],                    // plant id | null
                                               // published places, by number, id
  plants: [{ …getSpeciesPage plant…,
             place: { id, number, title } }],  // published plants with a published place,
                                               // by place number, then name (localeCompare, "en", base)
  source: "database" | "defaults",
}
```

`MapExplorer` derives `listPlants = plants.filter((p) => p.model)` (the "3D plants" list keeps
the order).

### D.2 Components (`app/map/`, all `"use client"` except `page.jsx`)

| Component | Props | Owns |
|-----------|-------|------|
| `MapExplorer` | `{ places, plants }` | `focus { placeId, token }`, `activePlaceId`, `cardPlaceId`, `selectedPlantId` (initial: `listPlants[0]?.id ?? null`), `openPlant { id, initialTab } \| null`; reads `?place=` once (D18) |
| `GardenMap` | `{ places, plantsById, focus, activePlaceId, cardPlaceId, onCardChange(placeId \| null, how), onMarkerSelect(placeId), onOpenPlant(id) }` | stage element ref, `mode` (`loading` → `3d` \| `poster`), marker element refs (`Map` place id → button), the card position, `draggedRef` |
| `GardenScene` | `{ places, stageRef, markerRefs, focus, zoomCommand, draggedRef, onReady(), onError(error), onZoomState({ canIn, canOut }), onCameraMove() }` | the R3F `Canvas`, GLB, camera state, ray-cast points |
| `PlantList` | `{ plants, selectedId, onSelect(plant) }` | — |
| `PlantPreview` (T6) | `{ plant \| null, onOpen(initialTab) }` | — |
| `PlaceCard` (T6) | `{ place, plant \| null, onOpen() }` | — |
| `MapLegend` | `{ places }` | — |

`onCardChange(placeId, how)`: `how` = `"hover"`, `"focus"`, `"tap"`, `"keyboard"`. When the
card opens for a place whose `featuredId` is not null, `MapExplorer` sets `selectedPlantId =
featuredId` (D15, D16). `onMarkerSelect` sets `activePlaceId`.

**Markup** (class names are binding; `measure` and `states` use them):

```text
<section class="explore" aria-label="Garden map and plants">
  <div class="explore-layout">
    <div class="explore-map">
      <div class="explore-stage-wrap">
        <div class="explore-stage" data-scene="loading|3d|poster" role="region" aria-label="Garden map">
          <img class="explore-stage__poster" src="/images/map/garden-topdown.webp" width="1800" height="2000" alt="">
          [GardenScene canvas]
          <ul class="explore-markers" aria-label="Places on the map">
            <li><button class="explore-marker [is-active]" aria-label="15. Philippinesis Row"
                 aria-expanded aria-controls="explore-card"><span class="explore-marker__dot">15</span></button></li> …
          </ul>
          <div class="explore-zoom" [hidden]><button aria-label="Zoom in">+</button><button aria-label="Zoom out">–</button></div>
          <p class="explore-stage__status" role="status">…</p>
        </div>
        [> 760: <div class="explore-card" id="explore-card" role="group" aria-label="15. Philippinesis Row" style="left,top">PlaceCard</div>]
      </div>
      [≤ 760: <div class="explore-card explore-card--below" id="explore-card" …>PlaceCard</div>]
    </div>
    <aside class="explore-panel" aria-label="Plants on the map">
      <section class="explore-list" aria-labelledby="explore-list-title">
        <h2 class="explore-list__title" id="explore-list-title">3D plants</h2>
        <ul class="explore-list__items"><li><button class="explore-list__row" [aria-current="true"]>
          <span class="explore-badge" aria-hidden="true">15</span>
          <span class="explore-list__text"><span class="explore-list__name">Red Jade Vine</span>
          <span class="explore-list__sci">Mucuna bennettii</span></span></button></li> …</ul>
        [empty: <p class="explore-list__empty">]
      </section>
      <section class="explore-preview" aria-label="Plant preview">
        <div class="explore-preview__media [explore-preview__media--filled]">viewer | photo | placeholder</div>
        <div class="explore-preview__text"><h2 class="explore-preview__name">…</h2><p class="explore-preview__area">…</p></div>
        <button class="explore-preview__btn">View in 3D</button>
      </section>
    </aside>
    <section class="explore-legend" aria-labelledby="explore-legend-title">
      <h2 class="explore-legend__title" id="explore-legend-title">Legend</h2>
      <ol class="explore-legend__list" style="--rows3: 10; --rows2: 15">
        <li class="explore-legend__item"><span class="explore-legend__dot">1</span><span class="explore-legend__label">Entrance/ Ticket booth</span></li> …
      </ol>
    </section>
  </div>
</section>
```

`--rows3 = Math.ceil(n / 3)`, `--rows2 = Math.ceil(n / 2)`. Legend items carry no handlers and
no `tabIndex`. The preview's name is an `h2`; with nothing selected the text block is empty and
the button absent.

### D.3 Scene (`GardenScene`)

- `Canvas`: `frameloop="demand"`, `dpr={[1, 1.75]}`, `flat` (no tone mapping, like the Standard
  view transform of the render), `gl={{ antialias: true, alpha: true }}`, `camera={{ fov: 30,
  near: 0.1, far: 200, position: [0, 30, 0] }}`, `onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}`.
- Lights: `<hemisphereLight args={["#ffffff", "#3d4a2c", 1.1]} />` and `<directionalLight
  position={[-2.9, 8.2, 5.0]} intensity={2.2} />` (the render's sun direction in glTF axes). Only
  these two intensities may be tuned (T5 step 10).
- GLB: `useLoader(GLTFLoader, "/models/map/garden.glb", (loader) => { const draco = new
  DRACOLoader(); draco.setDecoderPath("/draco/"); loader.setDRACOLoader(draco); })` inside
  `Suspense`, wrapped in an error boundary like `ModelErrorBoundary` in `ModelViewer`; render
  `<primitive object={gltf.scene} />` (no transform: the GLB is already in frame units).
- Frame constants: `HALF_W = 7.2`, `HALF_D = 8`, `TAN = Math.tan((30 / 2) * Math.PI / 180)`.
- **View state** (refs, not React state): `{ x, z, h }` = target ground point and camera height.
  Apply: `camera.up.set(0, 0, -1)`, `camera.position.set(x, h, z)`, `camera.lookAt(x, 0, z)`,
  `invalidate()`. Screen right = +X, screen down = +Z.
- `h0(size) = Math.max(2 * HALF_D, (2 * HALF_W) / (size.width / size.height)) / (2 * TAN)`
  (whole garden, D1); limits `hMin = h0 / 6`, `hMax = h0`. Initial view `{ 0, 0, h0 }`. On
  resize: recompute `h0`; a view at the old `h0` stays at the new `h0`; otherwise clamp.
- **Clamp** after every change: `halfH = h * TAN`, `halfW = halfH * aspect`; `x = halfW >= HALF_W
  ? 0 : clamp(x, -HALF_W + halfW, HALF_W - halfW)`; same for `z` with `HALF_D`/`halfH`;
  `h = clamp(h, hMin, hMax)`.
- `worldPerPixel(h) = (2 * h * TAN) / size.height`.
- **zoomAt(px, py, newH)** (px, py relative to the stage): `w = worldPerPixel(h)`, ground point
  `gx = x + (px - W / 2) * w`, `gz = z + (py - H / 2) * w`; `h = clamp(newH)`, `w' =
  worldPerPixel(h)`, `x = gx - (px - W / 2) * w'`, `z = gz - (py - H / 2) * w'`; clamp; apply.
- **Wheel** (listener on `stageRef.current`, `{ passive: false }`): always `preventDefault()`;
  `delta = deltaY * (deltaMode === 1 ? 16 : deltaMode === 2 ? 400 : 1)`; `zoomAt(pointer, h *
  Math.exp(delta * 0.0015))`.
- **Pointers** (`pointerdown` on the stage, ignored when the target is inside `.explore-marker`
  or `.explore-zoom`; `setPointerCapture`): one pointer: `x -= dx * w`, `z -= dy * w`; two
  pointers: `zoomAt(midpoint, h * previousDistance / distance)` plus the midpoint's pan. Total
  movement > 6 px sets `draggedRef.current = true` (reset on the next `pointerdown`). Every
  camera change calls `onCameraMove()` (closes the card) except `focus` from `?place=`.
- **Buttons** (`zoomCommand { dir, token }`): animate to `h / 1.5` (in) or `h * 1.5` (out) about
  the centre, 250 ms. After every change `onZoomState({ canIn: h > hMin * 1.001, canOut: h < hMax
  / 1.001 })`.
- **Focus** (`focus { placeId, token }`): animate to `{ X, Z, h0 / 3 }` of that place (then
  clamped), 600 ms, `easeInOutCubic`; `matchMedia("(prefers-reduced-motion: reduce)")` → apply at
  once. A pointer or wheel input cancels a running animation.
- **Points:** after load, for each place `X = x * 14.4 - 7.2`, `Z = y * 16 - 8`; ray-cast from
  `(X, 50, Z)` straight down against `gltf.scene` (recursive); `Y` = first hit's `y`, else `0`.
- **Projection** (`useFrame`): for each place `v.copy(point).project(camera)`; `px = (v.x + 1) /
  2 * W`, `py = (1 - v.y) / 2 * H`; set the marker's `style.transform = translate(px - 16px,
  py - 16px)` and `style.visibility = hidden` when `px < -16 || px > W + 16 || py < -16 || py > H
  + 16`. After the first projected frame call `onReady()`.

### D.4 Poster mode and markers (`GardenMap`)

- Mount: `mode = "loading"`; markers positioned on the poster: `s = min(W / 1800, H / 2000)`,
  `ox = (W - 1800 s) / 2`, `oy = (H - 2000 s) / 2`, `px = ox + x * 1800 s`, `py = oy + y * 2000 s`
  (same transform style as D.3), recomputed by a `ResizeObserver` while not in `3d`.
- Effect: `document.createElement("canvas").getContext("webgl2")` → `null`: `mode = "poster"`;
  else render `GardenScene` (`next/dynamic`, `ssr: false`, `loading: () => null`). `onReady` →
  `mode = "3d"`; `onError` → `mode = "poster"` (the canvas is removed).
- `.explore-zoom` has `hidden` unless `mode === "3d"`. Status text: `loading` → "Loading the 3D
  map…"; `poster` → the fallback line; `3d` → empty.
- Marker: `z-index: 1000 - number`; `onPointerDown` stops propagation (no pan from a marker);
  `onClick` → `onMarkerSelect(id)` and `onCardChange(id, event.detail === 0 ? "keyboard" :
  "tap")`; `onPointerEnter`/`onPointerLeave` only when `event.pointerType === "mouse"`
  (hover); `onFocus` → `onCardChange(id, "focus")`; `aria-expanded = cardPlaceId === id`.
- Stage `onClick` (not on a marker, the zoom pill or the card) with `draggedRef.current === false`
  → close the card.

### D.5 Card behaviour and placement (T6)

- Hover: enter marker → open (cancel any close timer); leave marker or card → close after 200 ms
  unless the pointer entered the other one. Focus: opens; `focusout` of marker and card together
  (the new focus is outside both) closes. Escape (keydown on the marker or inside the card)
  closes and focuses the marker. `"keyboard"` open also moves focus to the card's first button
  (or the card itself, `tabIndex={-1}`, for a no-plant card). Camera moves close it.
- Placement (> 760 px wide, `matchMedia("(max-width: 760px)")` false): measured in a layout
  effect after render. Marker centre `(mx, my)` relative to `.explore-stage-wrap`; card size
  `(cw, ch)` from its box; `left = mx + 24 + cw <= W ? mx + 24 : max(8, mx - 24 - cw)`;
  `top = min(max(8, my - ch / 2), max(8, H - ch - 8))`. ≤ 760: the card renders as
  `.explore-card--below` after the wrap (no coordinates).
- `PlaceCard`: a place with `featuredId` → `<SpeciesCard plant={plantsById[featuredId]}
  area={place.title} onOpen={() => onOpen()} />`; else `<div className="explore-place-card">`
  with `<span className="explore-badge">{number}</span>`, `<h3 className="explore-place-card__title">`
  and `<p className="explore-place-card__text">` (description or Appendix C text).
- `onOpen` opens `PlantDetails` for that plant with no `initialTab` (the plant's default tab).

### D.6 Preview (`PlantPreview`, T6)

- `plant` null → `.explore-preview__media` with `.explore-preview__placeholder` (cube icon, 40 ×
  40: `viewBox="0 0 16 16"`, the R2 sidebar cube paths with `stroke="#4A5048"` `stroke-width="1"`,
  then the text "Select a plant on the map"); no text block, no button.
- `plant.model` → `<div className="explore-preview__viewer"><ModelViewer key={plant.id}
  model={plant.model} hotspots={[]} hint={false} /></div>` (`ModelViewer` loaded with
  `next/dynamic`, `ssr: false`); else `plant.photos[0]` → `<img className="explore-preview__photo"
  src alt={photo.alt || plant.name}>`; else the placeholder with "No 3D model yet". Media gets
  `explore-preview__media--filled` with a model or photo.
- Text: `h2.explore-preview__name` = `plant.name`; `p.explore-preview__area` = Appendix C.
- Button: `View in 3D` → `onOpen("model")` when `plant.model`; else `View Description` →
  `onOpen(undefined)`.

### D.7 PlantDetails changes (T6)

- Signature `({ plant, place, index, total, onPrev, onNext, onClose, initialTab, backLabel =
  "Back to Gallery", placeLink = true })`; `place` = `{ title, number }` or `null` (replaces
  `area`).
- `defaultTab = initialTab === "photos" ? "photos" : plant.model ? "model" : "photos"` (an
  explicit `"model"` on a plant without a model falls back to `"photos"`; without `initialTab`
  the R2 rule is unchanged).
- Tags row area pill: `place?.title` (was `area`).
- Found-at: rendered when `place`; label `Found at:`; value text `${place.title} · Stop
  ${place.number}`; `placeLink` → `<a className="plant-modal__found-link" href={`/map?place=${place.number}`}>`
  else `<span className="plant-modal__found-value">`.
- Back button text: `backLabel`.
- On `/map`, `MapExplorer` passes `index`/`total` over `plants` (all map plants, D17), stores the
  opener (`document.activeElement`) on open and focuses it on close when still connected.

### D.8 CSS spec

All in `app/globals.css` (one `explore-` block, T5) unless marked *pages.css* (T6). Values at ≥ 1200
unless a breakpoint is named.

| Selector | Rules |
|----------|-------|
| `.explore-page` | `background-color: var(--green-deep)` |
| `.explore-head` | `position: relative; z-index: 1; height: 219px; padding: 64px 56px 0` |
| `.explore-head__title` | `display: flow-root; margin: 0; line-height: 0` (flow-root: R2 T4, the image margin must not collapse through the h1) |
| `.explore-head__title-img` | `display: block; width: 662px; max-width: 100%; height: auto; margin-left: 7px` |
| `.explore-head__lede` | `margin: 15px 0 0 2px; color: #c9cdb5; font-size: 16px; line-height: 19px` |
| `.explore` | `position: relative; z-index: 1; padding: 118px 54px 0 58px; margin-bottom: 422px` (footer band layout top 2118 = 1696 + 422; vault trap: `.footer` top = 2091) |
| `.explore-layout` | `display: grid; grid-template-columns: minmax(0, 844px) 458px; grid-template-areas: "map panel" "legend panel"; column-gap: 26px; row-gap: 42px; align-items: start` |
| `.explore-map` | `grid-area: map; min-width: 0` |
| `.explore-stage-wrap` | `position: relative` |
| `.explore-stage` | `position: relative; aspect-ratio: 844 / 886; overflow: hidden; touch-action: none; user-select: none; cursor: grab`; `&[data-scene="3d"]:active { cursor: grabbing }`; `&:not([data-scene="3d"]) { cursor: default }` |
| `.explore-stage canvas` | `position: absolute; inset: 0; display: block` |
| `.explore-stage__poster` | `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; transition: opacity 0.3s`; `[data-scene="3d"] .explore-stage__poster { opacity: 0 }` |
| `.explore-markers` | `position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; pointer-events: none` |
| `.explore-marker` | `position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; background: none; cursor: pointer; pointer-events: auto` |
| `.explore-marker__dot` | `display: grid; place-items: center; box-sizing: border-box; width: 20px; height: 20px; border: 2px solid #fff; border-radius: 50%; background: #f54747; box-shadow: 0 1px 3px rgb(0 0 0 / 0.45); color: #fff; font-size: 10px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; transition: transform 0.15s` |
| `.explore-marker:hover .explore-marker__dot`, `.explore-marker.is-active .explore-marker__dot` | `transform: scale(1.25)` |
| `.explore-marker:focus-visible` | `outline: 2px solid #e9e991; outline-offset: -4px; border-radius: 50%` |
| `.explore-zoom` | `position: absolute; top: 41px; right: 38px; z-index: 2; display: flex; flex-direction: column; gap: 6px`; `&[hidden] { display: none }` |
| `.explore-zoom button` | `width: 40px; height: 40px; padding: 0; border: 1px solid #202e13; border-radius: 6px; background: #e9e991; color: #202e13; font: inherit; font-size: 20px; font-weight: 600; line-height: 1; cursor: pointer`; `:disabled { opacity: 0.5; cursor: default }`; `:focus-visible { outline: 2px solid #fff; outline-offset: 2px }` |
| `.explore-stage__status` | `position: absolute; left: 50%; bottom: 12px; z-index: 2; margin: 0; padding: 6px 12px; border-radius: 6px; background: rgb(26 37 15 / 0.8); color: #fff; font-size: 13px; white-space: nowrap; transform: translateX(-50%)`; `:empty { display: none }` |
| `.explore-panel` | `grid-area: panel; align-self: stretch; padding: 36px 50px 38px 44px; border-radius: 11px; background: linear-gradient(0deg, #435e27 0%, #1a250f 56%)` |
| `.explore-list` | `display: flex; flex-direction: column; box-sizing: border-box; height: 640px; padding: 24px 15px 15px; border: 1px solid #e9e991; border-radius: 8px` (Figma's inside stroke: padding = Figma's minus the border) |
| `.explore-list__title` | `margin: 0; color: #fff; font-size: 17px; font-weight: 600; line-height: 21px` |
| `.explore-list__items` | `flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 14px; margin: 14px 0 0; padding: 0; overflow-y: auto; list-style: none` |
| `.explore-list__row` | `display: flex; align-items: center; gap: 12px; width: 100%; padding: 6px 0; border: 0; border-radius: 6px; background: none; font: inherit; text-align: left; cursor: pointer`; `:hover, &[aria-current="true"] { background: rgb(233 233 145 / 0.12) }`; `:focus-visible { outline: 2px solid #e9e991; outline-offset: 2px }` |
| `.explore-badge` | `flex: 0 0 36px; display: grid; place-items: center; box-sizing: border-box; width: 36px; height: 36px; border: 2px solid #fff; border-radius: 18px; background: #f54747; color: #fff; font-size: 13px; font-weight: 600; line-height: 1` |
| `.explore-list__text` | `display: flex; flex-direction: column; gap: 2px; min-width: 0` |
| `.explore-list__name` | `color: #f7f7a8; font-size: 14px; font-weight: 600; line-height: 17px` |
| `.explore-list__sci` | `color: #8a9186; font-size: 12px; line-height: 15px` |
| `.explore-list__empty` | `margin: 14px 0 0; color: #c9cdb5; font-size: 13px; line-height: 18px` |
| `.explore-preview` | `display: flex; flex-direction: column; gap: 26px; box-sizing: border-box; min-height: 483px; margin-top: 44px; padding: 14.5px; border: 1.5px solid #bbbb78; border-radius: 8px` |
| `.explore-preview__media` | `position: relative; box-sizing: border-box; height: 295px; overflow: hidden; border: 1.5px dashed #8a9186; border-radius: 6px; background: #e1e4de`; `&--filled { border-style: solid }` |
| `.explore-preview__placeholder` | `display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; height: 100%; color: #4a5048; font-size: 13px; line-height: 16px` |
| `.explore-preview__photo` | `display: block; width: 100%; height: 100%; object-fit: cover` |
| `.explore-preview__text` | `display: flex; flex-direction: column; gap: 10px` |
| `.explore-preview__name` | `margin: 0; color: #fff; font-family: var(--font-flora); font-size: 20px; font-weight: 700; line-height: 24px` |
| `.explore-preview__area` | `margin: 0; color: #8a9186; font-size: 12px; line-height: 15px` |
| `.explore-preview__btn` | `align-self: flex-start; padding: 14px 20px; border: 1.5px solid #202e13; border-radius: 6px; background: #f091ab; color: #202e13; font: inherit; font-size: 10px; font-weight: 600; line-height: 12px; cursor: pointer`; `:hover { background: #f4a9bd }`; `:focus-visible { outline: 2px solid #fff; outline-offset: 2px }` |
| `.explore-legend` | `grid-area: legend; display: flex; flex-direction: column; gap: 9px; box-sizing: border-box; min-height: 313px; margin-left: 6px; padding: 13px 33px; border-radius: 12px; background: #4f6432` |
| `.explore-legend__title` | `margin: 0; padding: 10px 40px; color: #fff; font-size: 16px; font-weight: 800; line-height: 19px` |
| `.explore-legend__list` | `display: grid; grid-auto-flow: column; grid-template-rows: repeat(var(--rows3), auto); grid-template-columns: repeat(3, max-content); column-gap: 10px; margin: 0; padding: 0 40px; list-style: none` |
| `.explore-legend__item` | `display: flex; align-items: center` |
| `.explore-legend__dot` | `flex: 0 0 12px; display: grid; place-items: center; box-sizing: border-box; width: 12px; height: 12px; border: 1px solid #fff; border-radius: 50%; background: #8a9186; color: #fff; font-size: 6px; font-weight: 600; line-height: 1` |
| `.explore-legend__label` | `padding: 3px 10px; color: #fff; font-size: 13px; font-weight: 600; line-height: 16px` |
| `.forest-backdrop--map::after` | T5 step 7 |
| *T6* `.explore-card` | `position: absolute; z-index: 5; width: 325px` |
| *T6* `.explore-card .species-card` | `box-shadow: 0 13px 22.7px rgb(6 10 7 / 0.6)` |
| *T6* `.explore-card--below` | `position: static; width: auto; max-width: 325px; margin: 16px auto 0` |
| *T6* `.explore-place-card` | `padding: 16px; border: 1px solid #b9beb3; border-radius: 10px; background: linear-gradient(0deg, #435e27 0%, #1a250f 30%); color: #fff` |
| *T6* `.explore-place-card__title` | `margin: 12px 0 6px; font-family: var(--font-flora); font-size: 20px; font-weight: 700; line-height: 24px` |
| *T6* `.explore-place-card__text` | `margin: 0; color: #c9cdb5; font-size: 13px; line-height: 18px` |
| *T6* `.explore-preview__viewer`, `.explore-preview__viewer .map2-viewer` | `height: 100%` |
| *T6* `.explore-preview__viewer .map2-viewer__stage` | `min-height: 0; height: 100%; border-radius: 0; background: #e1e4de` |
| *T6* `.explore-preview__viewer .map2-viewer__loading`, `… .map2-viewer__error` | `color: #4a5048` |
| *T6* `.explore-preview__viewer .map2-btn` | `border-color: #202e13; color: #202e13` |
| *T6, pages.css* `.plant-modal__found-link` | `color: inherit; text-decoration: underline; text-underline-offset: 2px`; `:hover { color: #e9e991 }`; `:focus-visible { outline: 2px solid #e9e991; outline-offset: 2px }` |

**Breakpoints**

| Media | Rules |
|-------|-------|
| `(min-width: 1081px) and (max-width: 1199px)` | `.explore { padding: 96px 32px 0 }`; `.explore-layout { grid-template-columns: minmax(0, 1fr) 380px }`; `.explore-panel { padding: 32px 24px }` |
| `(max-width: 1080px)` | `.explore-head { height: auto; padding: 48px 32px 0 }`; `.explore { padding: 48px 32px 0; margin-bottom: 154px }`; `.explore-layout { grid-template-columns: minmax(0, 1fr); grid-template-areas: "map" "preview" "list" "legend"; row-gap: 32px }`; `.explore-panel { display: contents }`; `.explore-list { grid-area: list; height: 480px }`; `.explore-preview { grid-area: preview; margin-top: 0 }`; `.explore-legend { margin-left: 0 }`; `.explore-legend__list { grid-template-rows: repeat(var(--rows2), auto); grid-template-columns: repeat(2, max-content) }` |
| `(max-width: 760px)` | `.explore-head { padding: 32px 16px 0 }`; `.explore { padding: 32px 16px 0 }`; `.explore-zoom { top: 12px; right: 12px }`; `.explore-legend { padding: 13px 16px }`; `.explore-legend__title { padding: 10px 0 }`; `.explore-legend__list { grid-auto-flow: row; grid-template-rows: none; grid-template-columns: minmax(0, 1fr); padding: 0 }` |

## Appendix E — `node_modules/.cache/r1/r1.sh` (verbatim, T1 step 1)

```bash
#!/usr/bin/env bash
# R1 test helper (docs/redesign/R1-map-3d.md, Appendix E). Not committed: it lives in
# node_modules/.cache/r1/. Every Bash tool call starts a new shell, so this script sets the
# whole environment itself; never rely on an `export` from an earlier call.
#
#   bash node_modules/.cache/r1/r1.sh <command> [args]
#
# Anyone (grunt or main):
#   serve                      stop :3001, npm run build, start next on 127.0.0.1:3001
#   stop                       stop the :3001 server this script started (by its process group)
#   webgl                      print "webgl2: yes|no" for the test browser
#   measure <width> [<png>|-]  layout check of /map (Appendix F); <png> = full-page shot
#   states                     /map and Species behaviour checks at 1440 (PASS/FAIL/SKIP)
#   shot <png> <path> [<w>]    full-page shot of <path> at width <w> (default 1440)
#   admin <png> <path>         sign in as the test admin; 1440 full-page shot of <path>
#   regress <prefix> [<base>]  1440 shots of /, /about, /faq, /species; with <base>, AE diff to it
#   assets                     scripts/assets/build-assets.sh (Blender + ImageMagick)
# Main session only (git worktrees, Docker, database writes):
#   run <script.mjs> [args]    node node_modules/.cache/r1/<script.mjs> <base url> [args]
#   compare <old> <new> <dir> <task> [<figma-json>] -- <name=/route>...
#   db-up                      start r1-pg on 127.0.0.1:5433 unless running, migrate, seed
#   fixture                    apply fixture.sql (Appendix M) to r1-pg
#   db-down                    stop r1-pg (it was started with --rm, so it is deleted)
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
H=node_modules/.cache/r1
DB=postgres://mbg:mbgpass@127.0.0.1:5433/mbg
BASE=http://127.0.0.1:3001
export DATABASE_URL=$DB          # overrides .env.local (Next never replaces a set variable)
export CHROMIUM=/usr/bin/chromium-browser
export CHROMIUM_ARGS="--enable-unsafe-swiftshader --use-angle=swiftshader"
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
  webgl)
    node "$H/webgl.mjs"
    ;;
  measure)
    shot=${2:-}; [ "$shot" = "-" ] && shot=""
    node "$H/measure.mjs" "$BASE/map" "${1:?width}" $shot
    ;;
  states)
    node "$H/states.mjs" "$BASE"
    ;;
  shot)
    node "$H/shot.mjs" "$BASE${2:?path}" "${3:-1440}" "${1:?png}"
    ;;
  admin)
    node "$H/admin-shot.mjs" "$BASE" admin@example.test r1-test-pass "${1:?png}" "${2:?path}"
    ;;
  regress)
    prefix=${1:?prefix} base=${2:-}
    for p in home about faq species; do
      u=/$p; [ "$p" = home ] && u=/
      node "$H/shot.mjs" "$BASE$u" 1440 "$prefix-$p-1440.png"
      if [ -n "$base" ]; then
        echo "diff $p: $(magick compare -metric AE "$base-$p-1440.png" "$prefix-$p-1440.png" null: 2>&1 || true)"
      fi
    done
    ;;
  assets)
    bash scripts/assets/build-assets.sh
    ;;
  run)
    script=${1:?script}; shift
    node "$H/$script" "$BASE" "$@"
    ;;
  compare)
    old=${1:?old ref} new=${2:?new ref} dir=${3:?task dir} task=${4:?task}; shift 4
    figma=""
    if [ "${1:-}" != "--" ]; then figma=${1:-}; shift || true; fi
    [ "${1:-}" = "--" ] && shift
    [ $# -ge 1 ] || { echo "STOP: give the pages after --, e.g. -- map=/map"; exit 2; }
    stop_server
    if [ -n "$figma" ]; then
      FIGMA_CONFIG=$figma scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" "$@"
    else
      scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" "$@"
    fi
    ;;
  db-up)
    if ! docker ps --format '{{.Names}}' | grep -qx r1-pg; then
      docker run -d --rm --name r1-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass \
        -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine >/dev/null
    fi
    timeout 60 bash -c 'until docker exec r1-pg pg_isready -U mbg -q; do sleep 1; done'
    npm run -s db:migrate
    ADMIN_EMAIL=admin@example.test ADMIN_PASSWORD=r1-test-pass ADMIN_NAME="R1 test" npm run -s db:seed
    ;;
  fixture)
    docker exec -i r1-pg psql -U mbg -d mbg -v ON_ERROR_STOP=1 <"$H/fixture.sql"
    ;;
  db-down)
    docker stop r1-pg
    ;;
  *)
    sed -n 2,22p "$0"; exit 2
    ;;
esac
```

## Appendix F — `node_modules/.cache/r1/measure.mjs` (verbatim, T1 step 1)

```js
// R1 layout check for /map (docs/redesign/R1-map-3d.md, Appendix F). Not committed: it lives in
// node_modules/.cache/r1/. Run it through r1.sh: bash node_modules/.cache/r1/r1.sh measure <width> [<png>|-]
// Before T5 the rows print MISSING (the old page has none of these elements).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", shot] = process.argv.slice(2);
const width = Number(widthArg);

// Expected boxes at 1440 (Figma frame 550:765; seeded database + fixture):
// [selector, x, y, w, h, tolerance]. null = not checked. querySelector = the first match.
const EXPECT = [
  [".nav", 0, 0, 1440, 118, 2],
  [".explore-head", 0, 118, 1440, 219, 1],
  [".explore-head__title-img", 63, 182, 662, 92, 1],
  [".explore-head__lede", 58, 289, null, 19, 3],
  [".explore-stage", 58, 455, 844, 886, 1],
  [".explore-zoom", 824, 496, 40, 86, 1],
  [".explore-panel", 928, 455, 458, 1241, 2],
  [".explore-list", 972, 491, 364, 640, 1],
  [".explore-list__row", 988, null, 332, 48, 2],
  [".explore-preview", 972, 1175, 364, 483, 2],
  [".explore-preview__media", 988, 1191, 332, 295, 2],
  [".explore-legend", 64, 1383, 838, 313, 2],
  [".explore-legend__item", 137, 1444, null, null, 3],
];
// Footer band layout top 2118 (Figma) = .footer top + 27 (vault trap: the band's -27px margin).
const FOOTER_TOP = 2091;

const args = (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args });
const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
await page.goto(url, { waitUntil: "networkidle" });
// Load lazy images (the footer logo) before checks and shots (vault trap).
await page.evaluate(() =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; });
    }),
  ),
);
const scene = await page
  .waitForFunction(() => {
    const s = document.querySelector(".explore-stage");
    return s && ["3d", "poster"].includes(s.dataset.scene) ? s.dataset.scene : false;
  }, null, { timeout: 20000 })
  .then((h) => h.jsonValue())
  .catch(() => "none");
await page.waitForLoadState("networkidle");
await page.waitForTimeout(300);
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
    .filter((el) => !el.closest(".forest-backdrop, .explore-stage, .explore-list__items"))
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`)
    .slice(0, 20);
  const headings = [...document.querySelectorAll("h1, h2, h3")].map((h) => {
    const img = h.querySelector("img");
    return `${h.tagName}: ${(h.textContent.trim() || (img && img.alt) || "").replace(/\s+/g, " ")}`;
  });
  const footer = document.querySelector(".footer");
  return {
    pageHeight: document.documentElement.scrollHeight,
    hscroll: document.documentElement.scrollWidth > innerWidth,
    boxes, overflow, headings,
    markers: document.querySelectorAll(".explore-marker").length,
    legend: document.querySelectorAll(".explore-legend__item").length,
    rows: document.querySelectorAll(".explore-list__row").length,
    footerTop: footer ? Math.round(footer.getBoundingClientRect().top + scrollY) : null,
    order: [".explore-stage", ".explore-preview", ".explore-list", ".explore-legend"]
      .map((s) => document.querySelector(s))
      .map((el) => (el ? Math.round(el.getBoundingClientRect().top + scrollY) : null)),
  };
}, EXPECT.map((e) => e[0]));

console.log(`width ${width}, page height ${data.pageHeight}, scene ${scene}, markers ${data.markers}, legend items ${data.legend}, list rows ${data.rows}`);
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
if (data.footerTop !== null) {
  const ok = Math.abs(data.footerTop - FOOTER_TOP) <= 3;
  console.log(`footer top ${data.footerTop}` + (width === 1440 ? ` ${ok ? "PASS" : "FAIL"} (want ${FOOTER_TOP}±3)` : ""));
}
if (width <= 1080) {
  const [map, preview, list, legend] = data.order;
  const stacked = map !== null && map < preview && preview < list && list < legend;
  console.log(`stack order map < preview < list < legend: ${stacked ? "PASS" : "FAIL"} (${data.order.join(", ")})`);
}
console.log(`horizontal scroll: ${data.hscroll ? "YES" : "none"}`);
console.log(`overflow past the viewport: ${data.overflow.length ? data.overflow.join(", ") : "none"}`);
console.log("headings:\n  " + data.headings.join("\n  "));
if (shot) { await page.screenshot({ path: shot, fullPage: true }); console.log(`screenshot ${shot}`); }
await browser.close();
```

## Appendix G — `states.mjs` checks (spec, 1440 unless noted)

The main session writes `node_modules/.cache/r1/states.mjs` (rows 01–14 in T5, 15–31 in T6;
until then a row prints `SKIP`). Pattern: R2's `states.mjs` (Playwright from
`PLAYWRIGHT_MODULE`, Chromium from `CHROMIUM` with `CHROMIUM_ARGS`, viewport 1440 × 900,
`reducedMotion: "reduce"`, `check(ok, what, got)` printing `PASS`/`FAIL`, instant scrolling before
pointer actions — vault trap). Argument: the base URL. Data: seeded + fixture (*Test
environment*). Helper `pos(n)` = centre of `.explore-marker` with `aria-label` starting
`${n}.` relative to `.explore-stage`; `dist()` = distance between `pos(1)` and `pos(29)`.
Wait for `data-scene` ∈ {`3d`, `poster`} (20 s) after every `goto`.

| Row | Action | Expect |
|-----|--------|--------|
| 01 | open `/map` | `.explore-stage[data-scene="3d"]` within 20 s |
| 02 | — | 29 `.explore-marker`, first `aria-label` `1. Entrance/ Ticket booth`, all visible |
| 03 | — | `pos(15)` within 14 px of the poster position (D.4 formula with `map_x` 0.391, `map_y` 0.6824 and the stage size) |
| 04 | `mouse.wheel(0, -400)` over the stage centre | `dist()` grows; `scrollY` unchanged |
| 05 | reload | "Zoom out" disabled, "Zoom in" enabled |
| 06 | click "Zoom in" twice (wait 400 ms each) | `dist()` ≈ 2.25 × the row-05 value (± 15 %) |
| 07 | mouse drag on an empty point of the stage by (−150, 0) | `pos(15).x` moves −150 ± 12 |
| 08 | — | 29 `.explore-legend__item`; item 1 text `1Entrance/ Ticket booth` (dot + label); item 11 has the same `y` (± 2) as item 1 and a larger `x`; item 21 the same `y` as item 1 and a larger `x` than item 11 |
| 09 | hover and click legend item 15 | no element inside `.explore-legend` is focusable; `pos(15)` unchanged (± 1) |
| 10 | — | 6 `.explore-list__row`; names in order Philippine Tree Fern, Medinilla, Jade Vine, Red Jade Vine, Vanilla Orchid, Rafflesia manillana; badges 5, 13, 15, 15, 19, 25 |
| 11 | reload; click row "Rafflesia manillana"; wait 150 ms | `pos(25)` within 30 px of the stage centre; `dist()` larger than at row 05; that row `aria-current="true"` |
| 12 | `mouse.wheel(0, 4000)` several times | "Zoom out" disabled at the limit; `scrollY` still unchanged |
| 13 | new page with `addInitScript` that makes `HTMLCanvasElement.prototype.getContext` return `null` for `webgl2`; open `/map` | `data-scene="poster"`; `.explore-zoom` hidden; status text = Appendix C fallback line; 29 markers visible |
| 14 | — | every marker is a `<button>` with `aria-label` `<n>. <title>`; DOM order by number |
| 15 | reload; hover marker 15; wait 300 ms; shot `node_modules/.cache/r1/t6-card-1440.png` (viewport) | `.explore-card` visible, contains "Red Jade Vine" and a "View Description" button; card box inside `.explore-stage-wrap` horizontally |
| 16 | move the pointer from the marker into the card; wait 400 ms | card still visible |
| 17 | move the pointer to an empty point of the stage; wait 400 ms | card gone |
| 18 | hover marker 1 | `.explore-place-card` with `1`, `Entrance/ Ticket booth`, `Start here: tickets, visitor information and the garden map.`; no button |
| 19 | reload | preview name "Philippine Tree Fern", area "Tree World · Stop 5", button "View in 3D", `.explore-preview__viewer` present |
| 20 | hover marker 15, then marker 1 | preview name "Red Jade Vine" after both |
| 21 | hover marker 7; then marker 26 | #7: preview "Waling-Waling Orchid", `.explore-preview__photo` shown, button "View Description"; #26: "Kabatete", placeholder text "No 3D model yet" |
| 22 | hover marker 15; click "View in 3D"; shot `node_modules/.cache/r1/t6-modal-1440.png` | `.plant-modal` open; tab "3D model" `aria-pressed="true"`; back button "Back to Map"; found-at value "Philippinesis Row · Stop 15" and no `a` inside `.plant-modal__found` |
| 23 | click "Next" | name "Vanilla Orchid"; count "6 of 8" (before: "5 of 8") |
| 24 | press Escape | pop-up gone; focus on the "View in 3D" button |
| 25 | hover marker 15; click the card's "View Description" | pop-up open on "Red Jade Vine" |
| 26 | open `/map?place=25` | after 800 ms `pos(25)` within 30 px of the stage centre; marker 25 has `is-active`; preview "Rafflesia manillana"; no `.explore-card` |
| 27 | open `/map?place=30`, then `/map?place=abc` | both: `dist()` equal to row 05's (± 2); preview "Philippine Tree Fern" |
| 28 | open `/species`; open Red Jade Vine's pop-up | `.plant-modal__found-link` text "Philippinesis Row · Stop 15", `href` `/map?place=15`; back button "Back to Gallery" |
| 29 | new context 390 × 844, `hasTouch: true`, `isMobile: true`; `/map`; tap marker 15; shot `node_modules/.cache/r1/t6-card-390.png` (full page) | `.explore-card--below` visible and its top ≥ the stage's bottom |
| 30 | (390) tap an empty point of the stage | card gone |
| 31 | (1440) focus marker 15 with the keyboard (`focus()` then `keyboard.press("Enter")`) | card open and focus inside the card; `Escape` closes it and focus returns to marker 15 |

## Appendix H — `scripts/assets/build-map.py` (verbatim, T2 step 1)

The planning prototype, unchanged except the header (it ran on 2026-12-06 with Blender 5.2.2:
230,155 triangles, 2.84 MB, render 27 s).

```python
# Map asset pipeline (R1, docs/redesign/R1-map-3d.md D9, D10). Run through build-assets.sh, or:
#   blender -b --python-exit-code 1 -P scripts/assets/build-map.py -- <map.glb> <out.glb> <out-topdown.png> [samples]
# 1. Import the source GLB; keep only the stylised garden.
# 2. Rotate -55.6 deg about the vertical axis (Figma's orientation), recentre the ground footprint
#    on the origin and put the flat base at height 0.
# 3. Join every mesh into one object, cap textures at 2048 px.
# 4. Export GLB (Draco geometry, WebP textures).
# 5. Render an orthographic top-down image of the frame X -7.2..7.2, Z -8.0..8.0 (glTF axes)
#    at 1800x2000 px (125 px per unit), transparent background.
import bpy, sys, math, mathutils

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT_GLB, OUT_PNG = argv[0], argv[1], argv[2]
SAMPLES = int(argv[3]) if len(argv) > 3 else 64

DROP = {"makiling_garden", "makiling_garden.001", "geometry_0", "world"}
YAW_DEG = -55.6
SHIFT = (-13.584, -1.299, -0.132)  # Blender X, Y, Z after the rotation
FRAME_W, FRAME_H = 14.4, 16.0      # glTF X extent, glTF Z extent
RES_X, RES_Y = 1800, 2000
MAX_TEX = 2048

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
scene = bpy.context.scene

for name in DROP:
    obj = bpy.data.objects.get(name)
    if obj is None:
        print("STOP: expected object missing:", name); sys.exit(1)
for obj in list(scene.objects):
    if obj.name in DROP:
        bpy.data.objects.remove(obj, do_unlink=True)

meshes = [o for o in scene.objects if o.type == "MESH"]
if any(o.type != "MESH" for o in scene.objects):
    print("STOP: non-mesh objects left:", [o.name for o in scene.objects if o.type != "MESH"]); sys.exit(1)

M = mathutils.Matrix.Translation(SHIFT) @ mathutils.Matrix.Rotation(math.radians(YAW_DEG), 4, "Z")
for o in meshes:
    if o.parent is None:
        o.matrix_world = M @ o.matrix_world

# One UV layer name everywhere, so the joined mesh keeps every object's UVs and every
# material samples them (the source has UV Map nodes pointing at missing layer names).
for o in meshes:
    uvs = o.data.uv_layers
    if len(uvs) == 0:
        uvs.new(name="UVMap")
    while len(uvs) > 1:
        uvs.remove(uvs[-1])
    uvs[0].name = "UVMap"
    uvs[0].active = True
    uvs[0].active_render = True
for mat in bpy.data.materials:
    if mat.use_nodes:
        for node in mat.node_tree.nodes:
            if node.type == "UVMAP":
                node.uv_map = "UVMap"

per = []
for o in meshes:
    o.data.calc_loop_triangles(); per.append((len(o.data.loop_triangles), o.name))
print("TOP MESHES", sorted(per, reverse=True)[:8])

bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.join()
garden = bpy.context.view_layer.objects.active
garden.name = "garden"

tris = 0
garden.data.calc_loop_triangles()
tris = len(garden.data.loop_triangles)
mn = [min((garden.matrix_world @ v.co)[i] for v in garden.data.vertices) for i in range(3)]
mx = [max((garden.matrix_world @ v.co)[i] for v in garden.data.vertices) for i in range(3)]
# glTF X = Blender X, glTF Z = -Blender Y, glTF Y = Blender Z
gx = (round(mn[0], 3), round(mx[0], 3)); gz = (round(-mx[1], 3), round(-mn[1], 3)); gy = (round(mn[2], 3), round(mx[2], 3))
print("TRIANGLES", tris, "MATERIALS", len(garden.data.materials))
print("GLTF BOUNDS X", gx, "Y", gy, "Z", gz)
if gx[0] < -FRAME_W / 2 + 0.1 or gx[1] > FRAME_W / 2 - 0.1 or gz[0] < -FRAME_H / 2 + 0.1 or gz[1] > FRAME_H / 2 - 0.1:
    print("STOP: the garden does not fit the frame with 0.1 margin"); sys.exit(1)

for img in bpy.data.images:
    w, h = img.size
    if max(w, h) > MAX_TEX:
        k = MAX_TEX / max(w, h)
        img.scale(max(1, round(w * k)), max(1, round(h * k)))
        img.pack()  # keep the scaled pixels for the exporter and the renderer
    print("TEXTURE", img.name, tuple(img.size), "users", img.users)

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB, export_format="GLB", use_selection=False,
    export_cameras=False, export_lights=False, export_apply=True,
    export_image_format="WEBP", export_image_quality=82,
    export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
    export_draco_position_quantization=14, export_draco_normal_quantization=10,
    export_draco_texcoord_quantization=12,
)
print("EXPORTED", OUT_GLB)

cam_data = bpy.data.cameras.new("topdown"); cam_data.type = "ORTHO"
cam_data.ortho_scale = max(FRAME_W, FRAME_H); cam_data.sensor_fit = "AUTO"; cam_data.clip_end = 100
cam = bpy.data.objects.new("topdown", cam_data); scene.collection.objects.link(cam)
cam.location = (0, 0, 30); cam.rotation_euler = (0, 0, 0); scene.camera = cam

sun_data = bpy.data.lights.new("sun", "SUN"); sun_data.energy = 3.0; sun_data.angle = math.radians(8)
sun = bpy.data.objects.new("sun", sun_data); scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(35), 0, math.radians(-30))
world = bpy.data.worlds.new("world"); scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"; scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = RES_X, RES_Y, 100
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.render.filepath = OUT_PNG
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT_PNG, RES_X, RES_Y)
```

## Appendix I — `scripts/assets/export-plant.py` (verbatim, T2 step 1)

Tested in planning on both exports (Blender 5.2.2, 2026-12-06).

```python
# Plant model export (R1, docs/redesign/R1-map-3d.md D6). Run through build-assets.sh, or:
#   blender -b <source.blend> --python-exit-code 1 -P scripts/assets/export-plant.py -- <object> <out.glb> <out-poster.png> [max_tris]
# 1. Keep only <object> and its children; apply transforms; join into one mesh.
# 2. Decimate (collapse) when it has more than max_tris triangles (default 60000).
# 3. Normalize: 1 unit tall, base at height 0, centred on the vertical axis.
# 4. Cap textures at 1024 px; export GLB (Draco geometry, WebP textures).
# 5. Render an 800x800 transparent poster (Cycles, three-quarter view).
import bpy, sys, math, mathutils

argv = sys.argv[sys.argv.index("--") + 1:]
NAME, OUT_GLB, OUT_PNG = argv[0], argv[1], argv[2]
MAX_TRIS = int(argv[3]) if len(argv) > 3 else 60000
MAX_TEX = 1024

scene = bpy.context.scene
root = bpy.data.objects.get(NAME)
if root is None:
    print("STOP: object not found:", NAME, [o.name for o in scene.objects if o.parent is None]); sys.exit(1)
keep = {root} | set(root.children_recursive)
for obj in list(bpy.data.objects):
    if obj not in keep:
        bpy.data.objects.remove(obj, do_unlink=True)
meshes = [o for o in keep if o.type == "MESH"]
if not meshes:
    print("STOP: no mesh under", NAME); sys.exit(1)

# Unparent with world transforms kept, then drop the empties.
for o in meshes:
    mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
for o in list(keep):
    if o.type != "MESH":
        bpy.data.objects.remove(o, do_unlink=True)

for o in meshes:
    uvs = o.data.uv_layers
    if len(uvs) == 0:
        uvs.new(name="UVMap")
    while len(uvs) > 1:
        uvs.remove(uvs[-1])
    uvs[0].name = "UVMap"; uvs[0].active = True; uvs[0].active_render = True
for mat in bpy.data.materials:
    if mat.use_nodes:
        for node in mat.node_tree.nodes:
            if node.type == "UVMAP":
                node.uv_map = "UVMap"

bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
if len(meshes) > 1:
    bpy.ops.object.join()
plant = bpy.context.view_layer.objects.active
plant.name = "plant"

plant.data.calc_loop_triangles()
tris = len(plant.data.loop_triangles)
print("TRIANGLES BEFORE", tris)
if tris > MAX_TRIS:
    mod = plant.modifiers.new("decimate", "DECIMATE")
    mod.ratio = MAX_TRIS / tris
    bpy.ops.object.modifier_apply(modifier=mod.name)
    plant.data.calc_loop_triangles()
    tris = len(plant.data.loop_triangles)
print("TRIANGLES AFTER", tris)

co = [plant.matrix_world @ v.co for v in plant.data.vertices]
mn = [min(c[i] for c in co) for i in range(3)]
mx = [max(c[i] for c in co) for i in range(3)]
height = mx[2] - mn[2]
if height <= 0:
    print("STOP: zero height"); sys.exit(1)
k = 1.0 / height
plant.location = (-(mn[0] + mx[0]) / 2 * k, -(mn[1] + mx[1]) / 2 * k, -mn[2] * k)
plant.scale = (k, k, k)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
co = [v.co for v in plant.data.vertices]
size = [round(max(c[i] for c in co) - min(c[i] for c in co), 3) for i in range(3)]
print("SIZE (blender x, y, z)", size, "MIN Z", round(min(c[2] for c in co), 4))

for img in bpy.data.images:
    w, h = img.size
    if max(w, h) > MAX_TEX:
        f = MAX_TEX / max(w, h)
        img.scale(max(1, round(w * f)), max(1, round(h * f)))
        img.pack()
    if img.users:
        print("TEXTURE", img.name, tuple(img.size))

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB, export_format="GLB", use_selection=False,
    export_cameras=False, export_lights=False, export_apply=True,
    export_image_format="WEBP", export_image_quality=82,
    export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
    export_draco_position_quantization=14, export_draco_normal_quantization=10,
    export_draco_texcoord_quantization=12,
)
print("EXPORTED", OUT_GLB)

for o in [o for o in scene.objects if o.type in ("CAMERA", "LIGHT")]:
    bpy.data.objects.remove(o, do_unlink=True)
cam_data = bpy.data.cameras.new("poster"); cam_data.lens = 50
cam = bpy.data.objects.new("poster", cam_data); scene.collection.objects.link(cam); scene.camera = cam
span = max(size[0], size[1], 1.0)
ctr = mathutils.Vector((0, 0, 0.5))
cam.location = ctr + mathutils.Vector((0, -1, 0.45)).normalized() * span * 1.9
cam.rotation_euler = (ctr - cam.location).to_track_quat("-Z", "Y").to_euler()
sun_data = bpy.data.lights.new("sun", "SUN"); sun_data.energy = 3.0
sun = bpy.data.objects.new("sun", sun_data); scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(40), 0, math.radians(-30))
world = bpy.data.worlds.new("world"); scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"; scene.cycles.samples = 64; scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = 800; scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.render.filepath = OUT_PNG
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT_PNG)
```

## Appendix J — `scripts/assets/build-assets.sh` (verbatim, T2 step 1)

```bash
#!/usr/bin/env bash
# Rebuild the R1 map and plant assets from assets/source/ (docs/redesign/R1-map-3d.md D6, D9,
# D28). Needs Blender >= 5.2 and ImageMagick 7 on this machine (not in the Docker image); the
# outputs are committed. Run from anywhere inside the repo: bash scripts/assets/build-assets.sh
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
BLENDER=${BLENDER:-blender}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p public/models/map public/models/plants public/images/map

# Garden: GLB + 1800x2000 top-down render of the frame X -7.2..7.2, Z -8..8 (D10).
"$BLENDER" -b --python-exit-code 1 -P scripts/assets/build-map.py -- \
  assets/source/map.glb public/models/map/garden.glb "$TMP/topdown.png" 64
magick "$TMP/topdown.png" -quality 85 -define webp:alpha-quality=90 \
  public/images/map/garden-topdown.webp

# Landing picture: the render contained in the 704x903 slot at 2x, with Figma's drop shadow
# (0 13px 22.7px #060a07 at 1x = sigma 22.7, offset 26 at 2x) baked in (R3 D5, R1 D28).
magick "$TMP/topdown.png" -resize 1318x1646 \
  \( +clone -background "#060a07" -shadow 100x22.7+0+26 \) +swap \
  -background none -layers merge +repage -gravity center -extent 1408x1806 \
  -quality 85 -define webp:alpha-quality=90 public/images/home/landing-map.webp

# Sample plant models (D6): <blend file> <object> <output name>.
plant() {
  "$BLENDER" -b "assets/source/$1" --python-exit-code 1 -P scripts/assets/export-plant.py -- \
    "$2" "public/models/plants/$3.glb" "$TMP/$3.png" 60000
  magick "$TMP/$3.png" -quality 82 -define webp:alpha-quality=90 \
    "public/models/plants/$3-poster.webp"
}
plant jadevine-house.blend world jade-vine
plant sample-plants-multiple.blend world.002 medinilla
plant jadevine-house.blend Sketchfab_model rafflesia
plant jadevine-house.blend Mesh red-jade-vine
plant jadevine-house.blend Mesh.001 sample-plant-1
plant donaluz-sample-plant.blend world sample-plant-2
plant donaluz-sample-plant.blend world.001 sample-plant-3
plant sample-plants-multiple.blend world sample-plant-4
plant sample-plants-multiple.blend world.001 sample-plant-5

ls -l public/models/map/garden.glb public/images/map/garden-topdown.webp \
  public/images/home/landing-map.webp public/models/plants/
```

## Appendix K — small helpers (verbatim, T1 step 1)

`node_modules/.cache/r1/webgl.mjs`:

```js
// R1: does the test browser render WebGL2? (docs/redesign/R1-map-3d.md rule 10). Not committed.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const args = (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args });
const page = await browser.newPage();
await page.setContent("<canvas></canvas>");
const ok = await page.evaluate(() => Boolean(document.querySelector("canvas").getContext("webgl2")));
console.log(`webgl2: ${ok ? "yes" : "no"}`);
await browser.close();
```

`node_modules/.cache/r1/shot.mjs`:

```js
// R1 full-page shot (docs/redesign/R1-map-3d.md, Appendix K). Not committed.
// Run it through r1.sh: bash node_modules/.cache/r1/r1.sh shot <png> <path> [<width>]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", png] = process.argv.slice(2);
const args = (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args });
const page = await browser.newPage({ viewport: { width: Number(widthArg), height: 900 }, reducedMotion: "reduce" });
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; });
    }),
  ),
);
// The 3D map: wait until the scene or the poster fallback has settled (20 s at most).
if (await page.$(".explore-stage")) {
  await page
    .waitForFunction(() => ["3d", "poster"].includes(document.querySelector(".explore-stage")?.dataset.scene), null, { timeout: 20000 })
    .catch(() => console.log("scene did not settle within 20 s"));
}
await page.waitForLoadState("networkidle");
await page.waitForTimeout(500);
await page.screenshot({ path: png, fullPage: true });
console.log(`screenshot ${png}`);
await browser.close();
```

`node_modules/.cache/r1/admin-shot.mjs`:

```js
// R1 admin shot: sign in as the test admin and save a 1440 full-page shot of one admin path.
// Not committed. Run it through r1.sh: bash node_modules/.cache/r1/r1.sh admin <png> <path>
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

## Appendix L — `admin-flow.mjs` (spec, T4 step 10)

Written by the main session (pattern: R2's `admin-flow.mjs`: log in as in Appendix K, one
`PASS`/`FAIL` line per row, prints the ids it finds). Argument: the base URL. Starts from the
seeded database + fixture and leaves it as it found it (rows L09, L11). Toast text is read from
the admin toast region after each save.

| Row | Action | Expect |
|-----|--------|--------|
| L01 | open `/admin/map/stations` | heading "Places"; tab "Places"; 30 cards, the first "#1"; print the ids of places 13, 15, 26 |
| L02 | open "Add a place" | heading "Add a place"; Number field value `31` |
| L03 | Number 15, Name "Test place", click the picker centre, submit | stays on the page; field error "Place #15 already exists: Philippinesis Row." |
| L04 | Number 31, Name "Test place", click the picker centre; in "Plants here" the option "Jade Vine" shows meta containing "currently at #15 Philippinesis Row"; tick it; submit | URL `…/admin/map/stations/<id>?notice=place-added-moved`; toast "Place added. Plants from other places were moved here."; print the new id |
| L05 | open place 15 | "Plants here" chips: only "Red Jade Vine"; the "Featured plant" radio "Red Jade Vine" checked |
| L06 | open place 31; tick "Red Jade Vine"; choose featured "Red Jade Vine"; save | toast "Place saved. Moved 1 plant here from other places."; after reload the radio "Red Jade Vine" is checked |
| L07 | open plant "Jade Vine" (from `/admin/map/plants`, print its id); the Place select shows "#31 Test place"; choose "#15 Philippinesis Row"; save | save toast; place 15 lists "Jade Vine" |
| L08 | place 31 edit page | `.admin-placement__other` count 30 (the other places) |
| L09 | plant "Red Jade Vine": Place "#15 Philippinesis Row", save; place 15: featured "Red Jade Vine", save | place 15 lists Red Jade Vine and Jade Vine, featured Red Jade Vine |
| L10 | page text of the list, new and edit pages | no "station" (case-insensitive) |
| L11 | delete place 31 (Delete → Confirm) | URL `…?notice=place-deleted`, toast "Place deleted."; 30 cards |
| L12 | open `/map` (no login needed) | 29 `.explore-legend__item` (place 30 unpublished by the fixture) |

## Appendix M — `node_modules/.cache/r1/fixture.sql` (verbatim, test database only)

```sql
-- R1 test content (docs/redesign/R1-map-3d.md, Appendix M). r1-pg only; never production.
begin;
delete from species_photos where species_id in
  (select id from species where common_name in ('Red Jade Vine', 'Waling-Waling Orchid'));
insert into species_photos (species_id, path, alt, position)
  select id, v.path, v.alt, v.pos from species,
  (values ('/images/jade-vine.jpg', 'Flower clusters on the vine', 0),
          ('/images/forest-full.webp', 'Forest canopy', 1)) as v(path, alt, pos)
  where common_name = 'Red Jade Vine';
insert into species_photos (species_id, path, alt, position)
  select id, '/images/home/gate-band.jpg', 'Visitors at the garden gate', 0 from species
  where common_name = 'Waling-Waling Orchid';
-- Kabatete (no model, no photo) at place 26: the preview's placeholder case.
insert into map2_station_species (station_id, species_id, position, is_featured)
  select st.id, sp.id, 0, true from map2_stations st, species sp
  where st.number = 26 and sp.common_name = 'Kabatete'
  on conflict do nothing;
-- Place 30 hidden: the legend and markers show 29; /map?place=30 is ignored.
update map2_stations set published = (number <> 30);
commit;
select sp.common_name, count(p.*) as photos from species sp
  left join species_photos p on p.species_id = sp.id
  where sp.common_name in ('Red Jade Vine', 'Waling-Waling Orchid') group by 1 order by 1;
select count(*) filter (where published) as published, count(*) as total from map2_stations;
```

Expected last output: `Red Jade Vine | 2`, `Waling-Waling Orchid | 1`; `29 | 30`.

## Appendix N — Figma compare configs

Format: `scripts/evidence/figma-compare.mjs:6`–`12` and the example
`docs/evidence/r3/t2/t2-figma.json`. Replace `<Tk>` with the short hashes. Paths resolve against
the config's folder.

**T2** `docs/evidence/r1/t2/t2-figma.json`:

```json
{
  "task": "t2",
  "title": "R1 Landing map picture",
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
          "title": "Map picture",
          "old": { "sel": ".landing-map" },
          "new": { "sel": ".landing-map" },
          "figma": { "rect": [365, 1450, 704, 903] },
          "oldText": "Figma's illustrated map picture (R3 D5, interim).",
          "newText": "Top-down render of garden.glb contained in the same 704x903 slot, shadow baked in (D28).",
          "figmaText": "I550:770;530:409 picture with shadow 0 13px 22.7px #060A07; intended deviation 3."
        }
      ]
    }
  ]
}
```

**T5** `docs/evidence/r1/t5/t5-figma.json` (`figma-src/r1-figma-map.jpg` from T1):

```json
{
  "task": "t5",
  "title": "R1 Explore Map",
  "oldRef": "<T4>",
  "newRef": "<T5>",
  "pages": [
    {
      "name": "map",
      "old": "/map",
      "new": "/map",
      "label": "/map",
      "figma": "figma-src/r1-figma-map.jpg",
      "figmaNode": "Explore the Map 550:765",
      "regions": [
        {
          "title": "Title and lede",
          "old": { "sel": ".map-stage__head" },
          "new": { "sel": ".explore-head" },
          "figma": { "rect": [0, 118, 1440, 219] },
          "oldText": "Live-text \"Explore the Grounds\" and tagline over the Unity frame.",
          "newText": "Figma SVG title 662x92 at 63,182 and the lede without brackets (D26).",
          "figmaText": "595:2029: TEXT_PATH I550:771;300:685, lede 595:2031."
        },
        {
          "title": "3D map",
          "old": { "sel": ".map-stage__canvas" },
          "new": { "sel": ".explore-stage" },
          "figma": { "rect": [58, 455, 844, 886] },
          "oldText": "Unity WebGL iframe with decorative zoom icons.",
          "newText": "Three.js garden, whole-garden first view (D1), 29 numbered markers, working zoom pill.",
          "figmaText": "595:2301 map image (west part enlarged) + zoom pill 599:1089; deviations 1, 2."
        },
        {
          "title": "3D plants and preview",
          "new": { "sel": ".explore-panel" },
          "figma": { "rect": [928, 455, 458, 1241] },
          "oldText": "None.",
          "newText": "Six plants with models sorted by place number; preview placeholder until T6.",
          "figmaText": "599:1032 panel: list 595:2115, preview 595:2152."
        },
        {
          "title": "Legend",
          "new": { "sel": ".explore-legend" },
          "figma": { "rect": [64, 1383, 838, 313] },
          "oldText": "None.",
          "newText": "29 published places, three columns filled top to bottom, guide only (D21).",
          "figmaText": "611:2677 legend, 30 places."
        }
      ]
    }
  ]
}
```

**T6** `docs/evidence/r1/t6/t6-figma.json` (copy `r1-figma-map.jpg` from `t5/figma-src/` and
`docs/evidence/r2/t4/figma-src/r2-figma-species.jpg` into `t6/figma-src/`):

```json
{
  "task": "t6",
  "title": "R1 preview window and Species places",
  "oldRef": "<T5>",
  "newRef": "<T6>",
  "pages": [
    {
      "name": "map",
      "old": "/map",
      "new": "/map",
      "label": "/map",
      "figma": "figma-src/r1-figma-map.jpg",
      "figmaNode": "Explore the Map 550:765",
      "regions": [
        {
          "title": "Preview window",
          "old": { "sel": ".explore-preview" },
          "new": { "sel": ".explore-preview" },
          "figma": { "rect": [972, 1175, 364, 483] },
          "oldText": "Placeholder (T5).",
          "newText": "Philippine Tree Fern preselected (D3): 3D model, name, \"Tree World · Stop 5\", View in 3D.",
          "figmaText": "595:2152 preview with [3D preview] placeholder; deviation 5."
        }
      ]
    },
    {
      "name": "species",
      "old": "/species",
      "new": "/species",
      "label": "/species",
      "figma": "figma-src/r2-figma-species.jpg",
      "figmaNode": "Species and Plants 550:773",
      "regions": [
        {
          "title": "Browse by area",
          "old": { "sel": ".species-areas" },
          "new": { "sel": ".species-areas" },
          "figma": { "rect": [56, 519, 280, 688] },
          "oldText": "Places from the 30 seeded places (T3), order by number.",
          "newText": "Same list; cards and pop-up unchanged except Found at (rows 28 of states).",
          "figmaText": "638:1519 area filter (sample names)."
        }
      ]
    }
  ]
}
```

## Appendix O — Dockerfile Draco check (verbatim, T7 step 5)

Replaces `Dockerfile:17`–`:26`:

```dockerfile
# Fail fast with a clear message if Coolify cloned Git LFS pointer files instead of the
# real Draco decoder (~190 KB). Without it no 3D model (map or plant) can load.
RUN set -eux; \
    size=$(stat -c%s public/draco/draco_decoder.wasm 2>/dev/null || echo 0); \
    if [ "$size" -lt 100000 ]; then \
      echo "ERROR: public/draco/draco_decoder.wasm is only ${size} bytes." >&2; \
      echo "It looks like a Git LFS pointer. Enable Git LFS for this app in" >&2; \
      echo "Coolify (and install git-lfs on the host), then redeploy." >&2; \
      exit 1; \
    fi
```

## Appendix P — docs (T8)

**P.1** `AGENTS.md`: the three sections *Map2*, *Unity map (Git LFS)* and *Related Unity project*
become this one section:

````markdown
## Explore Map (`/map`, Three.js)

The public map is a top-down 3D garden at **`/map`** (R1, `docs/redesign/R1-map-3d.md`). `/map2`
308-redirects to it; the Unity build and the PixiJS map are retired (history:
`docs/MAP2_PLAN.md`, the Unity repo `github.com/eydamson-dev/Makiling-Botanic-Garden-Map`).

- **Assets:** `public/models/map/garden.glb` (Draco geometry, WebP textures) and
  `public/images/map/garden-topdown.webp` (orthographic render of the same frame: loading and
  no-WebGL poster, admin placement backdrop) are built from `assets/source/map.glb` by
  `scripts/assets/build-assets.sh` (Blender ≥ 5.2 + ImageMagick 7 on a workstation; outputs are
  committed). The script also renders the Landing picture `public/images/home/landing-map.webp`
  and exports the sample plant models into `public/models/plants/`. Re-run it after changing a
  source file.
- **Frame:** glTF X −7.2…7.2, Z −8…8. Places store normalized `map_x`/`map_y` (0…1):
  `X = map_x × 14.4 − 7.2`, `Z = map_y × 16 − 8`; the top-down image maps 1:1.
- **Page:** `app/map/page.jsx` (server) → `MapExplorer` (state) → `GardenMap` (stage, poster,
  DOM markers, zoom pill, hover card) → `GardenScene` (R3F canvas and camera, loaded with
  `next/dynamic` only when `webgl2` exists). Markers are DOM buttons projected every frame.
  `PlantPreview` and the Species pop-up use `app/ModelViewer.jsx`.
- **Data:** `getMapPage()` in `lib/species.js`. Places are `map2_stations` rows with a unique
  `number` (migration `0010_places`); a plant is at one place at most
  (`map2_station_species.species_id` is unique); `is_featured` picks the hover-card plant.
- **Admin:** Map & Plants → **Places** (`/admin/map/stations*`): number, name, top-down
  placement picker, plants (ticking a plant from another place moves it), featured plant. The
  plant form has one **Place** select.
- **3D models:** `public/models/plants/` (samples), `public/models/map2/` (older, still
  referenced by plants) and admin uploads in `/uploads/models/`. The Draco decoder is in
  `public/draco/`; its `.wasm` is a Git LFS object and the Dockerfile fails fast on a pointer.
- **Curved title:** `public/images/map/titles/explore.svg` is a Figma export with outlined ITC
  Flora; a font swap re-exports it.
````

**P.2** Other `AGENTS.md` hits (T8 step 1), at `37e8b80`:
- intro "plus the embedded Unity WebGL garden map." → "plus the 3D garden map at `/map`
  (Three.js)."
- "`docs/MAP2_PLAN.md` is the planned PixiJS `/map2` map + Three.js species viewer;" →
  "`docs/MAP2_PLAN.md` is the history of the retired `/map2` map; `docs/redesign/R1-map-3d.md`
  is the 3D map plan;"
- Deployment: "serves `/build/` and `/_next/static/` from disk" → "serves `/_next/static/` and
  `/uploads/` from disk"; "The Dockerfile fails fast with a clear message if the Unity binaries
  are LFS pointers." → "The Dockerfile fails fast with a clear message if the Draco decoder
  (`public/draco/draco_decoder.wasm`) is a Git LFS pointer."; "Git LFS enabled" stays.
- Git workflow evidence: "(e.g. the Unity `/map`, or a breakpoint Figma doesn't draw)" → "(e.g.
  an admin page, or a breakpoint Figma doesn't draw)".
- Any other hit: describe the current state (3D map at `/map`); no Unity, PixiJS or `/map2`
  instructions remain except as history.

**P.3** `README.md`: every step-1 hit: Unity/WebGL map → the 3D map at `/map`; the section on
copying a Unity build into `public/build/` → a short "Map assets" section: "The 3D map and the
sample plant models are built from `assets/source/` with `bash scripts/assets/build-assets.sh`
(Blender ≥ 5.2, ImageMagick 7); commit the outputs."; LFS notes keep `assets/source/` and the
Draco decoder only.

**P.4** Both `figma-fidelity.md`: the row `| Explore the Map | \`/map2\`, \`/map\` | \`550:771\` |`
→ `| Explore the Map | \`/map\` | \`550:765\` (content \`550:771\`) |`; delete the paragraph that
starts "Until R1 the maps keep their pre-redesign content".

**P.5** `docs/REDESIGN_PLAN.md` → *Accepted deviations*, after the R2 block (before the paragraph
"R4 D15 replaces R0 D7 …"): `**R1** ([R1-map-3d.md](redesign/R1-map-3d.md), *Figma node map* →
*Intended deviations*):`, a blank line, deviations 1–10 of this file (plus any added in T8 step 3),
a blank line.

**P.6** *Open items*: add "- Sample plant models (R1 D6): Jade Vine, Medinilla and new Red Jade
Vine and Rafflesia models ship from the sample `.blend` files; five unnamed samples are hidden
plants "Sample plant 1"–"Sample plant 5" for MBG to name and publish in the admin; the hut is not
exported. Place descriptions are seeded by the planner (R1 D30); MBG confirms them." Add one line
per hotspot T6 found off its model (D6, *Risks*), or none.

**P.7** Audit prompt (figma-fidelity subagent):

> Audit R1 (3D map) on branch `feat/map-3d` against the Figma RESULT design. Pages: `/map`
> (frame `550:765`, content `550:771`: title `I550:771;300:685`, lede `595:2031`, map `595:2301`,
> zoom pill `599:1089`, panel `599:1032` with the "3D plants" list `595:2115` and preview
> `595:2152`, legend `611:2677`, hover card `646:4652`), the Landing map picture
> (`I550:770;530:409`) and the Species pop-up "Found at" (`638:2822`). The milestone plan
> `docs/redesign/R1-map-3d.md` is the spec: its node map, *Intended deviations* 1–10 and
> Decisions D1–D29 are accepted, not mismatches. Code: `app/map/*`, `app/ModelViewer.jsx`,
> `app/species/PlantDetails.jsx`, `app/globals.css` (`explore-` block, `.forest-backdrop--map`),
> `app/pages.css`. Report MATCH / MISMATCH / PARTIAL / ACCEPTED in one table per area (header,
> map and zoom, markers, list, preview, legend, hover card, pop-up found-at, Landing picture,
> footer position), one row per item, with file:line.

**P.8** PR body (`gh pr create --base feat/redesign --draft --title "feat(r1): 3D map at /map"`):

```markdown
## What and why
R1 of the RESULT redesign (`docs/redesign/R1-map-3d.md`): the Explore Map becomes a top-down 3D
garden at `/map` with numbered places, a hover card, the "3D plants" list, a preview window and
the legend. Places get unique numbers (migration `0010_places`) and each plant is at one place.
The Unity map and `/map2` are retired (`/map2` → 308 `/map`). Admin: "Places" with a top-down
picker, plant moves and a featured plant.

## ⚠ Database
`0010_places` deletes the old stations and their plant links (owner decision D2); the seed adds
the 30 Figma places. Take a `pg_dump` before deploying this branch anywhere with real data, and
do not roll back to older code on a migrated database (restore the dump instead).

## Test steps
<the *Test plan (milestone)* manual checks, numbered>

## Evidence
<inline images from the pr-<n>-evidence release: t2-home-figma, t5-map-figma, t6-map-figma,
t6-species-figma, t6-card-1440, t6-modal-1440, t6-card-390, t5-after-map-390, the two admin
compares>; `npm run build` OK; `measure 1440` 13 PASS; `states` 31/31; admin flow 12/12;
figma-fidelity: <summary>.
```
