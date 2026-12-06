# T7 — Retire Unity and `/map2`; links; Landing

Nothing to show on screen for this task: it deletes code/assets and changes routing/config.
Command output before/after, per plan rule ("Nothing to show on screen" → a `.md` compare).

## Before (at `37e8b80`/`de8ef4c`, pre-T7)

- `du -sh public/build` = **43 MB** (plan *Files* table, "Assets (new, committed, not LFS)" /
  *Retired files and config*: `public/build/` 43 MB).
- `/map2` served the PixiJS station map page (200).
- `git lfs ls-files` (run before the code commit, HEAD still `de8ef4c`):

```
fd5d1c945e * assets/source/donaluz-sample-plant.blend
b1b5bbd01a * assets/source/jadevine-house.blend
8096f8f0dd * assets/source/map.glb
8c6ac3e493 * assets/source/sample-plants-multiple.blend
2a1779df9c - public/build/Build/WebGL.data
ad631fcea8 - public/build/Build/WebGL.wasm
a680d927be * public/draco/draco_decoder.wasm
```

(The two `public/build/Build/*` LFS objects are "not downloaded" because the `git rm` that
precedes this file's commit had already removed them from the working tree, but `git lfs
ls-files` lists the ref, HEAD, which at that point was still the pre-T7 commit.)

## After (step 10 greps, step 11 `docker build`, step 12 serve/check; code commit `92864e3`)

### Step 10 — greps

`grep -rnE "map2|/build/|MapEmbed|pixi|Unity" app lib db scripts next.config.mjs nginx.conf
Dockerfile .gitattributes package.json --include='*' | grep -v
"map2_\|map2-\|/models/map2/\|lib/map2\|Map2Station\|map2Station\|getMap2\|MAP2_SPECIES\|admin/map2-stations"`:

```
lib/species.js:2:import { toHotspot, toModel } from "./map2.js";
db/migrations.mjs:197:    id: "0006_map2",
next.config.mjs:46:      // R1 (docs/redesign/R1-map-3d.md): one map at /map; /map2 is retired (D5).
next.config.mjs:47:      { source: "/map2", destination: "/map", permanent: true },
```

Only the expected hits (the kept `lib/map2.js` import, the kept migration id, and the new
`/map2` redirect lines) — clean.

`grep -rn "\.map2-[a-z]" app --include='*.jsx' | grep -v "ModelViewer.jsx"`: no output (clean;
every remaining `.map2-*` class is used only by `app/ModelViewer.jsx`, matching its CSS rules
kept in `app/globals.css`).

`git lfs ls-files` (same run, still pre-commit): unchanged from *Before* (HEAD had not moved
yet).

### Step 11 — `docker build -t mbg-r1-check .`

Exit code 0. Tail of the build:

```
#15 4.524 ✓ Compiled successfully in 3.8s
...
Route (app)
┌ ƒ /
├ ○ /_not-found
├ ƒ /about
├ ƒ /admin
├ ƒ /admin/faqs
├ ○ /admin/login
├ ○ /admin/map
├ ƒ /admin/map/plants
├ ƒ /admin/map/plants/[id]
├ ƒ /admin/map/plants/new
├ ƒ /admin/map/stations
├ ƒ /admin/map/stations/[id]
├ ƒ /admin/map/stations/new
├ ƒ /admin/settings
├ ƒ /api/media
├ ƒ /faq
├ ƒ /map
└ ƒ /species
...
#16 [builder 8/8] RUN find .next/static -type f ... -exec gzip -9 -k {} +
#16 DONE 0.4s
...
#26 naming to docker.io/library/mbg-r1-check:latest 0.0s done
#26 DONE 2.5s
[exited with code 0]
```

No `/map2` route, no `/build` route; the Draco-decoder LFS check (Appendix O) ran as part of
the builder stage and did not abort the build (exit 0). Image removed after the check
(`docker image rm mbg-r1-check`).

### Step 12 — serve + routing/404 checks + `states` + `regress`

`curl -sI http://127.0.0.1:3001/map2 | head -3`:

```
HTTP/1.1 308 Permanent Redirect
location: /map
Refresh: 0;url=/map
```

`curl -sI "http://127.0.0.1:3001/map2?place=5" | grep -i location`:

```
location: /map?place=5
```

`curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:3001/build/index.html`:

```
404
```

`r1.sh states`: **31/31 PASS** (rows 22 and 25 confirm the plant pop-up's 3D viewer —
`app/ModelViewer.jsx`, the code the retired `/map2` left behind — still works after the move).

`r1.sh regress node_modules/.cache/r1/after-t7 node_modules/.cache/r1/after-t6`:

```
diff home: 0 (0)
diff about: 1046.87 (0.000142046)
diff faq: 0 (0)
diff species: 0 (0)
```

Re-run (`after-t7b` vs `after-t6`) gave the identical `about` diff (`1046.87`,
`0.000142046`). Checked against the cache: `after-t7-about-1440.png` and
`after-t7b-about-1440.png` are byte-identical (same md5) to `after-t4-about-1440.png` /
`after-t4b-about-1440.png` from an earlier, unrelated task, while `after-t6-about-1440.png` is
byte-identical to `after-t2-about-1440.png` and the original `before-about-1440.png`. The
About page has exactly two possible renders that recur across unrelated tasks (a pre-existing
sub-pixel rendering artifact, not caused by this task — T7 touches no About page file); this
task's code does not touch `/about`. Treated as the known regress noise (project note's
*Traps*), not a regression.

### Dependencies

`package.json` / `package-lock.json`: no `pixi.js` entry after `npm uninstall pixi.js`
(`grep -n "pixi" package.json package-lock.json` → no output).

## Result

`/map2` → 308 `/map` (query kept); `/build/*` → 404; nav, footer and the Landing map link go
to `/map` (`app/SiteNav.jsx:11`, `app/SiteFooter.jsx:9`, `app/page.jsx` `MAP_HREF`); the
production image builds and the Draco check protects the one LFS-dependent asset that
remains (`public/draco/draco_decoder.wasm`); no Unity/PixiJS/`/map2` code or asset is left;
the plant pop-up's 3D viewer is unaffected; other pages are unchanged (sub-visible, pre-existing
About-page noise aside).
