# C1 — Plant content seed and production preview

Status: **approved by the owner (2026-12-07)**; building T1–T6.

## Header

- **Delivers:** a full default content set (48 plants with profiles and free-licence photos, one or
  more plants at each of the 30 places, one featured plant per place) in the default seed, a
  `db:reset-content` script, and production running `feat/redesign` on a clean database seeded with
  that content.
- **Depends on:** R0–R5 and R1, all merged into `feat/redesign` (R1 as `ff078b7`).
- **Branch:** `feat/content-seed`, cut from `origin/feat/redesign` at `6dbb69a`. **PR target:**
  `feat/redesign`. All `file:line` references below are at `6dbb69a`.
- **Not a Figma milestone:** the Figma plant cards and pop-up are placeholders
  (`[Plant name]`, `[photo here]`), so there is no layout to match and no figma-fidelity audit
  beyond checking that nothing visual changed in code (T5).

## How to follow this plan (build session rules)

1. **One session per task**, on the model in the task's **Model** line. Read `AGENTS.md`, the vault
   project note's Traps and Handoff, this file's *How to follow*, *Quick reference* and *Progress*,
   and only the task's **Read:** line.
2. Grunt (`grunt` agent) takes batches of mechanical steps (downloads, conversions, greps, runs with
   long output). A single quick command runs inline.
3. Each task ends with its done commit (Progress row `[x]`), the evidence named in the task, and an
   update to the vault Handoff's next step.
4. **Never touch production before T6**, and in T6 only after the owner says "go" in that session.
5. Plant facts are written in our own words from the sources the plant's References list. No
   sentence is copied from a source. A fact no source supports is left out.

## Quick reference

- Throwaway test DB: `docker run --rm -d --name mbg-c1 -p 127.0.0.1:5433:5432 -e POSTGRES_PASSWORD=pw postgres:17-alpine`;
  `DATABASE_URL=postgres://postgres:pw@127.0.0.1:5433/postgres`. Port 5432 is another project's.
- Fresh content: `npm run db:migrate && npm run db:reset-content -- --yes && npm run db:seed`.
- Production DB: container `flkn3rb91xsly38azjox7rju` (user/db `mbg`) on the Coolify host;
  `ssh -i ~/.ssh/id_homelab root@192.168.0.125 'docker exec flkn3rb91xsly38azjox7rju psql -U mbg -d mbg …'`.
  The app container name changes per deploy (`h8nc00illlc0twufjfgve7cn-<timestamp>`).
- Coolify app `h8nc00illlc0twufjfgve7cn`, CLI context `coolify`.
- Production now (read 2026-12-07): migrations `0001`–`0007`; 10 species, 5 stations, 13 FAQs,
  5 inquiries, 1 user, 21 sessions; settings include a real `booking_url`.

## Progress

| Task | Done | Model | Start prompt |
|------|------|-------|--------------|
| T1 Seed structure + reset script | [x] | Opus · high | `Build C1 T1 from docs/redesign/C1-content-seed.md on feat/content-seed.` |
| T2 Plant texts, places 1–15 | [x] | Opus · high | `Build C1 T2 from docs/redesign/C1-content-seed.md on feat/content-seed.` |
| T3 Plant texts, places 16–30 | [x] | Opus · high | `Build C1 T3 from docs/redesign/C1-content-seed.md on feat/content-seed.` |
| T4 Plant photos | [x] | Sonnet | `Build C1 T4 from docs/redesign/C1-content-seed.md on feat/content-seed.` |
| T5 Docs, evidence, PR | [x] In PR #29 | Sonnet | `Build C1 T5 from docs/redesign/C1-content-seed.md on feat/content-seed.` |
| T6 Production rollout (after the PR is merged) | [ ] | Sonnet | `Run C1 T6 from docs/redesign/C1-content-seed.md (production rollout).` |

## Decisions

Owner answers, 2026-12-07 ("go with your recommendations" covers D1, D4, D6, D7):

