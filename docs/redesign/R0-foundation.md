# R0 — Foundation (detailed plan)

Status: **approved by the owner** (2026-12-05).

## Header

- **Delivers:** the shared pieces every later milestone builds on:
  1. the source assets (`map.glb`, three `.blend` files) under `assets/source/` in Git LFS;
  2. ITC Flora (Flora Std Medium/Bold) self-hosted through `next/font/local`, replacing Inter
     as the display face;
  3. the nav's fifth link "FAQ’s" → `/faq`. The current Inquiries page moves to `/faq` unchanged,
     and `/inquiries` and `/dos-and-donts` 308-redirect there;
  4. the new footer (mountain band, logo + brand, Explore + Contact columns; no newsletter,
     no Privacy/Terms, no Visit column) on every public page;
  5. the shared forest backdrop (`ForestBackdrop`) on all six public pages, and the
     `CurvedTitle` (SVG `textPath`) component, which no page uses yet.
- **Dependencies:** none. R0 is the first milestone. Planning (P, PR #19) is merged into
  `feat/redesign`, and its row is set to *Merged* in the approval commit.
- **Branch:** `feat/foundation-redesign`, cut from `origin/feat/redesign` at **`201da4a`**.
  **PR target:** `feat/redesign`, not `main`.
- **Base commit for every `file:line` below:** `201da4a`. grunt checked every reference at that
  commit during planning. Work through the tasks in order: a task's line numbers are valid
  only until an earlier task in the same file shifts them, so later tasks also name the rule or
  component to find.
- **Read first (build session):** `AGENTS.md`, the vault project note's Traps and Handoff,
  `docs/REDESIGN_PLAN.md` (Decisions, R0 checklist, Risks) and this file.

## Progress

Each task's commit updates its row here and the **Status** line under its heading.
✅ done · 🟡 in progress · ⬜ not started. Each task also leaves old-vs-new evidence in
its own folder, `docs/evidence/r0/t<k>/` (`AGENTS.md` → *Git workflow*): `t1/t1-assets-compare.md`;
`t2/t2-<page>-compare.jpg` for the six pages; `t3/t3-faq-compare.jpg` and `t3/t3-routes-compare.md`
(backfilled 2026-12-05 with `scripts/evidence/compare.sh`). From T5 on, a task that changes a page
also gets `t<k>-<page>-figma.jpg` (Old | New | Figma, changes boxed; `AGENTS.md` → *Git workflow*).
T1–T4 are not backfilled (owner, 2026-12-06). The pre-R0 shots are in
`docs/evidence/r0/baseline/`. **Model** is the recommended Claude model and
effort level (`/model`, `/effort`) for the build session. Haiku 5.5: mechanical, fully
specified work. Sonnet 5.5: multi-file edits with routine verification. Opus 5.5:
layout/stacking judgment and visual fidelity against Figma. Effort low: run the steps as
written; medium: routine checks; high: reason about side effects before editing.

| Task | Model | Status | Commit | Outcome |
|------|-------|--------|--------|---------|
| T1 Source assets → `assets/source/` (LFS) | Haiku · low | ✅ Done | `d3147e6` | 4 files in LFS; all checks pass |
| T2 ITC Flora via `next/font/local` | Sonnet · medium | ✅ Done | `bd14f9b` | Flora loads and renders; no overflow at 1440/1080/390 |
| T3 `/faq` route, nav link, redirects | Sonnet · medium | ✅ Done | `e32194b` | Redirects, nav, form and Book Now checks pass |
| T4 New footer | Opus · high | ✅ Done | `8ddd1d4`, `dbd3e5f` | Footer matches `662:6865` (263 + 372 px at 1440, after T8's fix); stacks at 1080/390; Landing composition unchanged |
| T5 Forest backdrop | Opus · high | ✅ Done | `e6ca27e` | One backdrop on all six pages; heights and shades as in the table; overlays, iframe and mobile menu still on top |
| T6 `CurvedTitle` | Sonnet · medium | ✅ Done | `b05707c` | Both titles follow their curves at 1440/390; one accessible name each; build passes |
| T7 figma-fidelity agent | Haiku · low | ✅ Done | `817580a`, follow-up (below) | `.claude/agents/figma-fidelity.md` added; both copies repointed at `REDESIGN_PLAN` and RESULT `546:225` (node map, citations, Flora); bodies identical |
| T8 Docs, audit, evidence, PR | Opus · high | ✅ Done | `3d4418a`, docs commits | Audit: 6 findings, 5 fixed (`3d4418a`), the rest recorded; evidence in `t8/`; build passes; [PR #23](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/23) |

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R0 Foundation** | First milestone; everything depends on it | Owner, 2026-12-05 (`/plan-milestone` target question) |
| D2 | The forest backdrop goes on **all six public pages now** (`/`, `/about`, `/species`, `/faq`, `/map`, `/map2`), replacing each page's own background photo | The Figma puts it behind every page; one consistent look on `feat/redesign` from R0 on | Owner, 2026-12-05 (recommended: About/Species/FAQ only) |
| D3 | `CurvedTitle` is **built and verified on a scratch page that is never committed**; no page uses it in R0. R4 (About hero) and R5 (FAQ header) use it first | The curved titles' copy belongs to R4/R5; R0 only needs a proven component | Owner, 2026-12-05 |
| D4 | Footer Contact column is **hard-coded from Figma** (Viber +639399845991, Facebook: UPLB Makiling Botanic Gardens, Email mcme.uplb@up.edu.ph, address), not read from `site_settings` | Owner's choice; the footer has no data dependency. Accepted risk: it can drift from the FAQ contact card, which still reads `site_settings` | Owner, 2026-12-05 (recommended: admin settings) |
| D5 | Source assets are **downloaded on every clone and deploy** (no `.lfsconfig` fetch exclusion) | Owner's choice: simpler, at about 44 MB of LFS transfer per Coolify build. `.dockerignore` still keeps them out of the Docker build context | Owner, 2026-12-05 (recommended: `.lfsconfig fetchexclude`) |
| D6 | `/faq` in R0 is the **current Inquiries page moved as-is** (FAQ, Do's & Don'ts, inquiry form, contact card), with its heading and metadata renamed to FAQ’s | The checklist redirects `/inquiries` → `/faq` in R0, so `/faq` must exist. R5 rebuilds the page and removes the form | Follows from the R0 checklist; planner |
| D7 | The backdrop photo is the existing **`public/images/hero.jpg`** (same image as Figma fill `77b8203e…`; checked pixel-wise). `about-background.jpg` (a duplicate), `inquiries-background.jpg` and `map/forest-bg.webp` become unused and are deleted | No new image asset. A WebP re-encode was measured larger (612 KB versus the 571 KB JPEG), so the JPEG stays | Planner |
| D8 | The logo stays **`public/images/logo-mark.png`** (identical to the Figma nav/footer image fills) | No new asset | Planner |
| D9 | The footer's mountain band is a **new SVG exported from Figma node `662:6866`** to `public/images/decor/footer-mountain.svg`. The old bands (`decor/mountain-band.svg`, `decor/mountain-band-inquiries.svg`, `map/mountain-footer.svg`) and their per-page markup/CSS are removed | The band is now part of the footer, as in Figma frames `662:6865`/`662:6938`/`662:7011`/`506:689` | Planner |
| D10 | `SiteFooter({ band = true })`. **Landing passes `band={false}`** and keeps its own `wave-footer.svg` decor until R3 | Figma's Landing footer (`506:717`) has no mountain band; its cream lines cross the visitor photo, which is R3 work | Planner |
| D11 | Source files are renamed to kebab-case on the move (`jadevine-house.blend`, `donaluz-sample-plant.blend`, `sample-plants-multiple.blend`); `map.glb` keeps its name | Spaces and parentheses break the R1 shell pipeline | Planner |
| D12 | The display face is ITC Flora through **one** `next/font/local` call (`--font-flora`) and the existing `--font-display` / `--font-script` variables, with Inter as the per-glyph fallback | REDESIGN_PLAN Decision "Heading font": swappable in one change | REDESIGN_PLAN, 2026-12-05 |
| D13 | Add **`.claude/agents/figma-fidelity.md`** (Claude Code copy of the OpenCode auditor) and point both copies at `docs/REDESIGN_PLAN.md` and section `546:225` | The required audit has no Claude Code agent, and the existing one still treats `docs/REBRAND_PLAN.md` as its source of truth, so it would flag the redesign as mismatches | Planner (new tooling, flagged for review) |
| D14 | Build order after R0 is **R4 → R5 → R3 → R2 → R1**: the 3D map comes last. Nothing in R0 changes. `/map` and `/map2` keep the old maps (with the new backdrop and footer) until R1 | Owner wants the website pages before the map | Owner, 2026-12-05 (recorded in `docs/REDESIGN_PLAN.md` with the interim Landing-map and Species-area decisions) |

No departures from `docs/REDESIGN_PLAN.md` Decisions. Additions to it (D4, and the `/faq`
interim note from D6) are made in T8.

## Scope

In scope: the five R0 checklist items (see Traceability), plus D7–D13.

**Excluded** (owned by later milestones):

- Any page's content or layout beyond swapping its background and its footer band: Landing
  sections, the hero copy and the `.landing .footer` absolute composition (R3); About sections
  (R4); the FAQ page redesign, the curved FAQ title, form/API/inbox removal and the `inquiries`
  table drop (R5); the 3D map, `/map2` → `/map` and the nav's Explore Map href (R1).
- Nav "Explore Map" keeps pointing to `/map2` (R1 changes it).
- The `inquiries-page` / `inquiries-*` CSS class names stay (R5 rewrites that page).
- Font licensing (Ship revisits it).

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`, section `546:225` "RESULT" on canvas `267:179`.

| Item | Node(s) | Spec |
|------|---------|------|
| Nav bar (component) | `358:340`; instances `593:1066` (Landing), `358:463` (About), `358:444` (Species), `358:341` (FAQ), `593:1122` (Map) | 1440×118, padding 21/80, fill `rgba(32,46,19,.94)` (Landing instance: `rgba(26,37,15,.94)`), shadow `0 4px 4px rgba(32,46,19,.6)` |
| Nav brand | `I593:1066;358:218` logo 66×71, `…;358:219` wordmark | Wordmark ITC Flora Bold 22, `#FFFFFF`, gap 28 |
| Nav links | `…;358:220` (gap 26); items `…;358:221`–`358:225` | Home, About, Explore Map, Species & Plants, **FAQ’s**. Inter 14: default `#BBBB78` Regular 400; active/hover `#FFFFFF` Semi Bold 600 (component set `282:738`) |
| Book Now | `293:24` (`293:23` default, `293:22` hover) | Default: white fill, text `rgba(32,46,19,.87)` Inter Bold 14, padding 14/28, radius 5. Hover: fill `#F091AB`, 1px `#5A0F0F` border, white text |
| Footer block (inner pages) | `662:6865` (About), `662:6938` (Species), `662:7011` (FAQ), `506:689` (Map) | Column: mountain band `662:6866` 1440×263, then New Footer |
| Mountain band | `662:6866` | Dark wave (`#202E13` + 20% black) with cream scribble lines; transparent above the wave |
| New Footer (component) | `662:6401` | Fill `#1A250F`, padding 47/64/32 (inner-page instances `662:6869`, `662:6942`, `662:7015`: **0**/64/32), inner 1308 wide, row padding 0/27, gap 133 |
| Footer brand | `662:6308`–`662:6314` | Logo 141×150 (10px frame padding); "MBG Botanic Gardens" ITC Flora Bold 22 `#F2EEDD`; gap 6; "© 2026 MBG Botanic Gardens. All rights reserved." Inter 14/20 `#C9CDB5` |
| Footer Explore column | `662:6317`–`662:6323` | Width 195, right-aligned, gap 12. Title "EXPLORE" Inter Semi Bold 13, +0.04em, uppercase, `#C9CDB5`. Links Home, About, Explore Map, Species & Plants: Inter Light 300 14 `#BBBB78`; hover `#F2EEDD` Regular 400 (component set `298:90`) |
| Footer Contact column | `662:6324`–`662:6329` | Width 368, same styles. "Viber: +639399845991", "Facebook: UPLB Makiling Botanic Gardens", "Email: mcme.uplb@up.edu.ph" (link component), "Makiling Botanic Garden, UPLB, Los Baños, Laguna" (plain text) |
| Landing footer | `506:717` / `506:767` | Same New Footer without the mountain band (D10) |
| Forest backdrop | Landing `270:409` (h 1508, overlay `rgba(0,0,0,.52)`→`rgba(32,46,19,.52)`); About page fill (photo cover, full page; **corrected in T8:** `rgba(18,21,15,.37)` over a fade `rgba(123,161,90,0)` → `rgba(32,46,19,.7)` at 74%); Species `553:1291` (h 2250, .69); FAQ `553:1296` (h 3221, .69); Map `553:1284` (h 2487, .77) | Same photo, imageRef `77b8203e…` = `public/images/hero.jpg` |
| Curved titles (reference only) | `572:918` About "WANT TO KNOW ABOUT MBG?" (TEXT_PATH, Flora Bold 64, `#E9E991`, +0.01em, uppercase); `606:1096` FAQ "Quick answers before you ask!"; `275:672` / `275:676` Landing captions (Flora Bold 48, lowercase) | Used by R3/R4/R5, not wired in R0 |

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T8):

1. **Backdrop overlay formula:** every page uses Figma's gradient form
   `rgba(0,0,0,s)` → `rgba(32,46,19,s)` with the page's shade `s`. About's flat
   `rgba(23,32,14,.62)` becomes that gradient with `s = .62`. One component, visually equivalent.
2. **Backdrop bottom edge:** a 240px fade into `--green-deep` where the photo ends, instead
   of Figma's hard edge. Below the photo, the current page content does not always cover that
   edge.
3. **Contact links:** Viber renders as `tel:+639399845991` and Email as
   `mailto:mcme.uplb@up.edu.ph`. Facebook renders as plain text, because Figma gives no page
   URL (open item for MBG).
4. **Responsive nav/footer:** Figma has 1440 frames only. The nav keeps its existing ≤1080px
   menu. The footer stacks as specified in T4.
5. **`/faq` content:** the page keeps its current Inquiries sections until R5 (D6). Only the
   nav, footer and backdrop are audited against Figma in R0.
6. **Nav "Explore Map" → `/map2`** until R1.

T8's audit added three more (Book Now border, Landing light overlay `271:430`, footer row
height); all nine are in `docs/REDESIGN_PLAN.md` → *Accepted deviations*. Deviation 1 there
no longer covers About, which T8 matched to its frame.

## Routes and redirects

| Path | Old path | Status | Access | Task |
|------|----------|--------|--------|------|
| `/faq` (new; moved page) | `/inquiries` | 200 | public | T3 |
| `/inquiries` → `/faq` | — | 308 (`permanent: true`) | public | T3 |
| `/dos-and-donts` → `/faq` (was → `/inquiries`) | — | 308, one hop | public | T3 |
| `/admin/inquiries*`, `POST /api/inquiries` | — | unchanged | admin / public API | — |

## Data, migrations and seed

**None.** No migration, no `site_settings` key, no change to `db/content-defaults.mjs` values
or `scripts/seed.mjs`. The comment at `db/content-defaults.mjs:267` is reworded in T3.

## New dependencies and assets

- **npm packages:** none (`next/font/local` ships with Next).
- **Assets:** `app/fonts/FloraStd-Bold.woff2` and `app/fonts/FloraStd-Medium.woff2`
  (owner-supplied; web use is unlicensed, accepted by the owner 2026-12-05, see
  `docs/REDESIGN_PLAN.md`); `public/images/decor/footer-mountain.svg` (Figma export of
  `662:6866`, about 14 KB); `assets/source/*` (owner-supplied, Git LFS, about 44 MB; LFS on
  every clone and deploy is owner-accepted per D5).
- **Services:** none.

## Files

New: `app/fonts/FloraStd-Bold.woff2`, `app/fonts/FloraStd-Medium.woff2`, `app/faq/page.jsx`
(moved), `app/ForestBackdrop.jsx`, `app/CurvedTitle.jsx`,
`public/images/decor/footer-mountain.svg`, `assets/source/map.glb`,
`assets/source/jadevine-house.blend`, `assets/source/donaluz-sample-plant.blend`,
`assets/source/sample-plants-multiple.blend`, `.claude/agents/figma-fidelity.md`,
`docs/evidence/r0/<task>/*` and `docs/evidence/r0/baseline/*` (`.png`, `.jpg` comparisons, `.md` command output).

Changed: `.gitattributes`, `.dockerignore`, `app/layout.jsx`, `app/globals.css`,
`app/pages.css`, `app/SiteNav.jsx`, `app/SiteFooter.jsx`, `app/page.jsx`,
`app/about/page.jsx`, `app/species/page.jsx`, `app/map/page.jsx`, `app/map2/page.jsx`,
`next.config.mjs`, `lib/content.js`, `db/content-defaults.mjs`, `app/admin/SettingsForm.jsx`,
`app/admin/faqs/page.jsx`, `.opencode/agents/figma-fidelity.md`, `AGENTS.md`, `README.md`,
`docs/REDESIGN_PLAN.md`.

Deleted: `app/inquiries/page.jsx` (moved), `public/images/about/about-background.jpg`,
`public/images/inquiries/inquiries-background.jpg`, `public/images/map/forest-bg.webp`,
`public/images/decor/mountain-band.svg`, `public/images/decor/mountain-band-inquiries.svg`,
`public/images/map/mountain-footer.svg`; the untracked `resources/` and `public/fonts/`
directories, which are emptied by the moves.

## Tasks

### T1 — Source assets to `assets/source/` in Git LFS

**Model:** Haiku 5.5, low effort (grunt). File moves and fixed checks; nothing to decide.

**Status: ✅ Done** (`d3147e6`). All four test-plan checks passed: `filter: lfs`; `git lfs ls-files`
lists 7 files (4 new + 3 existing); the index holds a pointer (`size 19778664` for `map.glb`);
`resources/` is gone. Branch cut from `origin/feat/redesign` at `bc2c569` (the plan commit on top
of `201da4a`, docs only, so the `file:line` references still hold).

**Grunt:** run the moves and the `git lfs` / `git check-attr` checks below and report the output.

Files: `.gitattributes`, `.dockerignore`, new `assets/source/map.glb`,
`assets/source/jadevine-house.blend`, `assets/source/donaluz-sample-plant.blend`,
`assets/source/sample-plants-multiple.blend`.

1. `mkdir -p assets/source` and move the untracked files:
   `resources/map.glb` → `assets/source/map.glb`;
   `resources/jadevine house.blend` → `assets/source/jadevine-house.blend`;
   `resources/donaluz (sample plant).blend` → `assets/source/donaluz-sample-plant.blend`;
   `resources/sample plants (multiple).blend` → `assets/source/sample-plants-multiple.blend`.
   Then `rmdir resources` (it must be empty; if it is not, stop and report what is left).
2. Append to `.gitattributes` (after line 4, `*.gz …`):
   `assets/source/** filter=lfs diff=lfs merge=lfs -text`.
3. Append `assets/` to `.dockerignore` (after line 17, `.dockerignore`).
4. `git add .gitattributes .dockerignore assets/source`.

Test plan:
- `git check-attr filter -- assets/source/map.glb` prints `filter: lfs`.
- `git lfs ls-files` lists the 4 new files alongside the existing 3.
- `git show :assets/source/map.glb | head -c 200` shows an LFS pointer (`version https://git-lfs…`), not binary.
- `git status --short resources` prints nothing.

Commit: `chore(assets): move map and plant sources to assets/source in Git LFS`

### T2 — ITC Flora through `next/font/local`

**Model:** Sonnet 5.5, medium effort. Small, specified edits, but the visual pass across six pages needs judgment about overflow.

**Status: ✅ Done** (`bd14f9b`).
Verified: `.nav__wordmark` and `h1` compute to `flora, "flora Fallback", Inter, …`; both
`FloraStd_*.woff2` load (200) from `/_next/static/media/`; `grep font-flora app` finds only the
definition and the two `:root` lines. An automated overflow check of every Flora-set element on
the six pages (`/inquiries` standing in for `/faq`) at 1440, 1080 and 390 found no clipping and
no horizontal scroll (the `/map2` station labels sit beside their pins by design). At 390 the
wordmark is hidden by the existing ≤430px rule, so it cannot wrap. Some headings stay Inter
because their rules never used `--font-display` (e.g. About "Crafting a living museum…"); R4
handles them. Not caused by T2: the dev overlay's "issues" are the local DB being down (`mbg-pg`
stopped, pages fall back to defaults) and a 404 on `/` that is also in `baseline/before-home.png`.

