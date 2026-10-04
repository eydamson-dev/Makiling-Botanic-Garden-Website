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

## Notes

- The Unity build lives at `public/build/index.html` (+ `Build/`), served from the
  same origin as the page.
- There is no website↔Unity messaging yet. The admin dashboard (plant data) is a
  later milestone.