| # | Decision | Reason / source |
|---|----------|-----------------|
| D1 | **Deploy `feat/redesign` to production now** as the owner-requested preview (REDESIGN_PLAN *Production deploys*). Coolify's `git_branch` becomes `feat/redesign` until Ship, which sets it back to `main`. Downtime is accepted. | Owner, 2026-12-07. The new data needs the new schema, and the new schema breaks the old code (`0008` drops `inquiries`, `0010` makes `number` required). |
| D2 | **No backup** of the production database. | Owner, 2026-12-07: no real data yet. |
| D3 | **Clean slate:** empty every content table (Appendix C). Keep `users`, `sessions` and `site_settings`. Production uploads are ignored; rows pointing at them go with the wipe. | Owner, 2026-12-07. |
| D4 | **Keep production's `site_settings`** (booking URL, hours, phone). Migration `0008` only rewrites values still at their old placeholders, and the seed inserts with `on conflict do nothing`, so none of production's values change. | Owner, 2026-12-07; `db/migrations.mjs:271-288`, `scripts/seed.mjs:35-39`. |
| D5 | **Content:** the 48 plants of Appendix A at the places it gives; every place has at least one plant and exactly one featured plant. Fields per plant: common and scientific name, family, origin, `status_tag`, `conservation_status`, categories, description (3–4 sentences), uses (3 lines), trivia (1–2 sentences), references (1–3 source URLs, then photo credits). Rules in Appendix B. | Owner chose "real content, Figma images and online sources", 2026-12-07. |
| D6 | **Photos from Wikimedia Commons**, licences CC0, public domain, CC BY or CC BY-SA only. 1–3 per plant (aim for 2). Credit line per photo at the end of the plant's References: `Photo: <author>, <licence short name>, Wikimedia Commons — <file page URL>`. | Owner, 2026-12-07. Figma has no usable plant photo: cards and pop-up are placeholders; the Landing band (`public/images/home/plant-band.webp`) is an *Ochna* behind a white mask. |
| D7 | **Content lives in the default seed** (`db/content-defaults.mjs`, `scripts/seed.mjs`), so every fresh database gets it. | Owner, 2026-12-07. |
| D8 | **One list `DEFAULT_PLANTS`** replaces `DEFAULT_SPECIES` and `DEFAULT_MAP2_SPECIES`. Each entry carries `place` (number or `null`), `featured` (boolean) and `photos` (`[{ src, alt, credit }]`). `DEFAULT_PLACE_PLANTS` stays exported, derived from it. | One source for seed and fallback; the old two lists overlap (Jade Vine and Rafflesia appear in both). |
| D9 | **Plants are seeded only when `species` is empty** (as `DEFAULT_SPECIES` was). Was: the 3D plants were upserted on every container start, which re-creates a plant MBG deleted. Photos are inserted with their plant. | Admin edits must stick ("the seed is only a starting point"). |
| D10 | **`npm run db:reset-content -- --yes`** (`scripts/reset-content.mjs`, new) runs the Appendix C SQL. Without `--yes` it prints what it would empty and exits 1. Production's wipe in T6 runs the same SQL through `psql`, because the running old container does not have the script. | Same wipe for every database; refuses by default. |
| D11 | **Fixes to existing seed data:** Kabatete is dropped (no species identified; scientific name was "Woody vine"); Philippine Ground Orchid = *Spathoglottis plicata*; Philippine Tree Fern = *Cyathea contaminans*; Red Jade Vine (*Mucuna bennettii*) is **introduced from New Guinea**, not native. Model paths and hotspots of the 3D plants are kept. | Placeholders and a factual error in the current seed. |
| D12 | **Sample plants 1–5** stay hidden and unplaced, unchanged. FAQs stay the 5 seeded ones. | Out of scope; MBG names them. |
| D13 | Photos ship in the repo as **`public/images/plants/<slug>-<n>.webp`**, longest side 1600 px, WebP quality 78, metadata stripped. Not LFS (`.gitattributes` covers only `*.wasm`, `*.br`, `*.gz`, `assets/source/**`). Slug = the plant's common name, lowercase, ASCII, hyphens. | They must exist on every fresh install, independent of the uploads volume. |

