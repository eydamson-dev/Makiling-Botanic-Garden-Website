# C1 T2 — plant profiles, places 1–15

Before: `d8cf2e8` (T1: entries were stubs or one-line placeholders). After: this commit.
24 plants at places 1–15 (Appendix A), every one with all 8 text fields filled
(family, origin, status_tag, conservation_status, description, uses, trivia, references).
"Fields" counts the 8 fields that are not empty.

| Place | Plant | Scientific name | Status tag | Fields | Sources (References) |
|---|---|---|---|---|---|
| 1 | ★ Doña Aurora | *Mussaenda philippica* | — → ENDEMIC | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 2 | ★ Kamuning | *Murraya paniculata* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 3 | ★ Ilang-ilang | *Cananga odorata* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 4 | ★ Bird's-nest Fern | *Asplenium nidus* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 5 | ★ Narra | *Pterocarpus indicus* | NATIVE → ENDANGERED | 2/8 → 8/8 | powo.science.kew.org, iucnredlist.org, stuartxchange.org |
| 5 | Kalumpang | *Sterculia foetida* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 6 | ★ Banaba | *Lagerstroemia speciosa* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 7 | ★ Waling-Waling Orchid | *Vanda sanderiana* | ENDANGERED → ENDEMIC | 2/8 → 8/8 | powo.science.kew.org, stuartxchange.org, philippineplants.org |
| 7 | Red Jade Vine | *Mucuna bennettii* | INTRODUCED → INTRODUCED | 4/8 → 8/8 | powo.science.kew.org, nparks.gov.sg, en.wikipedia.org |
| 8 | ★ Jade Vine | *Strongylodon macrobotrys* | VULNERABLE → ENDEMIC | 2/8 → 8/8 | powo.science.kew.org, philippineplants.org, en.wikipedia.org |
| 8 | Philippine Ground Orchid | *Spathoglottis plicata* | NATIVE → NATIVE | 2/8 → 8/8 | powo.science.kew.org, philippineplants.org, en.wikipedia.org |
| 9 | ★ Philippine Dutchman's Pipe | *Aristolochia tagala* → *Aristolochia acuminata* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 9 | Kapal-kapal | *Calotropis gigantea* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 10 | ★ Santol | *Sandoricum koetjape* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 10 | Lanzones | *Lansium parasiticum* → *Lansium domesticum* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 11 | ★ Lagundi | *Vitex negundo* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 11 | Sambong | *Blumea balsamifera* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 11 | Akapulko | *Senna alata* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 12 | ★ Dao | *Dracontomelon dao* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 13 | ★ Medinilla | *Medinilla magnifica* | ENDEMIC → ENDEMIC | 2/8 → 8/8 | powo.science.kew.org, philippineplants.org, en.wikipedia.org |
| 14 | ★ Sampaguita | *Jasminum sambac* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 14 | Santan | *Ixora coccinea* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 15 | ★ Kamagong | *Diospyros blancoi* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 15 | Philippine Teak | *Tectona philippinensis* | — → ENDANGERED | 0/8 → 8/8 | philippineplants.org, uses.plantnet-project.org, theatercomplex.upd.edu.ph |

## Checks

- `db/content-defaults.mjs` loads (T1 self-check passes); a rule check over places 1–15 reports
  every field filled, 3 uses of ≤ 12 words, 1–3 references, 3–4 description sentences, origin in
  the Appendix B format (≤ 6 words of range), categories from `SPECIES_CATEGORIES`.
- Test DB (`postgres:17-alpine` on :5433): `db:migrate`, `db:reset-content -- --yes`, `db:seed` →
  `seeded 53 plants, 0 photos`, `seeded 30 places`.
- `npm run build` passes.
- `/species` on the build (port 3001, test DB): the pop-ups for Doña Aurora, Lanzones and Philippine
  Teak show Family / Origin / Status, the status pill, and the sections *About the plant*,
  *Uses and importance*, *Did you know?* and *References*. Screenshots: `t2-modal-*-1440.jpg`
  (the trivia and references sit below the fold of the scrolling column).

## How the facts were sourced

- **POWO** sits behind a Cloudflare challenge for scripts. Its data (WCVP: accepted name, family,
  native/introduced range) was read through GBIF's WCVP checklist
  (`api.gbif.org`, dataset `f382f0ce-…`), whose records link the POWO page cited in References.
- **IUCN** categories were read from GBIF's IUCN Red List mirror
  (`/species/{key}/iucnRedListCategory`). Where they overlap, Wikipedia's IUCN citations agree.
  "Not assessed" means that mirror has no assessment.
- **Stuart Xchange** pages (22 of the 24) and **Co's Digital Flora** family pages for
  description, local names, uses and Philippine distribution; **Wikipedia** only alongside those.
- Outside the Appendix B list, used where it had nothing: **NParks Flora & Fauna Web**
  (Red Jade Vine), **PROSEA** and **UP Diliman's Washington SyCip garden** page (Philippine Teak).
- All texts were written in our own words. Medicinal uses are phrased as traditional uses.

## Changes the owner should know about

- **Names (Appendix A synonym rule):** *Aristolochia tagala* → *Aristolochia acuminata* (POWO
  synonym; old name kept in the trivia). *Lansium parasiticum* → *Lansium domesticum*: in POWO
  *L. parasiticum* is a synonym of *Epicharis parasitica* (yellow mahogany, a different tree), so it
  was misapplied to lanzones. The accepted name for lanzones is *Lansium domesticum*.
- **Status pills (Appendix B):** Jade Vine VULNERABLE → ENDEMIC and Waling-Waling ENDANGERED →
  ENDEMIC, because the IUCN Red List has no current assessment of either. The Philippine national
  list (DAO 2017-11, via Co's) rates Jade Vine Endangered and Waling-Waling and Medinilla Critically
  Endangered; the descriptions say so.
- **Introduced, per POWO:** Lagundi, Kapal-kapal, Akapulko, Sampaguita, Santan (status INTRODUCED,
  no *Native* category).
- **Medicinal category:** Appendix B tags a plant *Medicinal* when Stuart Xchange lists a medicinal
  use, which covers most plants here (17 of 24). One deviation: the Dutchman's Pipe is **not**
  tagged Medicinal, because *Aristolochia* plants contain kidney-damaging aristolochic acid
  (Stuart Xchange); its uses line says so.
- **Red Jade Vine (3D):** the unsourced pergola sentence and `bloom_season: "Year-round"` were
  removed; the two hotspot texts were rewritten to sourced facts (positions unchanged).
  Conservation status spelled `Least Concern`.
- **Medinilla and Jade Vine (3D):** descriptions rewritten; models and hotspots unchanged.

## For T4 (photos)

Search Commons by the new scientific names first, then the old ones as a fallback
(*Aristolochia tagala*, *Lansium domesticum* / *L. parasiticum*).
