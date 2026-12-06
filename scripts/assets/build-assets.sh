#!/usr/bin/env bash
# Rebuild the R1 map and plant assets from assets/source/ (docs/redesign/R1-map-3d.md D6, D9,
# D28). Needs Blender >= 5.2 and ImageMagick 7 on this machine (not in the Docker image); the
# outputs are committed. Run from anywhere inside the repo: bash scripts/assets/build-assets.sh
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
BLENDER=${BLENDER:-blender}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p public/models/map public/models/plants public/images/map

# Garden: GLB + 1800x2000 top-down render of the frame X -7.2..7.2, Z -8..8 (D10).
"$BLENDER" -b --python-exit-code 1 -P scripts/assets/build-map.py -- \
  assets/source/map.glb public/models/map/garden.glb "$TMP/topdown.png" 64
magick "$TMP/topdown.png" -quality 85 -define webp:alpha-quality=90 \
  public/images/map/garden-topdown.webp

# Landing picture: the render contained in the 704x903 slot at 2x, with Figma's drop shadow
# (0 13px 22.7px #060a07 at 1x = sigma 22.7, offset 26 at 2x) baked in (R3 D5, R1 D28).
magick "$TMP/topdown.png" -resize 1318x1646 \
  \( +clone -background "#060a07" -shadow 100x22.7+0+26 \) +swap \
  -background none -layers merge +repage -gravity center -extent 1408x1806 \
  -quality 85 -define webp:alpha-quality=90 public/images/home/landing-map.webp

# Sample plant models (D6): <blend file> <object> <output name>.
plant() {
  "$BLENDER" -b "assets/source/$1" --python-exit-code 1 -P scripts/assets/export-plant.py -- \
    "$2" "public/models/plants/$3.glb" "$TMP/$3.png" 60000
  magick "$TMP/$3.png" -quality 82 -define webp:alpha-quality=90 \
    "public/models/plants/$3-poster.webp"
}
plant jadevine-house.blend world jade-vine
plant sample-plants-multiple.blend world.002 medinilla
plant jadevine-house.blend Sketchfab_model rafflesia
plant jadevine-house.blend Mesh red-jade-vine
plant jadevine-house.blend Mesh.001 sample-plant-1
plant donaluz-sample-plant.blend world sample-plant-2
plant donaluz-sample-plant.blend world.001 sample-plant-3
plant sample-plants-multiple.blend world sample-plant-4
plant sample-plants-multiple.blend world.001 sample-plant-5

ls -l public/models/map/garden.glb public/images/map/garden-topdown.webp \
  public/images/home/landing-map.webp public/models/plants/