No departure from `docs/REDESIGN_PLAN.md` Decisions: *Place and plant content* stays managed by MBG
in the admin; the preview deploy is the case *Production deploys* allows. T5 adds a Ship checklist
item: "Coolify `git_branch` set back to `main`".

## Scope

In: Appendix A plants, their texts and photos; seed restructure; reset script; fallback data in
`lib/species.js`; production wipe, branch switch, deploy and check.

Out: code or layout changes to any page; admin changes; place names, numbers and positions (kept
from R1); new 3D models; FAQ text; the ITC Flora licence; deleting production's upload files.

## Routes and redirects

None.

## Data, migrations and seed

| Change | Where |
|--------|-------|
| No migration. | — |
| `DEFAULT_SPECIES` (`db/content-defaults.mjs:25-74`) and `DEFAULT_MAP2_SPECIES` (`:78-278`) → `DEFAULT_PLANTS`; `DEFAULT_PLACE_PLANTS` (`:500-508`) derived from it. | T1 |
| Seed species block (`scripts/seed.mjs:42-56`) and map2 upsert loop (`:58-125`) → one block: if `species` is empty, insert every `DEFAULT_PLANTS` entry with all fields (`family`, `origin`, `uses`, `trivia`, `plant_references` included), its hotspots and its photos (`species_photos`, `position` 0…). | T1 |
| Places block (`scripts/seed.mjs:127-166`) unchanged; it already links via `DEFAULT_PLACE_PLANTS`. | — |
| `plant_references` = the plant's `references` lines, then one credit line per photo. `uses` = lines joined with `\n`. | T1 |

## New dependencies and assets

- No npm package. Tools already on the workstation: ImageMagick 7 (`magick`, used by R1 T2), `curl`.
- Assets: about 96 WebP photos (~100 KB each, ~10 MB) in `public/images/plants/`.
- Outside service: the Wikimedia Commons API (`https://commons.wikimedia.org/w/api.php`), read-only,
  with a generic User-Agent (`mbg-content-seed/1.0`), no personal data.

## Files

| File | Task | Change |
|------|------|--------|
| `db/content-defaults.mjs` | T1, T2, T3, T4 | `DEFAULT_PLANTS` (D8); texts; photos |
| `scripts/seed.mjs` | T1 | plant block (D9) |
| `scripts/reset-content.mjs` **new** | T1 | D10 |
| `package.json` | T1 | `"db:reset-content": "node scripts/reset-content.mjs"` after `db:seed` (`:12`) |
| `lib/species.js` | T1 | imports (`:3-8`) and `getDefaultSpeciesPage()` (`:61-107`): read `DEFAULT_PLANTS`, pass `photos` (`[{ src, alt }]`) instead of `[]` (`:74`) |
| `scripts/assets/fetch-plant-photos.mjs` **new** | T4 | Commons search, licence filter, download list (Appendix D) |
| `public/images/plants/*.webp` **new** | T4 | photos |
| `docs/redesign/C1-content-seed.md`, `docs/REDESIGN_PLAN.md`, `AGENTS.md`, `README.md` | T5 | docs |
| `docs/evidence/c1/t<k>/` **new** | T1–T6 | evidence |

## Tasks

### T1 — Seed structure and reset script

**Model:** Opus · high. **Read:** *Decisions*, *Data, migrations and seed*, *Files*, Appendix C,
`db/content-defaults.mjs`, `scripts/seed.mjs`, `lib/species.js:1-110`.
**Grunt:** start the test DB, run the migrate/reset/seed cycle twice and report the outputs and
row counts.

1. In `db/content-defaults.mjs`, replace `DEFAULT_SPECIES` and `DEFAULT_MAP2_SPECIES` with
   `DEFAULT_PLANTS`. Move every existing entry into it once (Jade Vine and Rafflesia from the 3D
   list, which has the model), apply D11, drop Kabatete, and add `place`/`featured` from Appendix A
   and `photos: []`. Add the remaining Appendix A plants as stubs: `common_name`,
   `scientific_name`, `place`, `featured`, `published: true`, `photos: []`, other fields empty
   (`""` / `[]`). Keep the 5 sample plants with `place: null, featured: false`.