**Grunt:** move the two woff2 files and delete the rest; after the edit, grep for any remaining
`Inter` display fallback comment and for `--font-flora` usages and report the hits.

Files: new `app/fonts/FloraStd-Bold.woff2`, `app/fonts/FloraStd-Medium.woff2`; `app/layout.jsx`;
`app/globals.css`.

1. Move `public/fonts/ict-flora-fonts/FloraStd-Bold.woff2` and `FloraStd-Medium.woff2` to
   `app/fonts/`. Delete the `.eot`, `.ttf` and `.woff` files and the now-empty `public/fonts/`
   (all untracked; nothing in git references them).
2. `app/layout.jsx:1`–`10`: add `import localFont from "next/font/local";` after line 1 and,
   after the `inter` declaration (ends line 10):
   ```js
   // ITC Flora (Flora Std). Not licensed for web use; accepted for now, revisit at
   // Ship (docs/REDESIGN_PLAN.md). Swap the display face here only.
   const flora = localFont({
     src: [
       { path: "./fonts/FloraStd-Medium.woff2", weight: "500", style: "normal" },
       { path: "./fonts/FloraStd-Bold.woff2", weight: "700", style: "normal" },
     ],
     variable: "--font-flora",
     display: "swap",
   });
   ```
3. `app/layout.jsx:20`: `className={inter.variable}` → `` className={`${inter.variable} ${flora.variable}`} ``.
4. `app/globals.css:31`–`34` (`:root`): replace the comment and both variables with
   ```css
   /* Display face: ITC Flora (app/layout.jsx, --font-flora). Inter covers any
      glyph Flora lacks. */
   --font-display: var(--font-flora), var(--font-inter), "Inter", system-ui, sans-serif;
   --font-script: var(--font-flora), var(--font-inter), "Inter", system-ui, sans-serif;
   ```
   Every existing `var(--font-display)` rule now renders Flora: `globals.css` 71 `.display`
   group (rule 67–73), 78 `.nav__wordmark`/`.footer__brand-title`, 230, 454, 574, 994, 1295, 1443, 1528, 1693;
   `pages.css` 107, 135, 306, 482, 559, 622, 672, 723, 1153.

