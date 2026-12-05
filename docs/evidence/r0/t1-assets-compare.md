# T1 — source assets: old vs new (no visual change)

## Old (bc2c569)
```
$ git ls-tree -r --name-only bc2c569 assets
(no output: assets/ not tracked; the sources sat untracked in resources/)
$ git lfs ls-files bc2c569
2a1779df9c * public/build/Build/WebGL.data
ad631fcea8 * public/build/Build/WebGL.wasm
a680d927be * public/draco/draco_decoder.wasm
```

## New (d3147e6)
```
$ git lfs ls-files d3147e6
fd5d1c945e * assets/source/donaluz-sample-plant.blend
b1b5bbd01a * assets/source/jadevine-house.blend
8096f8f0dd * assets/source/map.glb
8c6ac3e493 * assets/source/sample-plants-multiple.blend
2a1779df9c * public/build/Build/WebGL.data
ad631fcea8 * public/build/Build/WebGL.wasm
a680d927be * public/draco/draco_decoder.wasm
$ git check-attr filter -- assets/source/map.glb
assets/source/map.glb: filter: lfs
```
