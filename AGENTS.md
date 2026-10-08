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

Live at **https://makilingbotanicgardens.com**. The container listens on port 80; Coolify publishes
it on host port **3000**, and a Cloudflare Tunnel (the `cloudflared` container on the Proxmox
host) routes the public hostname to that host port. The tunnel targets the host port
directly, **not** Coolify's Traefik proxy, which forces HTTPS and would loop against the
tunnel's HTTP origin.

- `Dockerfile` is multi-stage (node build → `nginx:alpine`); `nginx.conf` handles clean
  routes, `application/wasm`, `gzip_static`, and cache headers.
- Coolify: project **Makiling Botanic Garden**, app **makiling-botanic-garden-website**
  (`h8nc00illlc0twufjfgve7cn`), Build Pack **Dockerfile**, `ports_exposes 80`,
  `ports_mappings 3000:80`, Git LFS enabled, repo access via an SSH deploy key.
  Redeploy with `npm run deploy` (`scripts/deploy.mjs`): it triggers a Coolify build and
  waits for the result, refuses to run with unpushed commits, and does not commit/push.
- Keep Coolify's force-HTTPS **off** (app `is_force_https_enabled=false`, server proxy
  `redirect_enabled=false`); re-enabling either breaks the tunnel with a redirect loop.
- New routes need no config (the `.html` fallback covers them); changing URL shape means
  updating `try_files` in `nginx.conf`.
- The Dockerfile fails fast with a clear message if the Unity binaries are LFS pointers.

## Design fidelity (required)

The HI-FRAME Figma file is the design source of truth. `docs/PAGES_SPEC.md` maps each page to
its Figma node and records the accepted decisions/deviations.

**After implementing or changing any page or shared component that has a Figma design, run the
`figma-fidelity` subagent before reporting the work done.** It is a read-only auditor
(`.opencode/agents/figma-fidelity.md`) that compares the implemented page against the Figma
frame — structure, copy, colors, font sizes/weights, spacing, states — and reports mismatches
with file:line references.

- Resolve every `MISMATCH` / `PARTIAL` finding, or record it as an accepted deviation in
  `docs/PAGES_SPEC.md` → Decisions with a reason.
- Do not treat documented decisions (visible placeholders, non-navigating species cards,
  deferred pages, forms UI-only) as failures.
- Include the audit outcome in `docs/HANDOFF.md` and, when a PR is open, in the PR description.

If the named subagent is not yet registered in the current session (new agents are picked up
in a new session), run the equivalent audit via the `general` subagent with the same
instructions from `.opencode/agents/figma-fidelity.md`.

## Conventions

- Nav links to unbuilt pages (About MBG, Species & Plants, Rentals, Inquiries) and "Book a
  Visit" are intentionally inert `#` until those designs exist — don't wire them up unprompted.
- Do not auto-commit or auto-push. Finish and self-verify a milestone, then wait for the
  user's manual verification before committing.