Test plan:
- `npm run dev`. On `/`, DevTools: `getComputedStyle(document.querySelector('.nav__wordmark')).fontFamily`
  starts with the generated Flora family (`__flora_…` / `'flora'`), and the Network tab shows the Flora Bold
  `.woff2` loaded from `/_next/static/media/` (the wordmark is weight 700).
- Visual check at 1440 and 390 on `/`, `/about`, `/species`, `/faq` (after T3), `/map`, `/map2`:
  headings render in Flora, nothing overflows its container, and the nav wordmark does not wrap at 390
  (`.nav__wordmark` is `nowrap`; the existing ≤430px rule at `globals.css:374`–`376` still applies).
- `grep -rn "font-flora" app` → only `app/layout.jsx` and the two `:root` lines.

Commit: `feat(fonts): self-host ITC Flora via next/font/local as the display face`

### T3 — `/faq` route, nav link, redirects

**Model:** Sonnet 5.5, medium effort. Many small specified edits across seven files plus curl/form/booking checks; Haiku can do the `git mv` and greps.

**Status: ✅ Done** (`e32194b`).
Verified on a production build (`next start -p 3001`, throwaway Postgres on :5433, because :5432
was taken by another project): `/inquiries` and `/dos-and-donts` 308 → `/faq`; `/faq` 200;
`/admin/inquiries` 307 → admin login; "FAQ’s" active (white, 600); h1 "FAQ’s"; accordion opens; 12
rules render; the form returns 201 and the success state; Book Now → `/faq` when `booking_url` is
empty, external with `target="_blank"` when set; `npm run build` passes.
Beyond the file list: `app/admin/actions.js` (four `revalidatePath("/inquiries")` → `"/faq"`) and
the links in the old `app/SiteFooter.jsx` (T4 replaces that file) also pointed at the old path.
The remaining `/inquiries` grep hits are the allowed ones, plus `lib/inquiries` imports and the
background image path that T5 removes.

