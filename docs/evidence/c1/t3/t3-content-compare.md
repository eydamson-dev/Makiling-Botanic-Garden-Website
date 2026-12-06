# C1 T3 — plant profiles, places 16–30

Before: `9ab1dff` (T2: entries at places 16–30 were stubs or one-line placeholders). After: this
commit. 24 plants at places 16–30 (Appendix A), every one with all 8 text fields filled
(family, origin, status_tag, conservation_status, description, uses, trivia, references).
"Fields" counts the 8 fields that are not empty.

| Place | Plant | Scientific name | Status tag | Fields | Sources (References) |
|---|---|---|---|---|---|
| 16 | ★ Torch Ginger | *Etlingera elatior* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 16 | Luya | *Zingiber officinale* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 17 | ★ Pugahan | *Caryota cumingii* | — → ENDEMIC | 0/8 → 8/8 | philippineplants.org, uses.plantnet-project.org, en.wikipedia.org |
| 17 | Kaong | *Arenga pinnata* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 18 | ★ Apitong | *Dipterocarpus grandiflorus* | — → ENDANGERED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 18 | White Lauan | *Shorea contorta* → *Pentacme contorta* | — → ENDEMIC | 0/8 → 8/8 | powo.science.kew.org, philippineplants.org, stuartxchange.org |
| 19 | ★ Kawayan Tinik | *Bambusa blumeana* → *Bambusa spinosa* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 19 | Giant Bamboo | *Dendrocalamus asper* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, uses.plantnet-project.org, en.wikipedia.org |
| 20 | ★ Rafflesia manillana → Rafflesia | *Rafflesia manillana* → *Rafflesia lagascae* | RARE · PARASITIC → ENDEMIC | 3/8 → 8/8 | philippineplants.org, en.wikipedia.org |
| 20 | Tuai | *Bischofia javanica* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, philippineplants.org |
| 21 | ★ Vanilla Orchid | *Vanilla planifolia* | ORCHID · VINE → ENDANGERED | 3/8 → 8/8 | powo.science.kew.org, uses.plantnet-project.org, en.wikipedia.org |
| 22 | ★ Anahaw | *Saribus rotundifolius* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, philippineplants.org |
| 22 | Buri | *Corypha utan* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 23 | ★ Bagras | *Eucalyptus deglupta* | — → VULNERABLE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 23 | Duhat | *Syzygium cumini* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, philippineplants.org |
| 24 | ★ Balete | *Ficus balete* | — → ENDEMIC | 0/8 → 8/8 | powo.science.kew.org, philippineplants.org, en.wikipedia.org |
| 24 | Rimas | *Artocarpus altilis* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 24 | Antipolo | *Artocarpus blancoi* | — → ENDEMIC | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org, en.wikipedia.org |
| 25 | ★ Molave | *Vitex parviflora* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, philippineplants.org, en.wikipedia.org |
| 26 | ★ Hauili | *Ficus septica* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 27 | ★ Philippine Tree Fern | *Cyathea contaminans* → *Sphaeropteris glauca* | NATIVE → NATIVE | 3/8 → 8/8 | powo.science.kew.org, stuartxchange.org, philippineplants.org |
| 28 | ★ Biga | *Alocasia macrorrhizos* | — → NATIVE | 0/8 → 8/8 | powo.science.kew.org, stuartxchange.org |
| 29 | ★ Palasan | *Calamus merrillii* → *Calamus maximus* | — → ENDEMIC | 0/8 → 8/8 | powo.science.kew.org, uses.plantnet-project.org, philippineplants.org |
| 30 | ★ Kapeng Barako | *Coffea liberica* | — → INTRODUCED | 0/8 → 8/8 | powo.science.kew.org, uses.plantnet-project.org, en.wikipedia.org |

## Checks

- **Module self-check, now with the content rules** (T3 adds them; they run on every load):
  for all 48 published, placed plants: scientific name, family, status tag, description and
  trivia filled; origin in the Appendix B form (`Endemic to the Philippines` |
  `Native to <≤ 6 words>` | `Introduced from <≤ 6 words>`); conservation status one of the
  IUCN words or `Not assessed`; status tag in capitals; categories from `SPECIES_CATEGORIES`;
  exactly 3 uses of ≤ 12 words; 1–3 `https://` references. Passes. A separate count found every
  description at 3–4 sentences.
- Test DB (`postgres:17-alpine` on :5433): `db:migrate`, `db:reset-content -- --yes`, `db:seed` →
  `seeded 53 plants, 0 photos`, `seeded 30 places`; counts: species 53, places 30, links 48,
  featured 30, published plants with family + trivia + references 48.