2. Export `DEFAULT_PLACE_PLANTS = DEFAULT_PLANTS.filter((p) => p.place).map((p) => ({ plant: p.common_name, place: p.place, featured: p.featured === true }))`.
3. Add a self-check at the bottom of the module that throws on load if: a place number is not in
   `DEFAULT_PLACES`; a place has 0 or ≥ 2 featured plants; two plants share a `common_name`.
4. `scripts/seed.mjs`: replace `:42-125` with the D9 block (fields from *Data*). Keep the places
   block and the admin block unchanged. Log `seeded <n> plants, <m> photos`.
5. `scripts/reset-content.mjs` (D10) with Appendix C's SQL in one transaction; `package.json`
   script.
6. `lib/species.js`: import `DEFAULT_PLANTS`; the fallback uses it and its photos.
7. Test: fresh DB → migrate → seed → counts (`species` 53, places 30, links 48, featured 30).
   Seed again: no change. `db:reset-content` without `--yes` exits 1 and changes nothing; with
   `--yes` then seed: same counts. `npm run build` passes. `DATABASE_URL=` unset `npm run dev`:
   `/species` renders the fallback list.
8. **Evidence:** `docs/evidence/c1/t1/t1-seed-compare.md`: seed output and counts at `6dbb69a`
   vs this commit (no page changes yet).
9. Commit `feat(seed): one plant list, plant seed only on an empty table, reset script`.

### T2 — Plant texts, places 1–15

**Model:** Opus · high. **Read:** *Decisions* (D5, D11), Appendix A (places 1–15), Appendix B,
the T1 entry format in `db/content-defaults.mjs`.
**Grunt:** none for writing; it can fetch source pages in batches (web-fetch agent for pages).

1. For each plant at places 1–15 (Appendix A), research 2–3 sources (Appendix B order) and fill
   every text field by the Appendix B rules. Keep existing descriptions and hotspots of the 3D
   plants only where they are accurate.
2. Test: module loads (self-check passes); `npm run build`; reseed the test DB; open three
   pop-ups on `/species` and check every section shows.
3. **Evidence:** `docs/evidence/c1/t2/t2-content-compare.md`: table of the plants with filled
   fields (before: empty / placeholder; after: filled) and their sources.
4. Commit `content(seed): plant profiles, places 1–15`.

### T3 — Plant texts, places 16–30

Same as T2 for places 16–30. **Model:** Opus · high. **Read:** as T2 with Appendix A places
16–30. Evidence `docs/evidence/c1/t3/t3-content-compare.md`. Commit
`content(seed): plant profiles, places 16–30`.

### T4 — Plant photos

**Model:** Sonnet. **Read:** D6, D13, Appendix A, Appendix D.
**Grunt:** run the fetch script, the conversions and the size report in batches.

1. Write `scripts/assets/fetch-plant-photos.mjs` (Appendix D). Run it for every Appendix A plant;
   it writes candidates and `node_modules/.cache/c1/photos.json` (file page, author, licence).
2. Pick 1–3 per plant, looking at each candidate: the plant is the subject, in focus, not a
   herbarium sheet or a drawing, no watermark. Prefer a habit photo first, then flower or fruit.
3. Convert (`magick in -auto-orient -resize '1600x1600>' -strip -quality 78 out.webp`) to
   `public/images/plants/<slug>-<n>.webp`; fill each plant's `photos` with `src`, `alt`
   (`<Common name>: <what it shows>`) and `credit`.
4. A plant with no acceptable free photo keeps `photos: []`; list it in the evidence.
5. Test: every `src` exists; total size reported; reseed; `/species` at 1440 and 390 shows covers;
   pop-up gallery steps through photos; the References section shows the credits.
6. **Evidence:** compare at this commit with two databases: serve the same build twice (`npm start`
   on :3011 with a DB seeded at `6dbb69a`, :3012 with one seeded at this commit) and run
   `node scripts/evidence/compare.mjs --old http://127.0.0.1:3011 --new http://127.0.0.1:3012 --out docs/evidence/c1/t4 --prefix t4 species=/species map=/map`
   (`compare.sh` cannot be used: it serves both commits on one database). Plus
   `t4-photos.md`: plants without photos, total size.