**Grunt:** perform the `git mv`; after the edits, grep the repo (excluding `docs/`,
`node_modules`, `.next`, `public/build`) for `"/inquiries"` and `/dos-and-donts` and report each hit.
The only allowed hits are `next.config.mjs` redirect sources, `app/InquiryForm.jsx:49`
(`/api/inquiries`) and `/admin/inquiries` paths.

Files: `app/inquiries/page.jsx` → `app/faq/page.jsx` (moved); `app/SiteNav.jsx`;
`next.config.mjs`; `lib/content.js`; `db/content-defaults.mjs`; `app/admin/SettingsForm.jsx`;
`app/admin/faqs/page.jsx`.

1. `git mv app/inquiries app/faq` (the directory holds only `page.jsx`).
2. `app/faq/page.jsx`:
   - line 34: rename the default export `InquiriesPage` to `FaqPage` (no behaviour change).
   - metadata (lines 10–14): `title: "FAQ’s — Makiling Botanic Gardens"`,
     `description: "Quick answers about visiting Makiling Botanic Gardens, the garden's do's and don'ts, and how to reach the MBG team."`.
   - line 47: `active="/inquiries"` → `active="/faq"`.
   - line 51: `title="Inquiries"` → `title="FAQ’s"` (eyebrow and lede unchanged).
3. `app/SiteNav.jsx:13`: `{ label: "FAQ’s", href: "/faq" }` (typographic apostrophe, as in
   Figma). `app/SiteNav.jsx:16`–`18`: comment "falls back to the FAQ page" and
   `const BOOK_FALLBACK = "/faq";`.
4. `next.config.mjs:15`–`19` (the `/dos-and-donts` redirect object inside `redirects()` at :13): `destination` → `"/faq"`.
   Update its comment (line 12) to "merged into /faq". Add right after it:
   `{ source: "/inquiries", destination: "/faq", permanent: true },` with the comment
   `// R0 (docs/redesign/R0-foundation.md): Inquiries became the FAQ page.`
5. Copy text only: `lib/content.js:6` "used by /inquiries" → "used by /faq";
   `db/content-defaults.mjs:267` "falls back to /inquiries" → "falls back to /faq";
   `app/admin/SettingsForm.jsx:28` "public Inquiries page" → "public FAQ page";
   `app/admin/faqs/page.jsx:37` "public Inquiries page" → "public FAQ page".

Test plan:
- `npm run dev`; `curl -sI localhost:3000/inquiries` → `308`, `location: /faq`;
  `curl -sI localhost:3000/dos-and-donts` → `308`, `location: /faq` (one hop);
  `curl -sI localhost:3000/faq` → `200`.
- `curl -sI localhost:3000/admin/inquiries` → still the admin login redirect (`proxy.js`), not `/faq`.
- On `/faq`: the nav shows "FAQ’s" as active (white, 600); the h1 reads "FAQ’s"; FAQ accordion,
  Do's & Don'ts and the inquiry form all still work; submitting the form returns the success state
  (needs `DATABASE_URL`).
- With `booking_url` empty, "Book Now" goes to `/faq`; with it set, it opens the external URL in a
  new tab.

Commit: `feat(nav): FAQ’s link to /faq; redirect /inquiries and /dos-and-donts`

### T4 — New footer

**Model:** Opus 5.5, high effort. New component and CSS matched to Figma, responsive stacking, and the fragile `.landing .footer` composition compared against the before shot.

