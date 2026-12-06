# T8 — Docs, audit, evidence, PR

## Step 1 — stale-text grep

`grep -n -iE "unity|/build|map2|pixi|webgl" AGENTS.md README.md .claude/agents/figma-fidelity.md
.opencode/agents/figma-fidelity.md` before any edit: 44 lines, mostly the *Map2*, *Unity map* and
*Related Unity project* `AGENTS.md` sections (replaced per Appendix P.1), the README's Unity
build notes (replaced per P.3), and both `figma-fidelity.md` node-map rows and "Until R1 …"
paragraph (replaced per P.4).

Re-run after the docs edits (step 2): only expected hits remain — `/admin/map2-stations*`
redirect mentions, `map2_stations`/`map2_station_species` table names (kept, D24), the kept
`docs/MAP2_PLAN.md` history link, and "WebGL"/"no-WebGL" as current terms (the 3D scene's own
behaviour, not Unity/Pixi text). No Unity, PixiJS or `/map2`-as-current-map text remains in
either file.

## Step 3 — figma-fidelity audit

Prompt: Appendix P.7, against branch `feat/map-3d` (HEAD `608ed84` + the T8 doc edits).

**Result: MATCH 33, ACCEPTED 16, MISMATCH 0, PARTIAL 0.** Every CSS rule, copy string, color and
behavioural contract checked against `docs/redesign/R1-map-3d.md` Appendix C/D and against Figma
nodes fetched directly (`550:771`, `638:2822`, `I550:770;530:409`) matched, including all 30
legend place names re-checked against the live Figma legend text. All 16 `ACCEPTED` rows are
already covered by R1 Decisions/Intended deviations 1–10, or (one row, the "Found at:" label
color) by R2's own accepted deviation 7.

One LOW/cosmetic note with no rendered or behavioural effect: a stale code comment at
`app/page.jsx:108` ("Interim map picture … until R1") left over from R3, even though this branch
*is* R1 and the swap to the real top-down render is done. Not a MISMATCH or PARTIAL (no visual or
behavioural difference from the spec), so no code or deviation-table change is needed per the
*Done when* criteria (0 MISMATCH; every PARTIAL fixed or recorded). No code changed in step 3, so
step 5's new `compare` run is skipped; the PR uses the T2, T5 and T6 evidence images.

## Step 4 — grunt "R1 T8 final checks"

```
bash node_modules/.cache/r1/r1.sh serve
```
Build OK; `serving 608ed84 + uncommitted changes on http://127.0.0.1:3001`.

```
bash node_modules/.cache/r1/r1.sh measure 1440 node_modules/.cache/r1/final-map-1440.png
```
```
width 1440, page height 2752, scene 3d, markers 29, legend items 29, list rows 6
PASS .nav {"x":0,"y":0,"w":1440,"h":118}
PASS .explore-head {"x":0,"y":118,"w":1440,"h":219}
PASS .explore-head__title-img {"x":63,"y":182,"w":662,"h":92}
PASS .explore-head__lede {"x":58,"y":289,"w":1326,"h":19}
PASS .explore-stage {"x":58,"y":455,"w":844,"h":886}
PASS .explore-zoom {"x":824,"y":496,"w":40,"h":86}
PASS .explore-panel {"x":928,"y":455,"w":458,"h":1241}
PASS .explore-list {"x":972,"y":491,"w":364,"h":640}
PASS .explore-list__row {"x":988,"y":551,"w":332,"h":48}
PASS .explore-preview {"x":972,"y":1175,"w":364,"h":483}
PASS .explore-preview__media {"x":988,"y":1191,"w":333,"h":295}
PASS .explore-legend {"x":64,"y":1383,"w":838,"h":313}
PASS .explore-legend__item {"x":137,"y":1444,"w":276,"h":22}
rows: 13 PASS, 0 FAIL or MISSING
footer top 2091 PASS (want 2091±3)
horizontal scroll: none
overflow past the viewport: none
```

```
bash node_modules/.cache/r1/r1.sh measure 1080 node_modules/.cache/r1/final-map-1080.png
```
```
width 1080, page height 3741, scene 3d, markers 29, legend items 29, list rows 6
footer top 3003
stack order map < preview < list < legend: PASS (340, 1439, 1954, 2466)
horizontal scroll: none
overflow past the viewport: none
```

```
bash node_modules/.cache/r1/r1.sh measure 390 node_modules/.cache/r1/final-map-390.png
```
```
width 390, page height 3352, scene 3d, markers 29, legend items 29, list rows 6
footer top 2559
stack order map < preview < list < legend: PASS (266, 674, 1189, 1701)
horizontal scroll: none
overflow past the viewport: none
```

```
bash node_modules/.cache/r1/r1.sh states
```
**31/31 PASS** (rows 01–31: scene, markers, zoom/pan, legend, list, card, preview, pop-up, deep
links, Species link, phone, no-WebGL — see the T6 states log for row text; this run repeats them
unchanged on the final commit).

```
bash node_modules/.cache/r1/r1.sh stop
```
Clean stop, no output.

## Test plan (milestone) — remaining items

1. `npm run build` passes — confirmed by `r1.sh serve` above.
5. Admin (Appendix L): already covered 11/11 PASS in T4 (`t4-admin-flow.md`); no admin code
   changed since.
6. Migration: `0010_places` applies once, second `db:migrate` a no-op, 30 places + 7 links —
   reconfirmed by this session's `r1.sh db-up` re-run (all migrations "already applied";
   `map2_stations already has 30 row(s)`).
7. Assets: covered in T2 (`t2-assets-compare.md`); no asset-pipeline code changed since.
8. `docker build` Draco LFS check: covered in T7 (`t7-retire-compare.md`); unchanged since.
9. figma-fidelity audit: 0 MISMATCH, 0 PARTIAL (above).