7. Commit `content(seed): plant photos from Wikimedia Commons`.

### T5 — Docs, evidence, PR

**Model:** Sonnet. **Read:** *Header*, *Decisions*, *Test plan*, `AGENTS.md` → *Git workflow*.

1. Docs: `AGENTS.md` *Commands* adds `db:reset-content`; *Server, database, admin* notes that
   plants are seeded only into an empty table and photos live in `public/images/plants/`.
   `README.md` same command. `docs/REDESIGN_PLAN.md`: tick the *C1* checklist items T1–T5 (the row,
   checklist and Ship item were added at approval) and add the Open item "plant content and photos
   seeded; MBG reviews them in the admin".
2. Screenshots at 1440: a pop-up with photos (`t5-modal-1440.jpg`), the map hover card
   (`t5-card-1440.jpg`).
3. figma-fidelity: not run on content; T5 confirms `git diff 6dbb69a -- app/` is empty and records
   that in `t5-audit.md`.
4. PR into `feat/redesign` with test steps, evidence inline (release assets
   `pr-<n>-evidence`), row *In PR #n*. Commit `docs(c1): docs and evidence [skip deploy]`.

### T6 — Production rollout (after the owner merges the PR)

**Model:** Sonnet. **Read:** *Quick reference*, D1–D4, D10, Appendix C, *Risks*.

1. Ask the owner for "go" in the session. Record production's counts and `_migrations` (read-only).
2. Wipe: run Appendix C's SQL through `psql` in the production DB container.
3. `coolify app update h8nc00illlc0twufjfgve7cn --git-branch feat/redesign`, then
   `npm run deploy` from `feat/redesign`. If the token cannot update the app, stop and give the
   owner the UI steps (Application → General → Git branch `feat/redesign` → Save → Deploy).
4. After the deploy: `_migrations` ends with `0010_places`; counts as T1 step 7 (species 53,
   places 30, links 48, featured 30); `site_settings` unchanged; admin login works;
   `/`, `/about`, `/map`, `/species`, `/faq` return 200 and show the content; a photo URL returns
   200.
5. **Evidence:** `docs/evidence/c1/t6/t6-production-compare.md` (before/after counts, migration
   list, HTTP checks) and 1440 screenshots of `/species` and `/map` on production. Commit on
   `feat/redesign` `docs(c1): production rollout [skip deploy]`; vault Handoff updated
   (production on `feat/redesign`; Ship sets the branch back to `main`).

## Test plan (milestone)

- Seed: counts, idempotence, reset refusal (T1).
- Content: every published plant has all text fields and ≥ 1 reference (T2, T3 self-check output).
- Photos: every `src` exists, licences only from the allowed list (T4 `photos.json` check).
- Pages at 1440 and 390: `/species` (cards, sidebar counts 1–3 per place, pop-up sections and
  gallery), `/map` (hover card per place, 3D plants list, preview), `/` (unchanged).
- `npm run build` passes (T1–T5). No code change under `app/` (T5).
- Production after T6 (T6 step 4).

## Risks

| Risk | Mitigation |
|------|-----------|
| Wrong botanical facts | Sources required per plant (Appendix B), facts without a source left out; MBG reviews in the admin (T5 Open item). |
| Plant placed where MBG does not grow it | Appendix A is representative; MBG moves plants in the admin. Stated in the PR. |
| Photo licence breach | Only CC0/PD/CC BY/CC BY-SA from the API's `extmetadata`; credit line per photo (T4). |
| Coolify token cannot change the branch | T6 step 3 fallback to the UI. |
| A later deploy from `main` (push) runs the old code on the migrated DB | Nothing is pushed to `main` until Ship; `.github/workflows/deploy.yml` deploys only on `main` pushes. Ship sets the branch back. |
| Seed restructure breaks the fallback | T1 step 7 checks `/species` without a database. |
| Repo grows by ~10 MB | Size capped in T4 (1600 px, q78); reported in evidence. |

