# Map2 — PixiJS Map + Three.js Species Viewer (plan)

- **Status:** **historical** (`/map2` was retired; the map is now the Three.js `/map`, `docs/redesign/R1-map-3d.md`). Was: **merged and live** (2026-10-27, PR #16 / `4ef2398`). The public nav/footer
  **Explore Map** and **Directions** links and Home map CTAs target `/map2`; `/map` remains
  directly accessible with the unchanged Unity build.
- **Implementation summary:** `/map2` uses PixiJS for the map, DOM pins, Figma-style station
  cards, a lazy Three.js/R3F profile dialog, DB-backed stations/species/hotspots, and admin
  station + species editors. Five Draco GLBs with WebP textures were exported from the Unity
  repo's `3dMBG.blend` (tree fern, red bloom, vanilla, rafflesia, pavilion). Seed content is
  temporary. Remaining follow-ups: draggable hotspot placement, real content, nav switch.
- **Goal:** a new `/map2` route on this website that replaces the Unity/WebGL station map with a
  PixiJS map and an on-demand Three.js species viewer, fully driven by the existing Postgres
  admin.
- **Companion documents:** `docs/REBRAND_PLAN.md` (design/rebrand decisions, including the 3D
  viewer frames), `docs/ADMIN_PLAN.md` (admin architecture), `docs/HANDOFF.md` (live tracker).

## Design references

- Station card — Figma `362:321` (`Card: Station 5/Variant2`): 400px card, `#2D3B21` fill,
  `#E9E991` 1px stroke, 12px radius photo, station eyebrow in `#F091AB`, name, description,
  `NOTABLE PLANTS HERE` list.
- Species profile — Figma `329:1431` (`3D Viewer + Hotspots`): 680×640 model area with
  rotate/tap interactions plus a 500×640 info panel (`SPECIES PROFILE`, name, scientific name,
  description, quick facts).

## Objective

Build Map2 inside this repository as a new `/map2` route, without modifying or removing the
existing Unity-powered `/map` experience. The new experience uses:

- **PixiJS** for the illustrated 2D garden map, station pins, pan/zoom and pointer interaction.
- **React DOM** for station cards, species details, dialogs, forms and accessibility fallbacks.
- **Three.js** (React Three Fiber + Drei) only for the expanded species viewer, loaded on demand.

## Confirmed product scope

1. Retain the existing `/map` route and Unity/WebGL build unchanged.
2. Add a separate `/map2` experience, reachable directly; **no public navigation change** in v1.
3. A station can represent one or more plant/orchid species.
4. Clicking a station pin opens a station information popup matching Figma `362:321`: photo,
   station name, description, and notable species.
5. The station popup includes a **View 3D** action that opens a **separate** 3D viewer popup
   matching Figma `329:1431` — rotate, zoom, reset, and clickable hotspots.
6. Clicking a 3D hotspot opens that hotspot's own small information popup inside the viewer.
7. Administrators can create/edit stations, place them on the map, associate species, upload
   media and 3D models, and publish/unpublish content.
8. V1 seeds temporary station/species content generated during implementation; the admin is the
   long-term content source.

## Confirmed decisions (2026-10-27)

- **Map artwork:** reuse the current station-map illustration (`Assets/Images/map.png` in the
  Unity repo) and its pin art. No new Figma map export.
- **Stations:** keep the five established map positions, taken from
  `Assets/Game/Editor/MapSceneBuilder.cs` and normalized against the `2497×2719` artwork:
  `(.2453,.6786)`, `(.2036,.7742)`, `(.2565,.3137)`, `(.4632,.2725)`, `(.6938,.2387)`.
- **Station/species model:** one-to-many is supported (a station has many plants; a plant can be
  at many stations). **Only plants own 3D models** — stations never do.
- **3D models:** five objects in `Assets/Models/3dMBG.blend` (Unity map repo):

  | Station | Blender group | Objects | Subject |
  |---|---|---|---|
  | 1 | `palm` | `geometry_0` | green palm/fern-like plant |
  | 2 | `red-bloom` | `Mesh` | red flower cluster |
  | 3 | `vanilla` | `Mesh.001` | green pod pair (vanilla-like) |
  | 4 | `rafflesia` | `Object_4`, `Object_5`, `Object_6` | rafflesia bloom |
  | 5 | `pavilion` | `Mesh.002` | garden pavilion |

  The pavilion was exported as a **temporary test model** and is not used: station models were
  removed (migration `0007`), so every 3D viewer describes a plant.
- **Model pipeline:** export each group from the `.blend` with Blender headless (normalized
  bounds, max dimension 1, bottom at origin), cap textures at 1024 px, compress geometry with
  Draco, and publish a transparent poster render. The `.blend` stays in the Unity repo and is
  never uploaded publicly.
- **V1 hotspots:** included, not deferred. Seeded hotspot positions live in the database and
  can be edited by an admin; final per-model placement is refined during implementation.
- **Seed content:** generated for this build and clearly treated as replaceable through admin.
- **Review path:** `/map2` is now the public **Explore Map** target (2026-10-27). `/map` remains
  available directly and unchanged.


## Architecture decisions

### Application placement

- Implement Map2 directly in the existing Next.js 16 App Router application; no second app,
  iframe, deployment, auth flow or database.
- Add `pixi.js`, `three` and `@react-three/fiber` to the existing dependencies. Canvas code
  stays in Client Components; the Three.js viewer is dynamically imported. Pan/zoom bounds are
  implemented locally in the Pixi scene rather than adding a viewport library.
- The empty sibling `Makiling Botanic Garden Map 2` folder is not a production source directory.
  Do not copy Unity output, regenerate Unity assets, or create a second build pipeline.
- Map2 reuses the existing same-origin Next server, Postgres, `/uploads` Coolify volume,
  `/admin`, nginx and GitHub/Coolify deployment.

### Rendering boundaries

- The PixiJS map and Three.js viewer are separate client components with separate canvases; the
  3D viewer is never initialized while a visitor only navigates the map.
- Cards, dialogs and hotspots stay in React DOM, never inside either canvas: real focus
  management, semantic controls and screen-reader content.
- PixiJS handles drag-pan, wheel/pinch zoom, bounds and resize directly in the map scene.
- React Three Fiber handles orbit controls, lighting, GLB loading, loading/error states and a
  reset-view action. Hotspot anchors are projected from model space to screen space and drawn as
  DOM buttons.

### Asset format and performance

- Base illustration and pin art are optimized WebP/PNG served as ordinary web media.
- Blender is the authoring source; publish one web-ready **GLB** per species.
- Model publishing checklist: baked PBR materials, texture-size limits, sane polygon budget, no
  unused cameras/lights, stable model origin, tested mobile load time.
- Export GLBs from Blender headless: normalize the model to a 1-unit max dimension with its base
  at the origin, cap textures at 1024 px, and enable Draco geometry compression. Copy the Draco
  decoder from `three` into `public/` so the viewer needs no CDN. Keep the `.blend` source outside
  public uploads.
- Store a poster image with every model; use it as the fallback for reduced-motion users, load
  failures and slow connections.

## Data model

Extend the existing Postgres database with a new ordered migration. Do not overload `species` with
station-specific fields.

### `map2_stations`

- `id`, `title`, `description`, `photo_path`, `photo_alt`
- `map_x`, `map_y` — normalized `0..1` coordinates relative to the map image's intrinsic size
- `position` (admin order), `published`, timestamps

### `species` additions

Reuse existing species records; add only optional profile/model fields:

- `bloom_season`, `conservation_status`
- `model_path`, `model_poster_path`
- `model_scale`, `model_rotation_y`, `model_camera_distance`

The public species listing must stay backward compatible when these are null.

### `map2_station_species`

Join table supporting one-to-many and future many-to-many station/species links:

- `station_id`, `species_id`, `position`
- optional `is_featured` (primary species shown in the station card)
- unique station/species pair, cascading foreign keys

### `species_model_hotspots`

Included in v1. Each hotspot belongs to one species:

- `id`, `species_id`, `label`, `description`
- `x`, `y`, `z` — model-space anchor, normalized to the exported model's `0..1` bounds
- `position` (display/tab order)
- cascading delete with the species

The viewer projects anchors onto the canvas and renders them as DOM buttons; clicking one opens a
small hotspot popup inside the 3D viewer. Position edits never require re-exporting the model.


## Public APIs and content loading

1. `app/map2/page.jsx` (dynamic server component) gets a sanitized published payload from
   `lib/map2.js` and passes it to `Map2Client`; no extra JSON round trip for the first render.
2. Add a public read-only route handler only if refresh, external consumers or filtering later
   require it. It exposes only public fields and public upload URLs.
3. Stable deep-link state: `/map2?station=<id>&species=<id>`.
4. Opening/closing cards updates history without reloads so Back and Escape behave predictably.

## Admin implementation

1. Add an **Map2 Stations** section to the protected `/admin` area.
2. Station list, create, edit, publish, delete and reorder flows follow the existing Server
   Action, inline-validation, SaveToast and redirect-after-delete patterns.
3. Visual placement editor:
   - render the exact Map2 base image in a contained responsive canvas;
   - click or drag the marker to set normalized coordinates;
   - show live percentage/coordinate values and a preview pin;
   - enforce bounds and save only valid positions.
4. Extend the species editor with profile facts, model controls and model/poster uploads.
   Model uploads are admin-only and validate extension, MIME type, file signature where
   feasible, size and final stored path.
5. The station editor searches/selects existing species and orders them. Species text and model
   fields are never duplicated onto the station.
6. Media lives in the persistent `/uploads/` volume; add `/uploads/models/` and nginx cache rules
   suited to versioned GLB/KTX2 assets. Deleting/replacing media must not orphan files or break a
   still-referenced station/species.

## Delivery phases

### Phase 1 — Foundation and visual map

1. Create branch `feat/map2-pixijs-threejs`.
2. Install the rendering packages here; commit the lockfile with the feature.
3. Add `app/map2/page.jsx` (dynamic) and client components under `app/map2/`:
   - `Map2Client.jsx` — selection, URL state, responsive UI orchestration
   - `GardenMap.jsx` — Pixi application lifecycle and viewport
   - `StationMarker.jsx` — Pixi marker display/pointer behavior
   - `StationCard.jsx` — accessible DOM station card
   - `SpeciesProfile.jsx` — profile dialog / mobile full-screen layout
   - `ModelViewer.jsx` — lazily imported R3F scene
4. Reuse `SiteNav`, `SiteFooter`, `getSiteSettings`, layout conventions and `app/globals.css`
   tokens. Route-specific CSS for Map2; do not churn the stable `/map` styles.
5. Use the approved Map2 base-map and marker assets. Implement responsive canvas sizing, bounded
   drag-pan, wheel/pinch zoom, working zoom buttons, and a static DOM fallback if WebGL/Pixi
   cannot initialize.
6. Start with local typed fixtures for the five known stations, isolated behind the final
   `Map2Station`/`Map2Species` shape so database integration swaps the source, not components.

### Phase 2 — Station interaction and Figma UI

1. Hover/focus/selected marker states, generous hit targets, keyboard selection.
2. Build the `362:321` station card: photo fallback, station title, description, notable plants,
   close control, species/profile action.
3. Responsive behavior: overlay/bottom sheet on small screens, always with a dismiss path.
4. Deep-link state plus Escape/outside-click handling that does not interfere with map drags.

### Phase 3 — Three.js species viewer

1. Build the `329:1431` profile as an accessible dialog (mobile: full-screen) with the facts panel.
2. Dynamically import the Three.js/R3F viewer only after the station popup's **View 3D** action is
   used.
3. GLB loading with progress, poster fallback, load-error UI, rotate/zoom, reset camera, and
   pointer/touch gesture conflict handling.
4. Frame models with admin-configured transform/camera values; do not rely on Blender export
   scale alone.
5. Implement v1 hotspots: project DB-stored model-space anchors to DOM buttons, keep them aligned
   while orbiting, and open a hotspot information popup on click.


### Phase 4 — Database, uploads and admin integration

1. Add migration `0006_map2` to `db/migrations.mjs`: stations, the join table, nullable species
   profile/model fields, indexes, foreign keys, `CHECK` constraints for normalized coordinates,
   cascading joins. Legacy Unity data untouched.
2. Create `lib/map2.js` for public shaping and admin CRUD. Extend `lib/species.js` only for general
   species profile/model properties.
3. Extend the media service and `/api/media` with distinct, explicitly validated image and model
   modes. Add `stations` and `models` folders; accept only GLB initially with a deliberate size
   limit, random names, and safe deletion/reference checks.
4. Add the station admin (now `/admin/map/stations`, + `/new`, `/[id]`) using `AdminShell`, Server
   Actions, auth guard, inline errors, SaveToast and redirect-after-delete.
5. Build the placement picker as a client component: click/drag over the exact map image, convert
   pixels ↔ normalized coordinates, clamp to `0..1`, live preview.
6. Extend the species form/actions with profile facts, model/poster fields and viewer transform
   values. Species must still publish and render on `/species` with no model.
7. Station/species association editor: search/select, primary species, display order (now
   editable from both the station and plant sides in `/admin/map`). Revalidate
   `/map2`, `/admin/map/stations`, `/admin/map/plants` and the relevant public routes on
   save/delete/reorder.
8. Replace fixtures with `getPublicMap2Data`; create the five live stations via the admin; verify
   unpublished, missing-image and model-less cases.
9. Keep the nav's Explore Map link on `/map` until Map2 is accepted. Expose `/map2` directly for
   review; switch navigation/CTAs only in a deliberate follow-up.

### Phase 5 — Hardening, fidelity and release

1. Test desktop, touch/mobile, keyboard, screen-reader fallback, narrow layouts, slow network/model
   failures and browsers with WebGL disabled.
2. Measure first map render, JS bundle size, map texture size, model download, FPS and memory on
   representative mobile hardware.
3. Add automated tests for normalized-coordinate conversion, payload shaping, authorization,
   upload validation and action validation.
4. Verify `npm run build`; confirm `/map` still renders the unchanged Unity station map.
5. Compare desktop and mobile output against `362:321` and `329:1431`, resolve or document
   deviations, and open a PR (test steps + inline evidence per `AGENTS.md`).

## Acceptance criteria

- `/map` remains functional and unchanged.
- `/map2` renders an interactive, responsive PixiJS map without loading Three.js or any GLB until
  a species viewer is requested.
- Each published station opens the intended card and links to its published species.
- Each profile shows its Blender-derived GLB with rotate, zoom, reset, loading and fallback states.
- An administrator can add/edit/publish a station, place it visually, associate species, edit the
  profile and attach/replace a 3D model with no code deployment.
- Unpublished stations/species and invalid/deleted media never appear publicly.
- Usable with pointer, touch, keyboard, and no-WebGL/failed-model fallbacks.

## Decisions settled at implementation start

1. Map artwork and pins come from the existing Unity project (`map.png`, `map-pin.png`).
2. Published GLBs are capped at **15 MB** each after Draco compression and 1024 px texture
   reduction; models over the cap are rejected by upload validation.
3. Hotspots are in v1. They are seeded per model and editable by an admin.

## Accepted deviations (fidelity)

- **Station plates and zoom controls.** Figma `300:659` uses 48px station plates and a 122px
  zoom pill. Map2 overlays the existing Unity station artwork, so 18px plates and the site's
  44px round zoom buttons are used; plates are hidden below 700px to avoid collisions. The
  Figma map's baked plates would duplicate the artwork's own labels.
- **Hotspots collapse to dots.** Labels appear on hover/focus/tap (and stay visible for the
  selected hotspot) so adjacent anchors do not overlap on small models.
- **Station card additions.** The close button and "View in 3D"/"Close" row are not in
  `362:321` (the frame ends at the plant list); they are required for interaction. The card uses
  the frame's uniform 27px child gap.
- **Profile additions.** Close button, full-screen backdrop, "Reset view" and the drag hint are
  not in `329:1431`. With the frame's 64/80px padding and 48px gap, the model column resolves to
  ~659px rather than the frame's 680px (the frame's own 680+48+500 columns exceed its 1367px
  width after padding).
- **Type substitution.** ITC Flora Bold is replaced by the site display font (decisions above).
- **Seed content and imagery.** Station/species copy and card crops are temporary; the Figma
  placeholder copy and zone photographs are not used.
- **Species card actions (2026-10-27).** `/species` lists only species linked to a published
  station, so every card has exactly one right-aligned action: “View 3D profile” when the plant
  has a model, otherwise “Find on map”. This matches the Figma card `347:688`'s single
  right-aligned affordance; the label is restored to the frame's “View 3D profile”, and “Find on
  map” (→ `/map2?station=<id>`) is the one new label the frame has no counterpart for.

## Out of scope

- Removing or rewriting `/map`, `public/build/` (Unity), or the separate Unity repo.
- Editing Unity scenes/scripts to support Map2.
- Replacing Map2 in the public navigation before it is reviewed and accepted.
