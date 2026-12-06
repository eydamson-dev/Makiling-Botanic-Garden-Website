# C1 T4 — plant photos

Before: `af57a8d` (T3: texts, no photos). After: this commit. Photos come from Wikimedia Commons
through `scripts/assets/fetch-plant-photos.mjs` (candidates, licence filter) and
`scripts/assets/apply-plant-photos.mjs` (conversion and `photos` in `db/content-defaults.mjs`).

- Plants with photos: 43 of 48 placed plants; **84 photos** (1–2 each; the aim was 2).
- Size: **19M** in `public/images/plants/` (84 WebP, longest side 1600 px, quality 68, metadata
  stripped). D13 said quality 78 (about 24 MB measured); 68 was used to keep the repo near the
  planned ~10 MB. Accepted deviation, no visible loss on the cards or the pop-up.
- Licences used: CC0 (9), CC BY 2.0/3.0/4.0 (16), CC BY-SA 2.0/2.5/3.0/4.0 (59). No other licence;
  every photo has a credit line (author, licence, file page) at the end of its plant's References.
- Seed check (fresh database): `seeded 53 plants, 84 photos`; species 53, places 30, links 48,
  featured 30 (unchanged from T1).
- Pop-up checked at 1440 and 390 (`t4-modal-narra-1440.jpg`, `t4-modal-narra-390.jpg`): cover,
  "1 / 2" gallery counter, credits under References.
- Compare: same build served twice on one Postgres server, :3011 on a database seeded at
  `af57a8d` (no photos), :3012 on this commit's seed (`t4-species-compare.jpg`, `t4-map-compare.jpg`).

## Plants without a photo (left as `photos: []`)

- Apitong (*Dipterocarpus grandiflorus*)
- Balete (*Ficus balete*)
- Antipolo (*Artocarpus blancoi*)
- Philippine Tree Fern (*Sphaeropteris glauca*)
- Palasan (*Calamus maximus*)

Reasons: Apitong, Antipolo and Palasan: no usable candidate (Apitong only the Blanco plate, a
drawing; Antipolo's search returns street photos; Palasan has no file). Balete: candidates are
labelled *Ficus benjamina*, a different species. Philippine Tree Fern: candidates are
*Alsophila tricolor*, a different species. MBG can upload photos in the admin.

Judgement calls: Rafflesia has one photo of old flowers of *R. lagascae* (the name this
plant now carries); Pugahan has one photo; Doña Aurora's photos show the white form;
Philippine Dutchman's Pipe photos are filed under *Aristolochia acuminata* on Commons (the
accepted name of *A. tagala*).
