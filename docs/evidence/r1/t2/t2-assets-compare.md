# R1 T2 — asset pipeline

Run: `bash node_modules/.cache/r1/r1.sh assets` (`scripts/assets/build-assets.sh`), no `STOP` line.
Tools: Blender 5.2.2 LTS, ImageMagick 7.1.2-36 Q16-HDRI.

## Build output lines

```
TRIANGLES 230155 MATERIALS 26
GLTF BOUNDS X (-6.842, 6.838) Y (0.0, 1.55) Z (-7.618, 7.635)
EXPORTED public/models/map/garden.glb
RENDERED topdown.png 1800 2000
TRIANGLES AFTER (plants, in build order): 60000 (jade-vine, from 188972), 23644, 30420, 19780,
  18584, 12690, 11149, 54694, 35708
```

`garden.glb` header: `extensionsUsed` = `KHR_draco_mesh_compression`, `KHR_materials_specular`,
`EXT_texture_webp`; 1 mesh; images `image/webp` ×2 (the extra `KHR_materials_specular` is written by
the exporter; three.js reads it).

Dimensions (`magick identify`): `garden-topdown.webp` 1800x2000, `landing-map.webp` 1408x1806,
nine `*-poster.webp` 800x800.

## File sizes (bytes)

```
2840552  public/models/map/garden.glb
 198256  public/images/map/garden-topdown.webp
 173752  public/images/home/landing-map.webp
 830984  public/models/plants/jade-vine.glb            35118  jade-vine-poster.webp
 603732  public/models/plants/medinilla.glb            19862  medinilla-poster.webp
 345360  public/models/plants/rafflesia.glb            21204  rafflesia-poster.webp
 187244  public/models/plants/red-jade-vine.glb        21370  red-jade-vine-poster.webp
 107804  public/models/plants/sample-plant-1.glb        7666  sample-plant-1-poster.webp
 359576  public/models/plants/sample-plant-2.glb       22768  sample-plant-2-poster.webp
 340384  public/models/plants/sample-plant-3.glb       19066  sample-plant-3-poster.webp
1227948  public/models/plants/sample-plant-4.glb       21894  sample-plant-4-poster.webp
 859652  public/models/plants/sample-plant-5.glb       34722  sample-plant-5-poster.webp
```

`garden.glb` 2.71 MiB (≤ 5 MB).

## Visual gate (step 3, main session)

Top-down render: complete garden (paths, creek, trees, huts), textured ground, transparent
background. Landing picture: shadow under the garden. All nine posters match the plan's
descriptions.

## Regress (`r1.sh regress` against the pre-R1 baseline)

| Page | Run 1 | Run 2 |
|------|-------|-------|
| home | 51249.3 | 51249.3 (the picture changed) |
| about | 1046.87 | 0 |
| faq | 0 | 0 |
| species | 0 | 474.635 |

`about` and `species` are non-zero in one run each (about 0.01 % of pixels) and 0 in the other:
screenshot noise, not a change; no page is non-zero twice in a row, so the *Stop and report* rule
does not apply. No code outside `public/` and `scripts/assets/` changed in this task.