**Status: ✅ Done** (`8ddd1d4`, plus the follow-up `dbd3e5f`).
Verified on a production build against a throwaway seeded Postgres (:5433), checked against a
render of Figma `662:6865`. At 1440 the footer is band 290 + body 372 px. **Corrected in T8:** the frame
is 635 (band box 263; the export's extra 27px of lines spill over the content above), and the
inner-page body has top padding 0.
`.footer__body` gets `min-height: 372px` with its content centred, as in the component (the
plan's CSS alone gave 339). Copy, colours and type match the node map; links go
`#BBBB78` → `#F2EEDD` (400) on hover; Facebook and the address have no hover; `tel:`/`mailto:` hrefs;
the focus ring is cream. At 1080 the columns sit side by side under the brand and at 390 they
stack; nothing overflows. The stacked columns get the brand block's 10px inset so their left
edges line up. `/` keeps its height (5393) and its absolute footer box. Comparisons:
`docs/evidence/r0/t4/t4-*-compare.jpg` (`4411f88` → `dbd3e5f`).
Beyond the plan: (1) the exported wave's bottom corners curve inward by a few px (the export
is 1442 wide, so it is scaled down at 1440), so `.footer__band` paints `--ink` behind its bottom
15% (below the wave's lowest dip at 76%) to close the seam with the body. The wave's fill
already equals `--ink`. (2) `dbd3e5f`: `/map`'s `.map-stage` at ≥1200 had a fixed 2244px height
built around the old absolute 455px band. Without that band it left an empty stretch under the
map, so the stage is now 1789px and the footer starts where the old band did. The figma-fidelity
audit runs in T8 (the auditor is only repointed at RESULT in T7).

**Grunt:** export the band SVG with the Figma MCP (`download_figma_images`, fileKey
`rMr6PAgg6ZPWsDdQwbPGgk`, nodeId `662:6866`, fileName `footer-mountain.svg`, localPath
`public/images/decor`). After the edits, grep for `mountain-band`, `map-mountain`,
`map2-mountain`, `mountain-footer.svg` and `bookingUrl` in `SiteFooter` calls, and report hits
(expected: none).

Files: `app/SiteFooter.jsx`; `app/globals.css`; `app/pages.css`; `app/page.jsx`;
`app/about/page.jsx`; `app/species/page.jsx`; `app/faq/page.jsx`; `app/map/page.jsx`;
`app/map2/page.jsx`; new `public/images/decor/footer-mountain.svg`; deleted
`public/images/decor/mountain-band.svg`, `public/images/decor/mountain-band-inquiries.svg`,
`public/images/map/mountain-footer.svg`.

1. Replace `app/SiteFooter.jsx` (all 106 lines; server component) with:
   ```jsx
   import Image from "next/image";
   import Link from "next/link";

   // RESULT footer (Figma New Footer 662:6401 + mountain band 662:6866).
   // Contact values are fixed copy from the design (docs/redesign/R0-foundation.md D4).
   const EXPLORE = [
     { label: "Home", href: "/" },
     { label: "About", href: "/about" },
     { label: "Explore Map", href: "/map2" },
     { label: "Species & Plants", href: "/species" },
   ];

   const CONTACT = [
     { label: "Viber: +639399845991", href: "tel:+639399845991" },
     { label: "Facebook: UPLB Makiling Botanic Gardens" },
     { label: "Email: mcme.uplb@up.edu.ph", href: "mailto:mcme.uplb@up.edu.ph" },
     { label: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
   ];

   export default function SiteFooter({ band = true }) {
     return (
       <footer className={band ? "footer footer--band" : "footer"}>
         {band ? (
           // eslint-disable-next-line @next/next/no-img-element
           <img className="footer__band" src="/images/decor/footer-mountain.svg"
             alt="" aria-hidden="true" width={1442} height={290} />
         ) : null}
         <div className="footer__body">
           <div className="footer__row">
             <div className="footer__brand">
               <Image className="footer__logo" src="/images/logo-mark.png" alt=""
                 width={141} height={150} />
               <div className="footer__brand-text">
                 <p className="footer__brand-title">MBG Botanic Gardens</p>
                 <p className="footer__copy">© 2026 MBG Botanic Gardens. All rights reserved.</p>
               </div>
             </div>
             <nav className="footer__links" aria-label="Footer">
               <div className="footer__col footer__col--explore">
                 <p className="footer__col-title">Explore</p>
                 <ul className="footer__col-list">
                   {EXPLORE.map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
                 </ul>
               </div>
               <div className="footer__col footer__col--contact">
                 <p className="footer__col-title">Contact</p>
                 <ul className="footer__col-list">
                   {CONTACT.map((c) => (
                     <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}</li>
                   ))}
                 </ul>
               </div>
             </nav>
           </div>
         </div>
       </footer>
     );
   }
   ```
   (Format to the repo's style; the element structure, classes and copy are fixed.) An entry
   with `href` renders a link with hover. An entry without one renders plain text in the same
   colour, with no hover.
2. `app/globals.css`: replace the footer block from the comment `/* Footer (rebrand: multi-column) */`
   (line 846) to the end of `.footer__bottom p` (line 969) with:
   ```css
   /* Footer (RESULT: New Footer 662:6401 + mountain band 662:6866) */
   .footer { position: relative; margin-top: -1px; background: var(--ink); color: var(--sage); }
   .footer--band { background: transparent; }
   .footer__band { display: block; width: 100%; height: auto; margin-bottom: -1px; }
   .footer__body { background: var(--ink); padding: 47px 64px 32px; }
   .footer__row { display: flex; align-items: center; justify-content: space-between; gap: 133px;
     max-width: 1308px; min-height: 247px; margin-inline: auto; padding-inline: 27px; }
   .footer__brand { display: flex; flex-direction: column; gap: 18px; width: 460px; max-width: 100%; }
   .footer__logo { width: 141px; height: 150px; margin: 10px; object-fit: contain; }
   .footer__brand-text { display: flex; flex-direction: column; gap: 6px; padding: 10px; }
   .footer__brand-title { margin: 0; color: var(--paper); font-size: 22px; line-height: 1.2; }
   .footer__copy { margin: 0; color: var(--sage); font-size: 14px; line-height: 20px; }
   .footer__links { display: flex; align-self: flex-end; justify-content: flex-end; padding-top: 10px; }
   .footer__col { display: flex; flex-direction: column; align-items: flex-end; gap: 12px; text-align: right; }
   .footer__col--explore { width: 195px; }
   .footer__col--contact { width: 368px; }
   .footer__col-title { margin: 0; color: var(--sage); font-size: 13px; font-weight: 600;
     letter-spacing: 0.04em; text-transform: uppercase; }
   .footer__col-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column;
     align-items: flex-end; gap: 12px; color: var(--sand); font-size: 14px; font-weight: 300; }
   .footer__col-list a { color: var(--sand); transition: color 0.15s ease; }
   .footer__col-list a:hover, .footer__col-list a:focus-visible { color: var(--paper); font-weight: 400; }
   .footer__col-list a:focus-visible { outline: 2px solid var(--cream); outline-offset: 2px; }
   ```
   The top-level `.nav__wordmark, .footer__brand-title` font rule (`globals.css:76`–`80`) stays.
3. `app/globals.css` media queries. In `@media (max-width: 1080px)` (1136–1192), replace
   the `.footer__grid` / `.footer__brand` / `.footer__links` rules (1180–1191) with:
   `.footer__row { flex-direction: column; align-items: flex-start; gap: 40px; padding-inline: 0; }`
   `.footer__links { align-self: stretch; justify-content: flex-start; gap: 48px; }`
   `.footer__col, .footer__col-list { align-items: flex-start; text-align: left; }`
   `.footer__col--explore, .footer__col--contact { width: auto; }`.
   In `@media (max-width: 760px)` (1194–1257), replace the footer rules (1240–1256) with
   `.footer__body { padding: 40px 20px 32px; }` and
   `.footer__links { flex-direction: column; gap: 32px; }`.
4. Delete `app/globals.css:1259`–`1264` (the "darker footer fill" comment and the
   `.about-page .footer, .species-page .footer, .inquiries-page .footer` rule). The footer
   body is always `--ink`.
5. Keep `.landing .footer` (`globals.css:820`–`827`, inside `@media (min-width: 1200px)`)
   unchanged (R3 owns the Landing composition).
6. Remove the per-page bands and drop the footer's `bookingUrl` prop:
   - `app/page.jsx:179` → `<SiteFooter band={false} />` (keep the `wave-footer.svg` img at 171–176).
   - `app/about/page.jsx:226`–`229` (the `mountain-band` div) deleted; `:231` → `<SiteFooter />`.
   - `app/species/page.jsx:34`–`37` deleted; `:39` → `<SiteFooter />`.
   - `app/faq/page.jsx:157`–`160` deleted; `:162` → `<SiteFooter />`.
   - `app/map/page.jsx:47`–`50` (the `map-mountain` div) deleted; `:53` → `<SiteFooter />`.
   - `app/map2/page.jsx:39`–`42` (the `map2-mountain` div) deleted; `:45` → `<SiteFooter />`.
7. Delete the now-unused CSS: `app/pages.css:409`–`417` (`.mountain-band`, `.mountain-band img`);
   `app/globals.css:1021`–`1023` (`.map-mountain`); inside `@media (min-width: 1200px)`
   (`1047`–`1123`, which also holds the `.map-stage*` and `.map-zoom*` rules and therefore stays)
   delete `.map-mountain` (`1108`–`1116`) and `.map-mountain img` (`1118`–`1122`);
   `app/globals.css:1899`–`1907` (`.map2-mountain`, `.map2-mountain img`).
8. Delete `public/images/decor/mountain-band.svg`, `public/images/decor/mountain-band-inquiries.svg`
   and `public/images/map/mountain-footer.svg` (no other references, grunt-checked at `201da4a`).

Test plan:
- 1440 wide on `/about`, `/species`, `/faq`, `/map`, `/map2`: the band sits directly on the
  footer body with no seam, the brand is on the left and the two right-aligned columns are on
  the right. Copy matches the node map exactly; "EXPLORE"/"CONTACT" are uppercase; there is no
  newsletter input, no Privacy/Terms and no "Visit" column.
- Hover each Explore link and the Viber/Email links: `#BBBB78` → `#F2EEDD`. Facebook and the
  address have no hover. Viber opens `tel:`, Email opens `mailto:`.
- `/` at 1440: the footer has no band, the wave decor is above it, and the `.landing .footer`
  absolute composition shows no gap or overlap against the visitor photo. Compare with the
  pre-change screenshot `docs/evidence/r0/baseline/before-home.png`.
- 1080 and 390 wide: the footer stacks (brand, then columns side by side at ≤1080, stacked at
  ≤760), text is left-aligned, nothing overflows horizontally.
- Keyboard: Tab reaches every footer link and shows the focus ring.
- **Evidence (old vs new):** `scripts/evidence/compare.sh <commit before T4> <T4 commit> docs/evidence/r0/t4 t4 home=/ about=/about species=/species faq=/faq map=/map map2=/map2` → `docs/evidence/r0/t4/t4-*-compare.jpg`.

Commit: `feat(footer): RESULT footer with mountain band; drop per-page bands`

### T5 — Forest backdrop on all six pages

**Model:** Opus 5.5, high effort. Stacking contexts (`isolation`, `z-index: -1`) against the Landing absolute nav, `/map2` fixed overlays and the mobile menu; easy to break subtly.

**Status: ✅ Done** (`e6ca27e`).
Verified on a production build (`next start -p 3001`) against a throwaway seeded Postgres (:5433),
with Playwright at 1440, 1080 and 390. On every page the backdrop has the table's shade, and
its height is the table's value capped at the page height (About covers the whole page). The
pages' computed `background-image` is `none` (no light `.page` gradient). There is no
horizontal scroll at any width. `hero.jpg` is requested once per page, and only `/` preloads it.
The Landing hero at 1440 matches the pre-R0 baseline in position and legibility. On `/map` the
Unity iframe is the topmost element at its centre. On `/map2` the station card (absolute at
1440, fixed bottom sheet at 390) and the z-100 fixed profile overlay are topmost, both at the
corner and at the centre. At 390 the opened mobile menu sits above the backdrop. The grunt grep
finds only `app/ForestBackdrop.jsx` (`hero.jpg`). `npm run build` passes. Comparisons:
`docs/evidence/r0/t5/t5-*-compare.jpg` (`6a1812d` → `e6ca27e`), and `t5-*-figma.jpg` (Old | New |
Figma with the backdrop and its fade boxed; config `t5-figma.json`, frame renders in `figma-src/`).
No change was needed beyond the plan.
**Figma findings for T8** (from the Figma comparison; the node map above predates them):
(a) About's live frame fill is `rgba(18,21,15,.37)` plus a fade from `rgba(123,161,90,0)` to
`rgba(32,46,19,.7)` at 74%, not the flat `rgba(23,32,14,.62)` this plan recorded, so T5's About
shade (.62 gradient) differs: fix or record. (b) The Map frame's overlay ends in
`rgba(1,1,0,.77)`, not green; T5 uses the shared green end on `/map` and `/map2`: record under
deviation 1.

**Grunt:** after the edits, grep `app/` for `hero.jpg`, `about-background.jpg`,
`inquiries-background.jpg`, `forest-bg.webp` and `landing-hero__photo` and report the hits
(expected: only `app/ForestBackdrop.jsx` for `hero.jpg`).

Files: new `app/ForestBackdrop.jsx`; `app/globals.css`; `app/pages.css`; `app/page.jsx`;
`app/about/page.jsx`; `app/species/page.jsx`; `app/faq/page.jsx`; `app/map/page.jsx`;
`app/map2/page.jsx`; deleted `public/images/about/about-background.jpg`,
`public/images/inquiries/inquiries-background.jpg`, `public/images/map/forest-bg.webp`.

1. New `app/ForestBackdrop.jsx` (server component):
   ```jsx
   import Image from "next/image";

   // Shared forest photo behind every public page (Figma RESULT "picture bg").
   // shade: overlay opacity; height: px of page covered by the photo (default: whole page).
   export default function ForestBackdrop({ shade = 0.69, height, priority = false }) {
     const style = { "--forest-shade": shade };
     if (height) style["--forest-height"] = `${height}px`;
     return (
       <div className="forest-backdrop" aria-hidden="true" style={style}>
         <Image className="forest-backdrop__photo" src="/images/hero.jpg" alt="" fill
           priority={priority} sizes="(min-width: 1440px) 1440px, 100vw" />
       </div>
     );
   }
   ```
2. `app/globals.css`, right after the `.page` rule (ends line 99):
   ```css
   /* Shared forest backdrop (app/ForestBackdrop.jsx). The page is its own stacking
      context, so the backdrop's z-index -1 sits above the page fill and below content. */
   .page--forest { isolation: isolate; background: var(--green-deep); }
   .forest-backdrop { position: absolute; inset: 0 0 auto; z-index: -1;
     height: var(--forest-height, 100%); max-height: 100%; overflow: hidden; pointer-events: none; }
   .forest-backdrop__photo { object-fit: cover; object-position: center top; }
   .forest-backdrop::after { content: ""; position: absolute; inset: 0;
     background:
       linear-gradient(180deg, transparent calc(100% - 240px), var(--green-deep) 100%),
       linear-gradient(180deg, rgb(0 0 0 / var(--forest-shade)) 0%,
         rgb(32 46 19 / var(--forest-shade)) 100%); }
   ```
3. Add `page--forest` to each page root's class and render `<ForestBackdrop …/>` as its first
   child (import `./ForestBackdrop` / `../ForestBackdrop`, matching relative-import style):

   | Page | Root (line) | Props |
   |------|-------------|-------|
   | `app/page.jsx` | `:38` `page landing-page` | `shade={0.52} height={1508} priority` |
   | `app/about/page.jsx` | `:60` `page about-page` | `shade={0.62}` (whole page) |
   | `app/species/page.jsx` | `:23` `page species-page` | `shade={0.69} height={2250}` |
   | `app/faq/page.jsx` | `:46` `page inquiries-page` | `shade={0.69} height={3221}` |
   | `app/map/page.jsx` | `:18` `page map-page` | `shade={0.77} height={2487}` |
   | `app/map2/page.jsx` | `:22` `page map2-page` | `shade={0.77} height={2487}` |
4. Remove the old per-page photos so the backdrop shows through:
   - `app/page.jsx:43`–`50`: delete the `<Image className="landing-hero__photo" … />`. Keep
     the `Image` import: `<Image` is still used at `app/page.jsx:93`, `:120` and `:161`.
   - `app/globals.css`: `.landing` (398–405) and `.landing-hero` (407–414): `background:
     var(--green-deep)` → `background: transparent`. Delete `.landing-hero::before`
     (416–427) and `.landing-hero__photo` (430–434).
   - `app/globals.css` `.map-stage` (978–989) and `.map2-stage` (1274–1285): delete the
     `background-image`, `background-size`, `background-position` and `background-repeat`
     declarations.
   - `app/pages.css` `.species-page` (223–232): keep only `background-color: var(--green-deep);`.
     `.about-page` (453–465) and `.inquiries-page` (1099–1109): keep only
     `background-color: var(--green-deep);` and `color: var(--paper);`.
   - `.about-hero`'s own top gradient (`pages.css:467`–`477`) stays (it belongs to the old
     About hero, which R4 replaces).
5. Delete `public/images/about/about-background.jpg`,
   `public/images/inquiries/inquiries-background.jpg` and `public/images/map/forest-bg.webp`.

Test plan:
- 1440 on all six pages: the same forest photo sits behind the nav and the page top, with the
  shade from the table; the photo fades into green at its `height` (no hard edge); no section
  shows the light `.page` gradient.
- `/`: the hero still reads (title, lede and buttons legible on the .52 overlay); the nav
  overlays the photo (`.landing-page .nav` absolute at ≥1200 still works).
- `/map2`: open a station card and the 3D profile; the fixed profile backdrop (z-index 100)
  covers the page, and the ≤880px bottom-sheet card still sits above the content.
- `/map`: the Unity iframe still renders and is clickable (the backdrop has
  `pointer-events: none`).
- 390 wide: the mobile nav menu opens above the backdrop; no horizontal scroll.
- Network: `hero.jpg` is requested once per page; `/` preloads it (`priority`).
- **Evidence (old vs new):** `scripts/evidence/compare.sh <commit before T5> <T5 commit> docs/evidence/r0/t5 t5 home=/ about=/about species=/species faq=/faq map=/map map2=/map2` → `docs/evidence/r0/t5/t5-*-compare.jpg`.

Commit: `feat(layout): shared ForestBackdrop on every public page`

### T6 — `CurvedTitle` component

**Model:** Sonnet 5.5, medium effort. The component is given verbatim; the work is the scratch page, screenshots and an a11y-tree check.

**Status: ✅ Done** (`b05707c`).
Verified on `next dev` with the scratch page, with Playwright at 1440 and 390: both titles follow
their paths in Flora (`--font-display`), uppercase, cream; each text is shorter than its path
(855/882 and 975/1113 viewBox units), so no glyph is dropped; both scale to 390 with no
horizontal scroll. The accessibility tree has one heading per title, named once. The scratch page
was deleted before `npm run build` (pass). No change from the plan.
**For R4/R5:** with a path starting near x=0, the rotated first glyph's box reaches a few units
left of the viewBox (about -5), and `.page` clips overflow: keep side padding around the title.
At 390 the titles shrink with the viewBox (the FAQ one to about 22px), so check legibility there.

**Grunt:** create and later delete the scratch page; run `git status --short app/r0-scratch` before
the commit and report the output (expected: nothing).

Files: new `app/CurvedTitle.jsx`; `app/globals.css`; scratch `app/r0-scratch/page.jsx`
(**never committed**).

1. New `app/CurvedTitle.jsx` (server component, no hooks):
   ```jsx
   // Heading set on an SVG path (Figma TEXT_PATH). The visible text is SVG; the heading's
   // accessible text is the visually hidden span. `path` is SVG path data in viewBox units.
   export default function CurvedTitle({
     id, text, path, viewBox, as: Tag = "h2", fontSize = 64, startOffset = "0", className = "",
   }) {
     const width = Number(viewBox.split(" ")[2]);
     const pathId = `${id}-path`;
     return (
       <Tag id={id} className={`curved-title ${className}`.trim()}>
         <svg className="curved-title__svg" viewBox={viewBox} style={{ maxWidth: `${width}px` }}
           aria-hidden="true" focusable="false">
           <path id={pathId} d={path} fill="none" />
           <text className="curved-title__text" fontSize={fontSize}>
             <textPath href={`#${pathId}`} startOffset={startOffset}>{text}</textPath>
           </text>
         </svg>
         <span className="visually-hidden">{text}</span>
       </Tag>
     );
   }
   ```
   `id` is required and must be unique on the page (the path id derives from it).
2. `app/globals.css`, after the `.shell` rule (ends line 87):
   ```css
   .visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
     overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
   .curved-title { margin: 0; color: var(--cream); line-height: 0; }
   .curved-title__svg { display: block; width: 100%; height: auto; overflow: visible; }
   .curved-title__text { fill: currentColor; font-family: var(--font-display); font-weight: 700;
     letter-spacing: 0.01em; text-transform: uppercase; }
   ```
   (`grep -n "visually-hidden\|sr-only" app/*.css` found no existing utility at `201da4a`.)
3. Scratch verification page `app/r0-scratch/page.jsx`, **never committed**:
   it renders, inside `<div className="page page--forest">` with `<ForestBackdrop shade={0.62} />`,
   `<CurvedTitle id="t-about" as="h1" text="Want to know about MBG?" viewBox="0 0 887 110"
   path="M 4 78 C 250 20, 520 115, 883 56" />` and
   `<CurvedTitle id="t-faq" text="Quick answers before you ask!" viewBox="0 0 1120 90"
   path="M 4 60 Q 560 10, 1116 60" />`. Screenshot it at 1440 and 390 into
   `docs/evidence/r0/t6/t6-curved-title-1440.png` and `t6-curved-title-390.png`, then delete
   `app/r0-scratch/`.

Test plan:
- Scratch page at 1440: both titles follow their curves in Flora Bold, uppercase, cream.
  At 390 they scale down with the width and are not clipped.
- Accessibility tree (DevTools): the h1 is named "Want to know about MBG?" once; the SVG is hidden.
- `npm run build` passes with `CurvedTitle.jsx` unused. Delete the scratch page **before**
  the build.
- **Evidence:** no page changes, so there is no old state; the `t6/t6-curved-title-1440/390.png`
  shots above are the task's evidence.

Commit: `feat(ui): CurvedTitle component (SVG textPath) for curved headings`

### T7 — Figma-fidelity auditor for Claude Code, pointed at the redesign

**Model:** Haiku 5.5, low effort (grunt). A file copy and two text edits.

**Status: ✅ Done** (`817580a`). The two text edits are applied to `.opencode/agents/figma-fidelity.md`
and the copy is at `.claude/agents/figma-fidelity.md` with the Claude Code frontmatter
(`name`, `description`, `tools`); the bodies match. Evidence: `docs/evidence/r0/t7/t7-agent-compare.md`.
**Beyond the plan (owner-approved follow-up, same day):** the two edits left the auditor
pointing at the old design in four places, so T8 step 5 would have audited against REBRAND
frames. These were fixed: the `description` ("UPDATED HIFRAME" → RESULT `546:225`); the page → node
map, now the RESULT instances `550:770`–`550:774` from `docs/REDESIGN_PLAN.md`, the nav, and the
footer nodes from this plan's node map, with routes `/faq` and `/map2`, plus a note to audit only
the parts a milestone has built; the `ACCEPTED` rule, which now cites `REDESIGN_PLAN` and the
milestone plans' intended deviations; and the typeface rule, which is now ITC Flora instead of
the old "Fleur De Leah" stand-in. The `.claude` copy was regenerated (bodies identical); the
diff is in the evidence file.

**Grunt:** copy the file and apply the two text edits below; report the diff.

Files: `.opencode/agents/figma-fidelity.md`; new `.claude/agents/figma-fidelity.md`.

1. In `.opencode/agents/figma-fidelity.md` "Sources of truth" (`:17`): item 1 (`:19`) becomes
   `docs/REDESIGN_PLAN.md` (Decisions + accepted deviations) plus the milestone plan in
   `docs/redesign/`. Item 2's (`:23`) frame reference becomes section **`546:225` "RESULT"** on canvas
   `267:179`. `docs/REBRAND_PLAN.md` and `docs/PAGES_SPEC.md` are noted as historical.
2. Create `.claude/agents/figma-fidelity.md` with the same body and Claude Code frontmatter:
   `name: figma-fidelity`, the same `description`,
   `tools: Read, Grep, Glob, mcp__figma__get_figma_data, mcp__figma__download_figma_images`
   (read-only; no Bash, Edit or Write).

Test plan: `/agents` (or the Agent tool's type list) shows `figma-fidelity` in the next session.
In this session, run it through the Agent tool by name if it is listed. If it is not, give a
`general-purpose` agent the file's body as its prompt.
**Evidence (old vs new):** `docs/evidence/r0/t7/t7-agent-compare.md`, the "Sources of truth"
section before and after (`git diff`), since nothing changes on screen.

Commit: `chore(agents): figma-fidelity auditor for Claude Code; RESULT as source of truth [skip deploy]`

### T8 — Docs, audit, evidence, PR

**Model:** Opus 5.5, high effort to run the audit and fix or triage its findings; Haiku (grunt) can take the screenshots and the build. Docs edits and the PR body are Sonnet-level.

**Status: ✅ Done.** Step 1: `docs/evidence/r0/baseline/before-*.png`, committed with T2.
Steps 2–4: AGENTS.md, README.md and `docs/REDESIGN_PLAN.md` updated (five ticks, *Footer contact*
Decision, *Accepted deviations* 1–9). Step 5: the figma-fidelity audit (Claude Code agent from T7)
found the About overlay, footer body padding, band height (290 in flow vs Figma's 263), Landing nav fill,
nav spacing at 1440, footer row alignment, Book Now border and the Landing light overlay. Fixed in
`3d4418a`: About uses its frame's overlay (`ForestBackdrop variant="about"`); the band's top 27px
overlap the content above (`margin-top` in % so it scales) with `pointer-events: none`; inner-page
body top padding 0 at ≥1081; footer row `flex-end` with a 651px links frame; Landing nav
`rgba(26,37,15,.94)`; nav at ≥1440 start-aligned with 163px gaps. Measured at 1440: footer block
634, links at x 608, brand x 103; no horizontal scroll at 1440/1080/390. The Map end colour (T5 finding b),
Book Now border, Landing overlay `271:430` and footer row height are recorded deviations. Step 6:
`t8/t8-*-compare.jpg` and `t8-*-figma.jpg` (`bc2c569` → `3d4418a`, config `t8-figma.json`, Figma renders
reused from `t5/figma-src/`), `t8-after-*-390.png`, `t8-nav-states.png`, `t8-book-now-hover.png`,
`t8-footer-1440.png`. Step 7: `npm run build` passes.

**Grunt:** take the screenshots (per the vault note `Tools/Instructions/Browser-Automation`),
run `npm run build` and report its tail. Also prepare the release-asset upload command.

Files: `AGENTS.md`, `README.md`, `docs/REDESIGN_PLAN.md`, `docs/evidence/r0/t8/*`.

1. **Before T1's first code change**, take "before" screenshots at 1440 of `/`, `/about`,
   `/species`, `/inquiries`, `/map`, `/map2` into `docs/evidence/r0/baseline/before-*.png`. These
   show the baseline for the Landing footer comparison and the PR.
2. `AGENTS.md:58`–`60`: `/inquiries` → `/faq` in the dynamic-pages list (`:57`, `POST /api/inquiries`, stays). The sentence becomes
   "`/dos-and-donts` and `/inquiries` 308-redirect to `/faq` (R0)". `AGENTS.md:63`: "falls back
   to `/faq`". Add one line under `## Conventions` (`AGENTS.md:204`): "Display face: ITC Flora via `next/font/local`
   (`app/layout.jsx`, `--font-flora`); source assets live in `assets/source/` (Git LFS)."
3. `README.md:89`–`92`: same `/inquiries` → `/faq` wording.
4. `docs/REDESIGN_PLAN.md`: tick the five R0 boxes. Add to Decisions:
   `| Footer contact | **Fixed copy in code** from Figma (Viber, Facebook, Email, address); not admin-editable (owner, 2026-12-05). |`.
   Add an `### Accepted deviations` section at the end of *Progress* with deviations 1–6 from
   this plan's node map, each citing this file. Set the R0 row to *In PR #n* with the PR link.
5. Run the figma-fidelity audit (T7) for the nav, footer and backdrop on `/about`, `/species`,
   `/faq` and `/` against the node map. Fix every `MISMATCH`/`PARTIAL` or record it under
   *Accepted deviations* with its reason. Include T5's two Figma findings (About fill, Map
   overlay end colour; see T5 status).
6. Milestone evidence, all in `docs/evidence/r0/t8/`: `scripts/evidence/compare.sh bc2c569 HEAD
   docs/evidence/r0/t8 t8 home=/ about=/about species=/species faq=/inquiries,/faq map=/map
   map2=/map2` → `t8-<page>-compare.jpg` (whole R0, old vs new at 1440); with
   `FIGMA_CONFIG=docs/evidence/r0/t8/t8-figma.json` (nav, footer and backdrop boxed) it also
   writes `t8-<page>-figma.jpg`. "After" screenshots at
   390: `t8-after-<page>-390.png` for the same six pages; `t8-nav-states.png` (a link hovered and
   the active link); `t8-book-now-hover.png`; `t8-footer-1440.png` (the `/about` footer).
7. `npm run build` passes.
8. Push `feat/foundation-redesign`. Open the PR into **`feat/redesign`** with description,
   test steps, test evidence, and screenshots embedded inline via
   `gh release create pr-<n>-evidence docs/evidence/r0/*/*.{png,jpg} --prerelease --target feat/foundation-redesign`
   and the `releases/download/...` URLs. No AI attribution line. Do not merge.

Test plan: open the PR page and check that every screenshot renders inline, that the
`curl -sI`, `git lfs ls-files` and `npm run build` outputs are in the body, and that the
`docs/REDESIGN_PLAN.md` diff shows the five ticks, the new Decision row and the R0 row as *In PR #n*.

Commit: `docs(redesign): R0 docs, accepted deviations and evidence`

## Test plan (milestone)

1. Every task's test plan above, run in order.
2. Redirects: `/inquiries` → 308 `/faq`; `/dos-and-donts` → 308 `/faq`; `/faq` 200;
   `/admin/inquiries` unaffected.
3. Pages × breakpoints: `/`, `/about`, `/species`, `/faq`, `/map`, `/map2` at 1440, 1080 and
   390. Check Flora headings, the nav (active state per page, mobile menu open/Escape, Book Now
   default/hover), the footer (band, copy, hover, stacking) and the backdrop (shade, fade, no
   light gradient).
4. States: Book Now with `booking_url` set and unset; the `/faq` inquiry form submit; the `/map2`
   station card and 3D profile overlay; keyboard focus through the nav and footer.
5. Admin smoke: log in, open `/admin/settings` and `/admin/faqs` (copy now says "FAQ page"),
   and `/admin/inquiries` still lists messages.
6. `git lfs ls-files` shows the 4 sources; `git status` is clean, and `app/r0-scratch/`,
   `resources/` and `public/fonts/` are gone.
7. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding
   resolved or recorded, and the before/after screenshots inline in the PR body.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| ITC Flora is not licensed for web use, and the woff2 files become publicly downloadable | REDESIGN_PLAN Risks (accepted) | Defined once (`app/layout.jsx` + `--font-display`), so a swap is one change. Revisit at Ship | T2 test: `grep font-flora` finds only the definition |
| LFS transfer: about 44 MB more per Coolify clone; GitHub LFS storage/bandwidth quota | New (D5, owner-accepted) | `.dockerignore` keeps sources out of the Docker context. R1 removes the Unity LFS binaries. Owner watches GitHub LFS usage | T1 |
| Coolify build fails on new LFS objects | New | Coolify already has "Git LFS enabled", and the Dockerfile pointer check covers only `WebGL.wasm`. The build never reads `assets/` | T1 + T8 build |
| Flora metrics differ from Inter: headings wrap or overflow on old page layouts; missing glyphs | New | Inter is the per-glyph fallback. Visual pass at 1440/1080/390 on every page | T2 test |
| Backdrop stacking (`isolation`, `z-index: -1`) breaks the Landing absolute nav, the `/map2` fixed overlays or the mobile menu | New | Stacking is contained per page; overlays are `position: fixed` with z ≥ 100; the backdrop has `pointer-events: none` | T5 tests (`/`, `/map2` profile, 390 menu) |
| Old opaque page/section fills hide the backdrop | New | T5 step 4 clears `.landing`, `.landing-hero`, `.map-stage`, `.map2-stage` and the three page roots | T5 visual test |
| The new footer height breaks the Landing's absolute `.landing .footer` (top 4805px) | New | Landing keeps `band={false}`; compare with `baseline/before-home.png` | T4 `/` test, T8 step 1 |
| The fidelity auditor still reads REBRAND_PLAN and reports false mismatches | New | T7 repoints it to REDESIGN_PLAN / `546:225` | T7, T8 step 5 |
| Footer contact (hard-coded) drifts from the FAQ contact card (`site_settings`) | New (D4, owner-accepted) | Recorded as a Decision in REDESIGN_PLAN; R5 revisits the contact card | T8 step 4 |
| `/inquiries` bookmarks and search results | New | 308 to `/faq`, single hop | T3 curl tests |
| Deleting background/band images still referenced somewhere | New | grunt grep before deletion (done at `201da4a`) and after the edits | T4/T5 grunt greps, build |
| Re-placing places / 3D map performance | REDESIGN_PLAN Risks | Not touched by R0 (R1) | — |

## Traceability

| R0 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| Source assets moved to `assets/source/` and tracked in Git LFS (`map.glb`, `.blend` files) | T1 | `git lfs ls-files` / `git check-attr` output in the PR |
| ITC Flora (Flora Std Bold / Medium) in `app/fonts/` via `next/font/local`, woff2 only | T2 | `npm run build` pass; after-screenshots; figma-fidelity: nav wordmark/footer title font resolved |
| Nav: "FAQ's" → `/faq`; `/inquiries` and `/dos-and-donts` 308-redirect to `/faq` | T3 | `curl -sI` output in the PR; nav screenshot; figma-fidelity nav findings resolved |
| New footer (logo, Explore + Contact columns, wavy cream lines; newsletter + Privacy/Terms removed) | T4 | Footer screenshots 1440/390 for each page; figma-fidelity footer findings resolved |
| Shared forest backdrop and curved-title (`TEXT_PATH`) component | T5, T6 | Six-page after-screenshots; `t6/t6-curved-title-1440/390.png` from the scratch page; build pass |

## Open questions

- **For MBG (not blocking):** the Facebook page URL. Until it arrives, the footer shows
  Facebook as plain text (deviation 3).
- None for the owner beyond plan approval. The answers are recorded in Decisions D1–D5.