- `npm run build` passes.
- `/species` on the build (port 3001, test DB): 48 cards. The pop-ups for Rafflesia, Palasan and
  Kapeng Barako show Family / Origin / Status, the status pill and the sections *About the plant*,
  *Uses and importance*, *Did you know?* and *References*. Screenshots: `t3-modal-*-1440.jpg`
  (trivia and references are below the fold of the scrolling column).

## How the facts were sourced

As in T2: **POWO** names, families and native ranges through GBIF's WCVP checklist (June 2026
release), whose records link the POWO page cited; **IUCN** categories from GBIF's IUCN Red List
mirror; **Stuart Xchange** (17 of the 24) and **Co's Digital Flora** family pages for
description, local names, uses and Philippine distribution; **Wikipedia** only alongside those.
Outside the Appendix B list, used where those had nothing: **PROSEA** on Pl@ntUse (Pugahan,
Giant Bamboo, Vanilla, Palasan, Kapeng Barako). All texts are in our own words; medicinal uses are
phrased as traditional uses.

## Changes the owner should know about

- **Rafflesia (3D):** the plant of Mount Makiling is ***Rafflesia lagascae***, not *R. manillana*.
  Co's lists *R. manillana* only from Samar; Wikipedia notes that before 2013 *R. lagascae* was often
  recorded as *R. manillana*; WCVP accepts *R. lagascae* with *R. panchoana* (described from
  Makiling) as its synonym. The scientific name is corrected and the **common name changes from
  "Rafflesia manillana" to "Rafflesia"**, because the old one was the wrong species' name. Its
  flower is 11–24 cm, so the hotspot "can span nearly a metre" was wrong: both hotspot texts are
  rewritten and the second label "Spotted petals" (no source) becomes "Host vine" (positions
  unchanged). Unsourced `bloom_season: "Rainy season"` removed. Pill ENDEMIC: no IUCN assessment
  (the national list rates it Vulnerable; the description says so).
- **Names (Appendix A synonym rule, POWO/WCVP):** *Shorea contorta* → *Pentacme contorta*;
  *Bambusa blumeana* → *Bambusa spinosa*; *Cyathea contaminans* → *Sphaeropteris glauca* (D11 had
  kept *Cyathea*; WCVP and Co's both now accept *Sphaeropteris*); *Calamus merrillii* →
  *Calamus maximus* (WCVP treats *C. merrillii* and *C. zollingeri* subsp. *merrillii* as synonyms
  of *C. maximus*; Co's still uses *C. zollingeri* subsp. *merrillii*). Each old name is in the
  plant's trivia.
- **Status pills (Appendix B):** VULNERABLE or worse from IUCN: Apitong (EN), Bagras (VU), Vanilla
  Orchid (EN, its wild population in Mexico; it is introduced here). White Lauan and Antipolo are
  Least Concern on the current Red List (older lists in Stuart Xchange still say CR / VU).
- **Vanilla Orchid (3D):** the sentence placing it "in the Bambusetum" (it is at MBG Nursery now)
  and `bloom_season: "Spring"` removed; hotspots rewritten to sourced facts.
- **Philippine Tree Fern (3D):** the "Tree World" sentence and `bloom_season: "Summer"` (ferns do
  not flower) removed; hotspot "Leaf scars" becomes "Trunk" (black, interwoven roots), positions
  unchanged.
- **Thin sources:** Pugahan and Balete have no species description online that scripts can read
  (palmpedia, palmweb, figweb and iNaturalist refuse automated fetches). Their descriptions use only
  what Co's, PROSEA and Wikipedia's genus pages support (fishtail leaflets; where they grow; what
  baletes in general are), and say less about appearance than the others.
- **Molave:** Stuart Xchange's "Molave" page is a different *Vitex*, so it is not used; the profile
  rests on Co's and Wikipedia and has no *Medicinal* category.
- **Introduced, per POWO:** Torch Ginger, Luya, Duhat, Rimas, Kapeng Barako. Kapeng Barako has no
  category (none of the six applies).
- A T1 leftover, a duplicated `featured: true` line in Torch Ginger, is gone with the rewrite.

## For T4 (photos)

Search Commons by the new scientific names first, then the old ones: *Rafflesia lagascae* (also
*R. panchoana*; not *R. manillana*), *Pentacme contorta* / *Shorea contorta*, *Bambusa spinosa* /
*B. blumeana*, *Sphaeropteris glauca* / *Cyathea contaminans*, *Calamus maximus* / *C. merrillii*.
