# R1 T1 — setup

## Before

- No `public/images/map/titles/explore.svg`.
- `scripts/evidence/compare.mjs` and `figma-compare.mjs` launch Chromium without arguments.
- Baseline of the old pages (1440): `/map` page height 2541, no horizontal scroll, `measure` rows MISSING (expected), see `../baseline/`.

## After

- `r1.sh webgl`: webgl2: yes
- `magick identify`: public/images/map/titles/explore.svg SVG 662x92 662x92+0+0 16-bit sRGB 10473B 0.000u 0:00.003
- `grep -c feTurbulence explore.svg`: 1
- `git diff --stat` of the two scripts:

```
 scripts/evidence/compare.mjs       | 2 +-
 scripts/evidence/figma-compare.mjs | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```