## Traceability

| Item | Task | Evidence |
|------|------|----------|
| `DEFAULT_PLANTS`, seed on empty table, reset script | T1 | `t1-seed-compare.md`, build |
| Plant texts places 1–15 / 16–30 | T2 / T3 | `t2-…`, `t3-content-compare.md` |
| Photos with credits | T4 | `t4-species-compare.jpg`, `t4-map-compare.jpg`, `t4-photos.md` |
| Docs, PR | T5 | PR, `t5-audit.md`, screenshots |
| Production wiped, `feat/redesign` deployed, seeded | T6 | `t6-production-compare.md`, screenshots |

## Open questions

None blocking. MBG confirms plant locations and facts after the preview.

## Appendix A — plants and places

★ = featured. **3D** = keeps its existing model. Existing entries keep their common names.

| # | Place | Plants |
|---|-------|--------|
| 1 | Entrance / Ticket booth | ★ Doña Aurora (*Mussaenda philippica*) |
| 2 | MBG Offices | ★ Kamuning (*Murraya paniculata*) |
| 3 | Toyota Environment Education Theater | ★ Ilang-ilang (*Cananga odorata*) |
| 4 | Water Cascade / Location Map | ★ Bird's-nest Fern (*Asplenium nidus*) |
| 5 | Tree World | ★ Narra (*Pterocarpus indicus*); Kalumpang (*Sterculia foetida*) |
| 6 | MBG Circle | ★ Banaba (*Lagerstroemia speciosa*) |
| 7 | Pavillion | ★ Waling-Waling Orchid (*Vanda sanderiana*); Red Jade Vine (*Mucuna bennettii*) **3D** |
| 8 | Flora Filipiniana | ★ Jade Vine (*Strongylodon macrobotrys*) **3D**; Philippine Ground Orchid (*Spathoglottis plicata*) |
| 9 | Butterfly Garden | ★ Philippine Dutchman's Pipe (*Aristolochia tagala*); Kapal-kapal (*Calotropis gigantea*) |
| 10 | Fructus | ★ Santol (*Sandoricum koetjape*); Lanzones (*Lansium parasiticum*) |
| 11 | Flora Medica | ★ Lagundi (*Vitex negundo*); Sambong (*Blumea balsamifera*); Akapulko (*Senna alata*) |
| 12 | Viewing deck | ★ Dao (*Dracontomelon dao*) |
| 13 | Medinilla Garden | ★ Medinilla (*Medinilla magnifica*) **3D** |
| 14 | Hardin ni Maria | ★ Sampaguita (*Jasminum sambac*); Santan (*Ixora coccinea*) |
| 15 | Philippinesis Row | ★ Kamagong (*Diospyros blancoi*); Philippine Teak (*Tectona philippinensis*) |
| 16 | Zingiber Garden | ★ Torch Ginger (*Etlingera elatior*); Luya (*Zingiber officinale*) |
| 17 | Palmetum | ★ Pugahan (*Caryota cumingii*); Kaong (*Arenga pinnata*) |
| 18 | Dipterocarp Arboretum | ★ Apitong (*Dipterocarpus grandiflorus*); White Lauan (*Shorea contorta*) |
| 19 | Bambusetum | ★ Kawayan Tinik (*Bambusa blumeana*); Giant Bamboo (*Dendrocalamus asper*) |
| 20 | MBG Natural Forest | ★ Rafflesia manillana (*Rafflesia manillana*) **3D**; Tuai (*Bischofia javanica*) |
| 21 | MBG Nursery | ★ Vanilla Orchid (*Vanilla planifolia*) **3D** |
| 22 | Toyota Palm Garden | ★ Anahaw (*Saribus rotundifolius*); Buri (*Corypha utan*) |
| 23 | Myrtles | ★ Bagras (*Eucalyptus deglupta*); Duhat (*Syzygium cumini*) |
| 24 | Ficus and Breadfruits | ★ Balete (*Ficus balete*); Rimas (*Artocarpus altilis*); Antipolo (*Artocarpus blancoi*) |
| 25 | Molave Forest | ★ Molave (*Vitex parviflora*) |
| 26 | Birds of Mount Makiling | ★ Hauili (*Ficus septica*) |
| 27 | Mini falls | ★ Philippine Tree Fern (*Cyathea contaminans*) **3D** |
| 28 | Natural pool | ★ Biga (*Alocasia macrorrhizos*) |
| 29 | Boardwalk | ★ Palasan (*Calamus merrillii*) |
| 30 | MBG Cafe and Souvenir Shop | ★ Kapeng Barako (*Coffea liberica*) |

