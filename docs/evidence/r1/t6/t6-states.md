# R1 T6 — behaviour checks (`states`), layout and regression

`bash node_modules/.cache/r1/r1.sh states` at 1440 (and 390 for rows 29–30), against the
seeded test database plus the fixture (plan *Test environment*). Rows 01–14 are T5's; rows
15–31 are T6's (Appendix G).

## `states` — 31/31 PASS

```
PASS 01 /map shows data-scene="3d" within 20 s (scene 3d)
PASS 02 29 markers, first "1. Entrance/ Ticket booth", all visible (29 markers, first "1. Entrance/ Ticket booth", hidden 0)
PASS 03 marker 15 within 14 px of its poster position (off 5.3 px)
PASS 04 wheel up zooms in and the page does not scroll (dist 135.9 -> 250.8; scrollY 448 -> 448)
PASS 05 on load "Zoom out" is disabled and "Zoom in" enabled (out disabled true, in disabled false, dist 135.9)
PASS 06 two "Zoom in" clicks scale the map by 2.25 (+-15 %) (dist 135.9 -> 311.8, ratio 2.294)
PASS 07 dragging by (-150, 0) moves marker 15 by -150 px (+-12) (shift -159.8 px from (40, 40))
PASS 08 29 legend items in three top-to-bottom columns (29 items; 1 "1Entrance/ Ticket booth" x137 y996; 11 x423 y996; 21 x610 y996)
PASS 09 legend items are inert: nothing focusable, the camera stays put (focusable 0; marker 15 moved (0.0, 0.0))
PASS 10 six list rows by place number then name (6 rows: 5 Philippine Tree Fern, 13 Medinilla, 15 Jade Vine, 15 Red Jade Vine, 19 Vanilla Orchid, 25 Rafflesia manillana)
PASS 11 a list click centres place 25, zooms in and marks the row (off centre 0.0 px; dist 135.9 -> 422.6; aria-current true)
PASS 12 "Zoom out" is disabled at the limit and the page never scrolled (out disabled true; scrollY 448 -> 448)
PASS 13 without WebGL 2 the poster stays, the pill hides, 29 markers show (scene poster; zoom hidden true; status "3D view unavailable — showing the map picture."; 29 markers)
PASS 14 every marker is a <button> labelled "<n>. <title>", in number order (29 buttons; numbers 1..29; ascending true)
PASS 15 hovering marker 15 opens the card of Red Jade Vine inside the map column (visible true, inside true, buttons [View Description →])
PASS 16 moving the pointer into the card keeps it open (visible true)
PASS 17 moving the pointer to the empty map closes the card (closed)
PASS 18 marker 1 shows a plain place card with its number, name and description (place card true, buttons 0, text "1Entrance/ Ticket boothStart here: tickets, visitor information and the garden map.")
PASS 19 the preview opens on Philippine Tree Fern with its model and "View in 3D" (name "Philippine Tree Fern", area "Tree World · Stop 5", button "View in 3D", viewer true)
PASS 20 marker 15 selects Red Jade Vine and marker 1 keeps it (after 15 "Red Jade Vine", after 1 "Red Jade Vine")
PASS 21 a plant without a model shows its photo, one without either the placeholder (#7 "Waling-Waling Orchid" photo true button "View Description"; #26 "Kabatete" placeholder "No 3D model yet")
PASS 22 "View in 3D" opens Red Jade Vine on the 3D tab with "Back to Map" and a plain place (name "Red Jade Vine", tab "3D model" pressed true, back "Back to Map", found "Found at: Philippinesis Row · Stop 15", link false)
PASS 23 "Next" steps from 5 of 8 to Vanilla Orchid, 6 of 8 (before "5 of 8", after "Vanilla Orchid" "6 of 8")
PASS 24 Escape closes the pop-up and focuses the "View in 3D" button again (modals 0; focus "explore-preview__btn" "View in 3D")
PASS 25 the card's "View Description" opens the pop-up on Red Jade Vine (name "Red Jade Vine")
PASS 26 ?place=25 centres place 25, marks its marker and selects its plant (off centre 0.0 px; active [25. Molave Forest]; preview "Rafflesia manillana"; card none)
PASS 27 ?place=30 and ?place=abc leave the whole-garden view and the default preview (dist 135.9 vs 30 135.9, abc 135.9; previews "Philippine Tree Fern", "Philippine Tree Fern")
PASS 28 on /species "Found at" links to /map?place=15 and the back button is unchanged ("Philippinesis Row · Stop 15" -> /map?place=15; back "Back to Gallery")
PASS 29 at 390 a marker tap opens the card below the map (below true, card top 625.6, stage bottom 609.6)
PASS 30 at 390 tapping the empty map closes the card (closed)
PASS 31 Enter on marker 15 moves focus into the card; Escape closes it and focuses the marker (open true, focus inside true; after Escape open false, focus "15. Philippinesis Row")
31/31 PASS
```

Two fixes to the script itself (plan rule 9; no expectation changed):

- **Row 29** used `locator.tap()` on marker 15. At 390 the markers overlap and lower numbers
  draw on top (D13), so marker 14 intercepted every tap and Playwright timed out. The row now
  finds a point of marker 15's own hit area that `elementFromPoint` really resolves to it, and
  touches that point.
- A row that throws now prints the rows collected before it plus one `ERROR` line, instead of
  losing the whole run to the exception.

Rows 15–31 also open a fresh page: row 13 leaves a page whose `webgl2` is stubbed out, and the
card, the preview model and the shots all need the 3D scene.

## `measure 1440` — 13 PASS + footer PASS

The T5 layout is unchanged by T6.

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
headings:
  H1: Explore the grounds
  H2: 3D plants
  H2: Philippine Tree Fern
  H2: Legend
```

## `regress` against the T5 baseline — no page differs twice

Two runs of the same build (the known sub-visible photo noise moves between runs; vault
trap). Every page reaches `diff 0`, and the one non-zero page is a different page each run.

```
run 1: diff home: 0 (0)   diff about: 1266.79 (0.000171887)   diff faq: 0 (0)                  diff species: 0 (0)
run 2: diff home: 0 (0)   diff about: 0 (0)                   diff faq: 605.803 (0.000130651)  diff species: 0 (0)
```

## Hotspots on the replacement models (D6)

`t6-modal-1440.jpg` shows Red Jade Vine's two seeded hotspots — "Flower cluster"
(0.50, 0.62, 0.50) and "Buds" (0.28, 0.55, 0.50) — both on the flower of the new
`red-jade-vine.glb`. Nothing to record under *Open items*.
