<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Makiling Botanic Garden — Website

Static Next.js 16 (App Router) site that embeds a Unity WebGL garden map. `README.md`
has the embed/build notes.

## Commands

- `npm run dev` — dev server on :3000.
- `npm run build` — static export to `out/`. This is the only verification step: there
  is **no lint, test, or typecheck script**.
- `npm run preview` — `npx serve out`.

`next build` fetches Inter via `next/font/google`, so builds need outbound network.

## Static export — hard constraints

`next.config.mjs` sets `output: "export"` and `images.unoptimized`; there is no server
runtime.

- Do **not** add route handlers, server actions, middleware, `getServerSideProps`, or
  anything needing `next/image` optimization — it breaks the export.
- Routes export as flat files: `/` → `out/index.html`, `/map` → `out/map.html`. Any host
  serving `out/` must fall back to `$uri.html` for clean URLs.
- `jsconfig.json` defines the `@/*` alias, but existing code uses relative imports.

## Unity map (Git LFS)

The Unity build is produced in a **separate repo** and copied into `public/build/`; it is
not built here.

- `public/build/Build/WebGL.wasm` (~36 MB) and `WebGL.data` (~16 MB) are Git LFS objects
  (`.gitattributes`). A clone/builder without LFS ships ~130-byte pointer files and a
  blank map.
- `public/build/index.html` is generated output with a **hand-added `<base href="/build/">`**.
  It pins the build's relative asset paths. **Re-add it after regenerating the Unity build.**
- `app/MapEmbed.jsx` lazily attaches `/build/index.html` in a same-origin iframe and injects
  CSS so the Unity canvas fills the frame with no chrome.

## Related Unity project

The map is built in a separate repo, `github.com/eydamson-dev/Makiling-Botanic-Garden-Map`
(locally a sibling: `../Makiling Botanic Garden Map`). It has its own `AGENTS.md`,
`docs/TECHNICAL_SPEC.md`, `docs/PLAN.md`, and `docs/HANDOFF.md` — consult those for map
internals instead of working from this repo's copy.

- Unity `6000.6.4f1` (URP + Input System); scene `Assets/Scenes/map.unity`; Web build
  profiles in `Assets/Settings/Build Profiles/`.
- A map update is built to the Unity repo's `Builds/WebGL/`, then copied into this repo's
  `public/build/` and the `<base href="/build/">` is re-added (see above). There is no
  automated copy step.
- Plant data is local `PlantDefinition` ScriptableObjects; there is no API or admin
  backend yet.
- URP post-processing is **disabled** on the map camera: it breaks WebGL rendering
  (shader stripping). Don't re-enable it without re-testing in a browser.

## Deployment (Coolify)

- `Dockerfile` is multi-stage (node build → `nginx:alpine`) and serves port **80**;
  `nginx.conf` handles clean routes, `application/wasm`, `gzip_static`, and cache headers.
- Coolify app settings: Build Pack **Dockerfile**, port **80**, Git LFS enabled on the app
  with `git-lfs` installed on the host.
- New routes need no config (the `.html` fallback covers them); changing URL shape means
  updating `try_files` in `nginx.conf`.
- The Dockerfile fails fast with a clear message if the Unity binaries are LFS pointers.

## Conventions

- Nav links to unbuilt pages (About MBG, Species & Plants, Rentals, Inquiries) and "Book a
  Visit" are intentionally inert `#` until those designs exist — don't wire them up unprompted.
- Do not auto-commit or auto-push. Finish and self-verify a milestone, then wait for the
  user's manual verification before committing.