48 placed plants + 5 hidden samples = 53 species rows. Scientific names follow Plants of the World
Online (POWO) at build time; a name POWO treats as a synonym is replaced by the accepted name and
the old one goes in the trivia only when it is the well-known name.

## Appendix B — content rules

- **Sources, in this order:** POWO (`powo.science.kew.org`) for name, family, native range; IUCN Red
  List (`iucnredlist.org`) for status; Co's Digital Flora of the Philippines
  (`philippineplants.org`) and Stuart Xchange (`stuartxchange.org`) for local names and uses;
  Wikipedia only for an overview and only alongside one of the others. 1–3 URLs in References.
- **`family`:** accepted family, e.g. `Fabaceae`.
- **`origin`:** `Endemic to the Philippines` | `Native to <range, ≤ 6 words>` | `Introduced from <region>`.
- **`conservation_status`:** IUCN category in words (`Least Concern`, `Vulnerable`, `Endangered`,
  `Critically Endangered`, `Near Threatened`, `Data Deficient`), or `Not assessed`.
- **`status_tag`** (card pill, upper case): the IUCN category if Vulnerable or worse; else
  `ENDEMIC` if endemic; else `NATIVE` if native to the Philippines; else `INTRODUCED`.
- **`categories`** (from `SPECIES_CATEGORIES`): `Native` if native; `Endemic` if endemic;
  `Orchids` for Orchidaceae; `Vines` for climbers; `Medicinal` if Stuart Xchange or the DOH lists a
  medicinal use; `Endangered` if Vulnerable or worse.
- **`description`:** 3–4 sentences: appearance, size, habitat, where it grows in the garden
  ("At MBG you find it at <place>." is not used: the pop-up shows "Found at").
- **`uses`:** 3 lines, each ≤ 12 words. Medicinal uses written as traditional uses
  ("Leaves are used in traditional medicine for…"), never as advice.
- **`trivia`:** 1–2 sentences: name origin, record or cultural note.
- **Tone:** plain English for visitors; Filipino names in the common name where that is the
  name used in the garden.

## Appendix C — content wipe SQL

```sql
begin;
truncate table
  species_photos, map2_hotspots, map2_station_species, map2_stations, species,
  faqs,
  rental_photos, rentals, place_photos, nearby_places,
  bookings, blocked_dates, time_slots, booking_types
restart identity cascade;
commit;
```

`users`, `sessions`, `site_settings` and `_migrations` are not touched. `inquiries` is dropped by
`0008` (on production it still exists in T6 step 2 and is left for `0008`). T1 checks every table
name against `db/migrations.mjs` (`create table` lines 11–301) before running it.

## Appendix D — `scripts/assets/fetch-plant-photos.mjs` (spec)

- Input: scientific names from `DEFAULT_PLANTS` (published, placed).
- For each: `action=query&generator=search&gsrnamespace=6&gsrsearch=<scientific name>&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1600`.
- Keep files with `extmetadata.LicenseShortName` matching `CC0`, `Public domain`, `CC BY <v>` or
  `CC BY-SA <v>`, width ≥ 1000, MIME `image/jpeg` or `image/png`.
- Download the 1600-px thumbnail into `node_modules/.cache/c1/photos/<slug>/`; write
  `node_modules/.cache/c1/photos.json`: `{ slug, file, pageUrl, author (Artist, HTML stripped), licence }`.
- User-Agent `mbg-content-seed/1.0`; one request per second.
