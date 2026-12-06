# R1 T5 — `/map` behaviour checks (Appendix G rows 01–14)

`bash node_modules/.cache/r1/r1.sh states` at `d68d695`, 1440 × 900, reduced motion, headless
Chromium with SwiftShader (`webgl2: yes`). Data: the seeded test database + the fixture
(29 published places of 30, Kabatete at place 26, photos on Red Jade Vine and Waling-Waling).
Rows 15–31 need the hover card, the preview window and the pop-up, so they print `SKIP` until T6.

```text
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
SKIP 15 hover card on marker 15 (T6)
SKIP 16 pointer into the card keeps it open (T6)
SKIP 17 pointer to the stage closes the card (T6)
SKIP 18 place card without plants (T6)
SKIP 19 preview preselects the first list plant (T6)
SKIP 20 hover keeps the last plant in the preview (T6)
SKIP 21 preview photo and no-model placeholder (T6)
SKIP 22 "View in 3D" opens the pop-up on the 3D tab (T6)
SKIP 23 Next steps through the map plants (T6)
SKIP 24 Escape closes the pop-up (T6)
SKIP 25 the card's "View Description" opens the pop-up (T6)
SKIP 26 /map?place=25 (T6)
SKIP 27 /map?place=30 and ?place=abc are ignored (T6)
SKIP 28 the Species "Found at" link (T6)
SKIP 29 the card below the map at 390 (T6)
SKIP 30 tapping the stage closes the card at 390 (T6)
SKIP 31 keyboard opens the card and Escape returns focus (T6)
14/14 PASS, 17 SKIP
```

## Layout (`measure`, Appendix F)

```text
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
  H2: Legend
```

1080 (`t5-after-map-1080.jpg`) and 390 (`t5-after-map-390.jpg`): `scene 3d`, 29 markers,
29 legend items, 6 list rows, `stack order map < preview < list < legend: PASS`,
`horizontal scroll: none`, `overflow past the viewport: none`.

## Other pages unchanged (`regress` against T4)

Three runs; no page differs twice in a row, and the third run matches the T4 baseline on every
page. The residual is the sub-visible photo noise recorded in T3 and T4 (it swaps pages between
runs of the same build).

```text
run 1 (after-t5 vs after-t4):   home 0 · about 219.933 (3.0e-05) · faq 0 · species 92.9634 (1.9e-05)
run 2 (after-t5b vs after-t4):  home 0 · about 0 · faq 605.803 (1.3e-04) · species 0
run 3 (after-t5c vs after-t4b): home 0 · about 0 · faq 0 · species 0
```
