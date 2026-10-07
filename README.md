# Makiling Botanic Garden — Website

Static Next.js site that embeds the Unity WebGL build of the garden map.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

The embedded app is served from `public/build/` (produced by the Unity project and
copied here). Without it, the iframe will be blank.

## Build (static export)

```bash
npm run build     # outputs ./out
npm run preview   # serves ./out locally
```

## Live site

**https://makilingbotanicgardens.com** — hosted on self-hosted Coolify as a Docker container
(`Dockerfile` → `nginx:alpine`, published on host port `3000`) behind a Cloudflare
Tunnel. Deployment details are in `AGENTS.md`.

Redeploy with `npm run deploy` — it triggers a Coolify build and waits for the result.
It deploys whatever is pushed to `origin/main`, so commit and push first (the script
refuses to run with unpushed commits).

## Notes

- The Unity build lives at `public/build/index.html` (+ `Build/`), served from the
  same origin as the page.
- `public/build/index.html` contains a `<base href="/build/">` tag (not emitted by
  Unity). It keeps the build's relative asset paths working when a host rewrites
  `/build/index.html` to `/build`. **Re-add it after regenerating the Unity build.**
- The map iframe is attached lazily and asks the Unity page to fill the frame
  (see `app/MapEmbed.jsx`).
- There is no website↔Unity messaging yet. The admin dashboard (plant data) is a
  later milestone.
