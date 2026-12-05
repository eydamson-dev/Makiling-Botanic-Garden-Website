# R4 T1 — assets

No layout change: T1 adds files that no page references yet. `app/about/page.jsx` and
`app/pages.css` are untouched. The new intro photo stays in the ignored cache
(`node_modules/.cache/figma-r4/intro-1.jpg`) until T2.

## Before (`b699c5b`, `git ls-tree -l`)

```
100644     307264 public/images/about/garden-1.png
100644     233148 public/images/about/garden-2.png
100644     520975 public/images/about/garden-3.png
100644     389815 public/images/about/intro-1.jpg
100644     232357 public/images/about/intro-2.jpg
100644       8259 public/images/about/mission-title.svg
100644      17921 public/images/about/partner-0.svg
100644     796714 public/images/about/partner-1.png
100644     145658 public/images/about/partner-2.png
100644      17226 public/images/about/team-1.png
100644      18814 public/images/about/team-2.png
100644      14959 public/images/about/team-3.png
100644      15792 public/images/about/team-4.png
```

## After (`ls -l`)

New or replaced files:

```
org-chart.webp      201178 bytes  (new)
team-group.jpg      600251 bytes  (new)
titles/hero.svg      13350 bytes  856×95  (new)
titles/timeline.svg  13260 bytes  863×71  (new)
titles/numbers.svg   10150 bytes  573×89  (new)
titles/why.svg        9097 bytes  505×68  (new)
```

Unchanged: `intro-1.jpg` (389815 bytes, replaced in T2), `intro-2.jpg`, `garden-*`, `partner-*`,
`team-1..4.png` and `mission-title.svg` (removed in T4/T5).

## Raster checks (`identify`)

```
public/images/about/team-group.jpg JPEG 1440x1080 8-bit sRGB 600251B
public/images/about/org-chart.webp WEBP 1800x1012 8-bit sRGB 201178B
node_modules/.cache/figma-r4/intro-1.jpg JPEG 2000x1333 8-bit sRGB 331638B
```

Against D9: `intro-1.jpg` 331638 B (target ≈332 KB), `team-group.jpg` 600251 B (≈600 KB),
`org-chart.webp` 201178 B (≈201 KB). All within ±15%.

## SVG checks

| File | `<svg>` size | `<path` count | `feTurbulence` count |
|------|--------------|---------------|----------------------|
| hero.svg | 856×95 | 1 | 1 |
| timeline.svg | 863×71 | 1 | 1 |
| numbers.svg | 573×89 | 1 | 1 |
| why.svg | 505×68 | 1 | 1 |

## Visual checks (main session)

- `org-chart.webp` at 100%: every name legible, including "Lerma SJ. Maldia" and "Rich M. Opulencia".
- `team-group.jpg`: the purple-shirt team on a lawn.
- Cached `intro-1.jpg`: red berries (Figma `300:148`).

## Baseline shots (pre-R4 page, `docs/evidence/r4/baseline/`)

`before-about-1440.png` and `before-about-390.png`. Measured at `b699c5b`: no horizontal overflow at
1440, 1080 or 390. The new sections (`MISSING` rows) do not exist yet, as expected.
