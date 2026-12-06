# R1 T4 — admin "Places" flow

`node_modules/.cache/r1/admin-flow.mjs` (docs/redesign/R1-map-3d.md, Appendix L) against the
test database (`r1-pg`, seeded + Appendix M fixture) and the app on 127.0.0.1:3001.
The flow starts from the seeded state and leaves it as it found it (rows L09, L11).

```text
$ bash node_modules/.cache/r1/r1.sh serve
--- build OK; last 15 lines of node_modules/.cache/r1/build.log ---
├ ƒ /admin/map/stations/[id]
├ ƒ /admin/map/stations/new
├ ƒ /admin/settings
├ ƒ /api/media
├ ƒ /faq
├ ƒ /map
├ ƒ /map2
└ ƒ /species

ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
---
serving 7e13921 + uncommitted changes on http://127.0.0.1:3001

$ bash node_modules/.cache/r1/r1.sh run admin-flow.mjs
PASS L01 list: heading Places, tab Places, 30 cards, first #1 (heading=Places, tabs=[Places,Plants], cards=30, first=#1, ids 13/15/26 = 18/20/31)
PASS L02 Add a place: heading and Number default 31 (heading=Add a place, number=31)
PASS L03 duplicate number 15 is a field error (url=http://127.0.0.1:3001/admin/map/stations/new)
PASS L04 new place 31 moves Jade Vine here: place-added-moved (meta="3D · currently at #15 Philippinesis Row", new place id=39)
PASS L05 place 15 now lists only Red Jade Vine, featured Red Jade Vine (plants=[Red Jade Vine], featured=[Red Jade Vine])
PASS L06 place 31: tick Red Jade Vine, featured it, save → moved 1 (featured after reload=[Red Jade Vine])
PASS L07 plant Jade Vine: Place select shows #31, moving it to #15 works (plant id=1, name=Jade Vine, select=#31 Test place, place 15 plants=[Jade Vine])
PASS L08 place 31 picker shows the 30 other places (others=30)
PASS L09 cleanup: Red Jade Vine back at #15, featured there (place 15 plants=[Jade Vine,Red Jade Vine], featured=[Red Jade Vine])
PASS L10 no 'station' in the list, new and edit page text (none)
PASS L11 delete place 31: place-deleted and 30 cards (url=http://127.0.0.1:3001/admin/map/stations, cards=30)
SKIP L12 /map shows 29 legend items (place 30 is hidden) (/map has no legend yet; T5 builds the page)
11/11 PASS, 1 SKIP
```

**L12 is skipped on purpose.** The row checks `.explore-legend__item` on `/map`, and T5 builds
that page; at T4 `/map` is still the Unity embed. The script detects the missing legend and
reports `SKIP` instead of a false `FAIL`; T5 runs the flow again with the legend in place.

**Toasts covered:** `place-added-moved` (L04), `place-added` (same redirect path, `moved = 0`),
`place-deleted` (L11) and the `useActionState` messages `Place saved.` (L09) and
`Place saved. Moved 1 plant here from other places.` (L06).

## Bug found and fixed in `lib/map2.js` (T3 code)

`setMap2StationSpecies` bound the plant ids with `tx.array(ids)`, which postgres.js sends as
`text[]`, so the "move the plant away from its old place" delete failed and rolled the whole
save back:

```text
$ bash node_modules/.cache/r1/r1.sh run t4-debug.mjs      # before the fix
created place id 37
setMap2StationSpecies threw: operator does not exist: integer = text
links here: []

$ bash node_modules/.cache/r1/r1.sh run t4-debug.mjs      # after the fix
created place id 38
setMap2StationSpecies -> {"moved":1}
links here: [{"id":1,"common_name":"Jade Vine",…,"position":0,"is_featured":true}]
```

A plain JS array (`any(${ids})`) binds as an integer array. `lib/species.js` keeps
`sql.array(data.categories)`: that column really is `text[]`. Nothing but T4's own forms calls
this function, so the fix is carried here (`lib/map2.js` added to T4's *Files*).

## Grep for leftover admin copy

```text
$ grep -rniE '>[^<{]*station' app/admin
app/admin/actions.js:251:    Number.isInteger(stationIdRaw) && stationIdRaw > 0 ? stationIdRaw : null;
app/admin/actions.js:498:  else if (title.length > MAX_STATION_TITLE) errors.title = "That name is too long.";
app/admin/actions.js:499:  if (description.length > MAX_STATION_DESC)
```

All three hits are `>` as a comparison operator in server-side code, not visible text (the
*Done when* box excludes names). L10 confirms it from the rendered pages: no "station" in the
text of the list, new or edit page.

## Regression (`/`, `/about`, `/faq`, `/species` at 1440, after re-applying the fixture)

T4 changes only `/admin/*`, so every public page must match the T3 baseline.

```text
$ bash node_modules/.cache/r1/r1.sh fixture        # (main) restore the test content
 Red Jade Vine        |      2
 Waling-Waling Orchid |      1
 published | total
        29 |    30

$ bash node_modules/.cache/r1/r1.sh regress …/after-t4 …/after-t3      # run 1
diff home: 0 (0)
diff about: 0 (0)
diff faq: 0 (0)
diff species: 92.9634 (1.90212e-05)

$ bash node_modules/.cache/r1/r1.sh regress …/after-t4b …/after-t4     # run 2 (same build)
diff home: 0 (0)
diff about: 0 (0)
diff faq: 605.803 (0.000130651)
diff species: 92.9634 (1.90212e-05)

$ for p in home about faq species; do magick compare -metric AE after-t3-$p after-t4b-$p null:; done
home: 0 (0)   about: 0 (0)   faq: 605.803 (0.000130651)   species: 0 (0)
```

**Verdict: no regression.** Every page matches the T3 baseline exactly in at least one run
(`home` and `about` in both; `faq` in run 1; `species` in run 2), and the non-zero page moves
between runs of the *same* build — so it is shot noise, not content. No page differs from the
baseline twice in a row, which is the plan's stop condition.

The `species` difference was located to confirm it: a 296 × 220 box at (728, 1615) inside one
card photo, maximum channel delta **16/255** over 93 of 4.9 M pixels, same card, same text
(Jade Vine, `NATIVE · VINE`). It is JPEG decode noise in a photo, the same class as the
`about`/`faq` noise T3 recorded.
