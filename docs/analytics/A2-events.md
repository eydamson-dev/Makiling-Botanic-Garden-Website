# A2 — Events and the privacy dialog (detailed plan)

Status: **in PR #35** (approved by the owner 2026-12-07).

## Header

- **Delivers** (master plan `docs/ANALYTICS_PLAN.md`, scope S3 and the new S6):
  1. **Privacy dialog (S6, owner 2026-12-07):** the privacy notice moves from the `/privacy` page
     into a small dialog opened from the consent banner. After a choice, a small fixed **Cookie
     settings** button reopens the banner. `/privacy` 308-redirects to `/`, and the footer goes
     back to the Figma design (no "Privacy" link).
  2. **Events (S3):** `lib/analytics.js` `track()` and every event in the master plan's *Events*
     table, with **no markup change** to existing pages (D19). This is verification check 5, and
     the `?plant=` page-view outcome is recorded.
- **Dependencies:** A1 (PR #34), **merged** into `feat/analytics` as `a05189b` (owner, 2026-12-07,
  this session). There is no other dependency.
- **Branch:** `feat/analytics-a2`, cut from `origin/feat/analytics` at **`a05189b`**. **PR target:**
  `feat/analytics` (squash-merged), never `main`.
- **Base commit for every `file:line`:** `a05189b`. The planning session checked every path and line
  on 2026-12-07.
- **Read first (build sessions):** `AGENTS.md`; the vault project note's Traps and Handoff; from this
  file *How to follow this plan*, *Quick reference* and *Progress*; then **only your task's Read:
  line**. Never read this whole file.

## How to follow this plan (build session rules)

1. **One session per task, in order, T1 → T4.** Open a new session per task on the model its
   *Progress* row gives and paste that row's start prompt. A task ends when every **Done when** box
   is ticked and its row reads `[x]`; then the session stops.
2. **Code in the appendices is verbatim.** Type it exactly. Test scripts are specs: every name,
   value and string in a spec is binding. **If a case is not covered, stop and ask the owner; do not
   invent behaviour.**
3. **Copy is exact** (Appendix A).
4. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) runs the batches marked **Grunt**:
   `a1.sh serve/stop/requests/run`, `mkdir`, `magick`, read-only `git status`/`git log`. A single
   quick command runs inline in the main session. **Main only:** git state changes, `gh`, Docker
   (`a1.sh db-up`, `ids`, `db-down`, `psql`), `a1.sh compare`, writing code and spec-written
   scripts, judging screenshots. Start every grunt prompt with: *"A2 analytics build
   (docs/analytics/A2-events.md). The app under test runs on 127.0.0.1:3001 and the test database
   `a1-pg` on 127.0.0.1:5433, on purpose; the main session started the database. Run only what this
   prompt says, one command at a time, from the repo root, and return every output in full and
   unedited (the 200-word report limit does not apply). Do not run git commands that change
   state."* Write every command in full in the prompt.
5. **Line numbers are hints; quoted text is the anchor.** Find the quoted code before each edit. If
   it is not there, stop and ask.
6. **Every test command goes through `node_modules/.cache/a1/a1.sh`** (A1's helper, A1 plan
   Appendix C; A2 reuses it and its database `a1-pg`). It sets `DATABASE_URL`, `PLAYWRIGHT_MODULE`
   and `CHROMIUM`. Without it, `next build` reads `.env.local` (another database).
7. **Never** run `npm run dev`. Never use :3000 or Postgres :5432. Never stop a server with
   `pkill -f` (vault trap); `a1.sh stop` kills only its own process group.
8. **No markup change to existing pages from the events (D19).** T2 and T3 change only event
   handlers and effects. Their pixel diff (Appendix E) must be `AE 0` (or noise, E.3) on every
   shot; a real difference is a bug to fix in the same task.
9. **Commits (main only):** Conventional Commits with the subjects given and **no `Co-Authored-By`
   or other AI attribution line** (owner preference). Docs-only commits end with `[skip deploy]`.
   Run `git status --short` before each commit and stage files by name (never `git add -A`;
   `.claude/settings.json` is the owner's untracked file: leave it). Do not push before T4. T1–T3
   make a **code commit** (the task's **Commit:** subject) and a **done commit**
   `docs(analytics): A2 T<k> done [skip deploy]` (evidence folder plus this file: Progress row
   `[x]`, the code commit's short hash, a one-line Outcome, the task's **Done when** boxes ticked).
10. **Test script bugs.** `privacy.mjs`, `events.mjs` and `pixshots.mjs` are written from specs, so
    a `FAIL` can be a bug in the script. Fix the script, never the expectation, and note it in the
    Outcome.

## Quick reference

**Helper:** `bash node_modules/.cache/a1/a1.sh <command>` (A1 plan Appendix C), from the repo root.

| Command | Who | What it does |
|---|---|---|
| `db-up` | **main** | Start `a1-pg` (127.0.0.1:5433) unless running, migrate, seed (admin `admin@example.test` / `a1-test-pass`) |
| `ids <ga\|->` | **main** | Write `ga_measurement_id` (`-` = blank). Test value `G-TEST12345` |
| `compare <old> <new> <dir> <task> <name>=<route> …` | **main** | `scripts/evidence/compare.sh` on :3011/:3012; `FIGMA_CONFIG=<json>` in front for Old \| New \| Figma |
| `db-down` | **main** | Stop `a1-pg` (T4, last step) |
| `serve` / `stop` | grunt | Build and start / stop `next start` on 127.0.0.1:3001 |
| `requests` | grunt | Each public page in a fresh browser: status, banner, tracking requests |
| `run <script.mjs> [args]` | grunt or main | `node node_modules/.cache/a1/<script.mjs> http://127.0.0.1:3001 [args]` |

**Booking URL for E1b (main, inline):**
`docker exec a1-pg psql -U mbg -d mbg -q -c "update site_settings set value = 'https://example.com/book' where key = 'booking_url'"`
and back with `value = ''`.

**Stop and report to the owner** when: `serve` prints `STOP` or the build fails; a check prints
`FAIL` that is not a script bug (rule 10); a tracking request appears before Accept; a pixel diff is
not `AE 0` or noise after one fix attempt; `git status --short` shows a file the task does not list.

## Progress

`[x]` done · `[ ]` not done. Evidence: `docs/evidence/a2/t<k>/`.

| Done | Task | Model (main session) | Code commit | Outcome |
|---|---|---|---|---|
| [x] | T1 Privacy dialog, Cookie settings button, `/privacy` removed | Opus 5.5 · high | `c998d75` | `privacy.mjs` on 15 PASS (P6 none under the pill, so no AD9 rule or effect), off 3 PASS; `consent.mjs` on 21 PASS / 1 INFO (C4b), off 6 PASS (footer 480); 0 tracking requests; script fix: C2c compares only `.consent-banner__btn` (the Privacy button is a `<button>` now) |
| [x] | T2 `track()` and the site-wide events (nav, contact, FAQ, map) | Sonnet 5.5 · high | `f3d1bc8` | `events.mjs` on 18 PASS, booking 3 PASS, off 1 PASS (no INFO); pixel diff AE 0 on all 8 shots; script fix: E4 hovers an uncovered point of marker 2 (marker 1 draws over its centre) and checks its card opens |
| [x] | T3 Plant, model and species events | Sonnet 5.5 · high | `e55612f` | `events.mjs` on 38 PASS (E0–E11, no INFO, no script fix); pixel diff AE 0 on all 8 shots; seen outside the spec rows: stepping back in one pop-up to an already-loaded model sends no second `model_view` (as AD3 words it) |
| [x] | T4 Audit, check 5, docs, PR | Sonnet 5.5 · medium | `618ad7c` (audit fix) | Footer audit: link columns low (MISMATCH) and 2px right (PARTIAL), both older than A2, fixed and compared (`t4-home-figma.jpg`); final run `events.mjs` 38, `privacy.mjs` 15, `consent.mjs` 21 PASS / 1 INFO, 0 tracking requests; PR #35 ready |

**Start prompts.** The next task is the first row that is not `[x]`.

**T1 — Opus 5.5, high**
```text
Do A2 T1 from docs/analytics/A2-events.md. Follow "How to follow this plan", read only T1's Read line, use grunt for the steps marked Grunt, and stop after T1's done commit.
```
**T2 — Sonnet 5.5, high**
```text
Do A2 T2 from docs/analytics/A2-events.md. Follow "How to follow this plan", read only T2's Read line, use grunt for the steps marked Grunt, and stop after T2's done commit.
```
**T3 — Sonnet 5.5, high**
```text
Do A2 T3 from docs/analytics/A2-events.md. Follow "How to follow this plan", read only T3's Read line, use grunt for the steps marked Grunt, and stop after T3's done commit.
```
**T4 — Sonnet 5.5, medium**
```text
Do A2 T4 from docs/analytics/A2-events.md. Follow "How to follow this plan", read only T4's Read line, use grunt for the steps marked Grunt, and stop when T4 says the PR is ready.
```

## Decisions

The master plan's D1–D16 apply unless a row below replaces one. A2 adds D17–D20 to the master plan
(*After approval*, AM.3).

**Asked on 2026-12-07 (owner answers):**

| # | Question | Owner's answer (2026-12-07) |
|---|---|---|
| Q1 | A1 (PR #34) is not merged; A2 builds on it. How does the A2 branch start? | **"Merge A1 now, then continue."** Done in this session: squash merge `a05189b` into `feat/analytics`; A2 cut from it |
| Q2 | `?plant=` and `?area=` use `replaceState`, which GA4's history page views listen to, so each pop-up and filter is likely a page view. Turning that off also loses client-navigation page views. | **Keep history page views.** `plant_view` stays the key event; A3 check 10 confirms on the real property (D20) |
| Q3 | `model_view` on `/map`: the side preview loads a model on every visit without a click | **Add a `surface` param** (`map_preview` \| `plant_popup`) to `model_view` and `model_error` |
| Q4 | Evidence for event wiring that should not change any page | **"You should not be editing existing pages; the privacy notice should be just a small pop-up somewhere in the page."** Clarified by Q5, Q6 |
| Q5 | The privacy pop-up: what replaces A1's `/privacy` page, footer link and Cookie settings button? | **The pop-up replaces `/privacy` and the footer link:** `/privacy` 308 → `/`, the footer back to Figma, the banner's "Privacy" opens a small dialog, and a small fixed "Cookie settings" button after a choice (D17, D18) |
| Q6 | How strict is "no editing existing pages"? | **No visible or markup change.** Page files, `SiteFooter` and the `/faq` markup stay as they are; contact clicks come from one delegated listener in `SiteAnalytics`; components get `track()` calls in handlers and effects only, proven by a pixel diff (AE 0) instead of a Figma audit (D19) |

**New master-plan decisions (owner, 2026-12-07):**

| # | Decision | Replaces |
|---|---|---|
| D17 | The privacy notice is a **small dialog** (native `<dialog>`, `showModal()`), opened by the banner's "Privacy" button. `/privacy` is removed and 308-redirects to `/`. Copy: Appendix A.2 (the A1 page, shortened) | D3 (`/privacy` page) |
| D18 | No footer link. After Accept or Decline, a small **Cookie settings** pill is fixed at the bottom left (16px from the edges, `z-index: 80`); it reopens the banner, whose "Privacy" opens the dialog | D11 |
| D19 | Events add **no markup** to existing pages: `track()` calls go into existing handlers and effects; contact clicks are caught by one capture-phase listener in `SiteAnalytics` (`.footer` and `.faq-contact` links). Evidence: pixel diff AE 0 at 1440 and 390 | — |
| D20 | GA4 *page changes based on browser history events* stays **on**: `?plant=`/`?area=` changes are page views with per-plant paths; client navigation needs the setting. A3 check 10 confirms | the master plan's "Check in A2" |

**Planning decisions (reasons given; the owner may overrule them in review):**

| # | Decision | Reason |
|---|---|---|
| AD1 | `track()` sends only when consent defaults were applied (`window.__mbgConsentDefaults`, set by A1's `applyConsentDefaults()` only after Accept on a page with a valid ID). Events wait in a queue until `window.gtag` exists (defined by `<GoogleAnalytics>`'s init script together with `js` and `config`), checking every 200 ms for 5 s, then the queue is dropped | A `?plant=` deep link fires `plant_view` in a mount effect, before `<GoogleAnalytics>` has run `config`; an event before `config` has no destination |
| AD2 | `plant_view` fires from an effect on the open plant's id in `MapExplorer` and `SpeciesBrowser`, so the open button, Previous/Next and the `?plant=` deep link all count, once per plant shown | The master plan names `openPlantById`/`openPlant`, but Previous/Next on `/map` bypass `openPlantById` and the deep link bypasses `openPlant` |
| AD3 | `model_view` fires when `ready` turns true (once per loaded model), not from `onReady` | `ModelScene` calls `onReady` on every render (inline callback), so it would repeat |
| AD4 | `species_filter` sends the area's **label** (`All`, `3D plant models` or the area title), not its id | Ids are database numbers and mean nothing in GA4 reports |
| AD5 | `search` sends the trimmed term 1 s after typing stops, never empty, never the same term twice in a row | The master plan's rule, plus no duplicates when the box loses and regains the same text |
| AD6 | `map_place_select` fires on marker **click** (mouse, touch, Enter or Space), not on hover or focus; `?place=` deep links send nothing | Hover and focus open the card without a choice; the deep link is a page view already |
| AD7 | `contact_click` methods: `tel:` → `phone`, `mailto:` → `email`, `facebook.com`/`m.me`/`messenger.com` → `facebook`; other links (Explore list, holiday poster) send nothing. The dialog's mailto link sends nothing (outside `.footer`/`.faq-contact`) | The master plan's three methods; the dialog is not a contact surface |
| AD8 | `getAnalyticsConfig()` also returns `contactEmail` (the setting when it is an email address, else `null`); the pages already spread it into `<SiteAnalytics>`, so no page file changes | The dialog names the contact email like A1's page (A1 AD3) |
| AD9 | The corner button must not cover a link or control at the end of any page. If `privacy.mjs` P6 finds one, T1 adds the body padding rule in Appendix B.5 (the commented block); otherwise it stays out | The pill sits over the footer's bottom-left corner only at the scroll end |
| AD10 | Test infrastructure is A1's: `a1.sh`, `a1-pg`, `requests.mjs`, `consent.mjs` (T1 edits its `/privacy` parts); new scripts go in `node_modules/.cache/a1/` | One database and helper for the whole feature |
| AD11 | Custom dimensions (event parameters) and key events are registered in the GA4 property in **A3** (AM.6), not in A2 | They need the real property; GA4 reports show custom parameters only once registered |

## Scope and exclusions

**In:** S6 (privacy dialog, corner button, `/privacy` removal, footer revert); S3 (all eleven
events); check 5; the `?plant=` outcome (D20); the footer `figma-fidelity` audit (the footer changes
back to Figma). **Out:** GA4 property settings, custom dimensions, key events (A3, AD11); LCP check 9
and live check 10 (A3); `AGENTS.md`/`README.md`/`docs/HANDOFF.md` (A3); a `contact_click` for the
dialog's email link (AD7); events on `/admin` (D7).

## Design source

| Part | Figma | Rule |
|---|---|---|
| Footer (`app/SiteFooter.jsx`) | New Footer `662:6401`; © text `662:6314` | Back to the design: the © line only (A1's " · Privacy" removed) |
| Privacy dialog | **none** (D17) | The banner's surface `rgba(32,46,19,.98)`, `--paper` text, Inter 14/20; title in ITC Flora (`--font-display`) 24px `--cream`; `--radius-card`; 1px `rgba(233,233,145,.35)` border; `--cream` links and focus rings; backdrop `rgba(0,0,0,.55)`; width `min(560px, 100vw − 32px)`, height ≤ `min(80vh, 720px)`, the body scrolls (Appendix B.5) |
| Cookie settings pill | **none** (D18) | Same surface, `--paper` 12/16 600, 1px `rgba(233,233,145,.45)` border, `999px` radius, hover `--cream` border and white text, `--cream` focus ring (Appendix B.5) |
| Banner "Privacy" | none (A1-2) | Looks as before (`.consent-banner__link`), now a `<button>` |
| Every page in T2/T3 | unchanged | Pixel diff AE 0 (D19) |

**Intended deviations** (`docs/REDESIGN_PLAN.md` → *Accepted deviations*, T4): **A1-1** (footer
link) and **A1-3** (`/privacy` page) withdrawn by A2; new **A2-1**: the privacy dialog and the
Cookie settings pill have no Figma frame (D17, D18).

## Routes and redirects

| Path | Old | Status | Access |
|---|---|---|---|
| `/privacy` | A1's page | **308 → `/`** (`next.config.mjs` `redirects()`) | public |

No other route changes. No admin page changes.

## Data, migrations and seed

None. `getAnalyticsConfig()` reads the existing `contact_email` key (AD8).

## New dependencies and assets

None (no npm package, asset or service). The owner's test GA4 property is not needed until A3.

## Files

| File | Task | Change |
|---|---|---|
| `app/privacy/page.jsx`, `app/privacy/CookieSettingsButton.jsx` | T1 | **deleted** |
| `app/PrivacyDialog.jsx` (new) | T1 | Appendix B.3 |
| `app/SiteAnalytics.jsx` | T1, T2 | dialog and pill (B.4); contact listener (B.7) |
| `app/ConsentBanner.jsx` | T1 | "Privacy" becomes a button (B.4) |
| `lib/content.js` | T1 | `contactEmail` (B.2) |
| `app/SiteFooter.jsx` | T1 | © line back to the design |
| `app/globals.css` | T1 | `.footer__privacy` block removed; dialog and pill block appended (B.5) |
| `app/pages.css` | T1 | privacy page block removed (`:2942` to the end) |
| `next.config.mjs` | T1 | `/privacy` redirect |
| `lib/analytics.js` (new) | T2 | Appendix B.6 |
| `app/SiteNav.jsx`, `app/FaqAccordion.jsx`, `app/map/GardenMap.jsx` | T2 | B.7 |
| `app/map/MapExplorer.jsx`, `app/species/SpeciesBrowser.jsx`, `app/ModelViewer.jsx`, `app/map/PlantPreview.jsx`, `app/species/PlantDetails.jsx` | T3 | B.8 |
| `docs/ANALYTICS_PLAN.md`, `docs/REDESIGN_PLAN.md`, this file | T4 | docs |

## Facts the edits rely on (at `a05189b`)

- `lib/consent.js`: `applyConsentDefaults()` `:41-50` sets `window.__mbgConsentDefaults`;
  `gtag()` shim `:35-38` pushes `arguments`; `openConsentSettings()` `:81-83` dispatches
  `CONSENT_OPEN_EVENT`, which `SiteAnalytics` handles (`:28-30`) by reopening the banner.
- `@next/third-parties` 16.5.0 `GoogleAnalytics` (source read 2026-12-07): its inline script
  `_next-ga-init` declares `function gtag(){dataLayer.push(arguments)}` (a global, so
  `window.gtag`), then `gtag('js')`, `gtag('config', id)`. Its `sendGAEvent` only pushes to
  `dataLayer` with no ordering guard, hence our own `track()` (AD1).
- `app/SiteAnalytics.jsx`: props `{ gaId = null }` `:16`; mount effect `:23-31`; `showBanner` `:33`;
  `if (!enabled) return null;` `:53`; the JSX `:72-84` (`<ConsentBanner … onDecline={decline} />`
  `:74-81`, `<GoogleAnalytics>` `:82`).
- `app/ConsentBanner.jsx`: `import Link from "next/link";` `:1`; props `:5`; the `<Link
  className="consent-banner__link" href="/privacy">` `:17-19`.
- `lib/content.js:14-17` `getAnalyticsConfig()` returns `{ gaId }`. Every public page renders
  `<SiteAnalytics {...getAnalyticsConfig(settings)} />`.
- `app/SiteFooter.jsx:51-57` the © `<p>` with `footer__sep` and the `/privacy` `<Link>` (`Link` is
  still used by the Explore list). `app/globals.css:1003-1017` `.footer__privacy` rules (`:1018`
  blank); the consent block `:2100-2210` ends the file. `app/pages.css:2942` starts the privacy block
  (`/* --- Privacy page …`), which runs to the end (`:3106`).
- `next.config.mjs:46-48` the `/map2` redirect, then `];`.
- `app/SiteNav.jsx:59-73` Book Now: `<a … onClick={close}>` (`:65`) when `bookingUrl` is set, else
  `<Link … onClick={close}>` (`:70`).
- `app/FaqAccordion.jsx:23` `onClick={() => setOpen(isOpen ? -1 : index)}`; item 0 starts open.
- `app/map/GardenMap.jsx:64-65` WebGL 2 check (`else setMode("poster");`); `onError` `:216-219`
  (scene error boundary in `GardenScene.jsx:20-40`, GLB `/models/map/garden.glb` `:53`); marker
  `onClick` `:355-362` (`onMarkerSelect(place.id);` `:356`); places have `number`, `title`.
- `app/map/MapExplorer.jsx:78` `const openPlantData = …`; Previous/Next (`stepPlant` `:80-83`) call
  `setOpenPlant` directly. No `?plant=` on `/map` (only `?place=`, `:57-68`).
- `app/species/SpeciesBrowser.jsx`: `useRef` already imported `:3`; `const trimmed = query.trim();`
  `:104`; `selectArea` `:130-133`; `const openPlantData = …` `:143`; the sort `<select … onChange>`
  `:225`; `?plant=` deep link read on mount `:91-94`; card button `.species-card__open[data-plant-id]`.
- `app/ModelViewer.jsx`: signature `:175`; reset effect `:184-187`; `<ModelErrorBoundary onError>`
  `:202-207`. Used by `app/map/PlantPreview.jsx:67` (`<ModelViewer key={plant.id} model={plant.model}
  hotspots={[]} hint={false} />`, button `.explore-preview__btn` "View in 3D") and
  `app/species/PlantDetails.jsx:171` (`<ModelViewer model={plant.model} hotspots={plant.hotspots} />`;
  Previous/Next `.plant-modal__steps .plant-modal__btn`).
- `/faq` contact card: section `.faq-contact` with the Facebook URL and `mailto:` links (`app/faq/page.jsx`);
  the footer's contact list has `tel:`, the Facebook URL and `mailto:` (`app/SiteFooter.jsx:13-23`).
- GA4 limits (support.google.com 9267744, read 2026-12-07): event names ≤ 40 characters, parameter
  values ≤ 100, 25 parameters per event; enhanced measurement page views listen to `pushState`,
  `popstate` and `replaceState` (9216061); outbound clicks send `click` with `link_url`, `outbound`.

## Test environment

`a1-pg` was stopped at the end of A1 (`--rm`, so it is gone). T1 runs `db-up`, then
`ids G-TEST12345`. If `node_modules/.cache/a1/a1.sh` is missing (for example after a clean
`npm ci`), T1 recreates `a1.sh`, `requests.mjs`, `admin-shot.mjs` from A1 plan Appendices C and D
and stops to ask before rewriting `consent.mjs` (A1 Appendix F).

## Tasks

### T1 — Privacy dialog, Cookie settings button, `/privacy` removed

**Model:** Opus 5.5, high; grunt for two batches.

**Read:** *Decisions*; *Design source*; *Routes and redirects*; *Facts the edits rely on*; *Test
environment*; this task; Appendix A; Appendix B.1–B.5; Appendix C (`privacy.mjs`) and Appendix D.1
(`consent.mjs` edits); Appendix F (T1 part); `node_modules/.cache/a1/consent.mjs`;
`docs/analytics/A1-foundation-consent.md` Appendix F (what `consent.mjs` checks).

**Grunt:** "A2 T1 baseline", "A2 T1 check". **Main:** `db-up`, `ids`, code, scripts, compare, commits.

**Files:** deleted `app/privacy/page.jsx`, `app/privacy/CookieSettingsButton.jsx`; new
`app/PrivacyDialog.jsx`; `app/SiteAnalytics.jsx`, `app/ConsentBanner.jsx`, `lib/content.js`,
`app/SiteFooter.jsx`, `app/globals.css`, `app/pages.css`, `next.config.mjs`. Evidence in
`docs/evidence/a2/t1/`: `t1-figma.json`, `t1-home-figma.jpg`, `t1-privacy-compare.jpg`,
`t1-dialog-{1440,390}.png`, `t1-pill-{home,map}-{1440,390}.png`, `t1-privacy.md`, `t1-consent.md`,
`t1-requests-compare.md`.

**Steps:**

1. **(main)** `git log --oneline -1` (expect `a05189b` or a later A2 plan commit);
   `ls node_modules/.cache/a1/` (Test environment rule if missing); `bash node_modules/.cache/a1/a1.sh db-up`;
   `bash node_modules/.cache/a1/a1.sh ids G-TEST12345`.
2. **Grunt — "A2 T1 baseline":** `mkdir -p docs/evidence/a2/t1`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh requests > node_modules/.cache/a1/a2-t1-before-requests.md; cat node_modules/.cache/a1/a2-t1-before-requests.md`
   (expect `/privacy status=200`, `total tracking requests: 0`); `bash node_modules/.cache/a1/a1.sh stop`.
3. Code (Appendix B.1–B.5): `git rm app/privacy/page.jsx app/privacy/CookieSettingsButton.jsx`; the
   redirect; `lib/content.js`; new `app/PrivacyDialog.jsx`; `app/ConsentBanner.jsx`;
   `app/SiteAnalytics.jsx`; `app/SiteFooter.jsx`; CSS removals and the appended block.
4. **(main)** Edit `requests.mjs` and `consent.mjs` (Appendix D.1); write `privacy.mjs` (Appendix C).
5. **Grunt — "A2 T1 check":** `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run privacy.mjs on | tee docs/evidence/a2/t1/t1-privacy.md`;
   `bash node_modules/.cache/a1/a1.sh run privacy.mjs shots docs/evidence/a2/t1 t1 | tee -a docs/evidence/a2/t1/t1-privacy.md`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs on | tee docs/evidence/a2/t1/t1-consent.md`;
   `bash node_modules/.cache/a1/a1.sh requests`.
6. **(main, inline, one command each):** `a1.sh ids -`;
   `a1.sh run privacy.mjs off | tee -a docs/evidence/a2/t1/t1-privacy.md`;
   `a1.sh run consent.mjs off 480 | tee -a docs/evidence/a2/t1/t1-consent.md`; `a1.sh ids G-TEST12345`.
7. **(main)** If P6 printed `FAIL` (a control under the pill): uncomment the B.5 padding rule, add
   the B.4 "Only if P6 fails" effect, rerun step 5, and say so in the Outcome. Otherwise leave both
   out.
8. **(main)** Look at the shots: dialog readable and inside the viewport at 1440 and 390, the
   cookie list readable at 390, the pill clear of the `/map` zoom pill and legend. Write
   `t1-requests-compare.md` (*Before*: `a2-t1-before-requests.md`; *After*: step 5's `requests` and
   P1).
9. **(main)** Code commit. Write `t1-figma.json` (Appendix F), then
   `FIGMA_CONFIG=docs/evidence/a2/t1/t1-figma.json bash node_modules/.cache/a1/a1.sh compare a05189b <T1 code commit> docs/evidence/a2/t1 t1 home=/ privacy=/privacy`
   (`home` three-panel, © line boxed; `privacy` two-panel: A1's page vs the redirect to `/`). Done commit.

**Test plan:** `privacy.mjs on` P1–P6 and `off` P7 `PASS`; `consent.mjs on`/`off` no `FAIL` (C4b may
be `INFO`); `/privacy` → 308 `/`; footer height on `/` at 1440 still 480 (C7c); build passes.

**Done when:**
- [x] `t1-privacy.md` and `t1-consent.md` have no `FAIL`; P6's outcome (and AD9's rule, if used) in the Outcome.
- [x] Dialog, pill and compare images committed; the footer © line matches Figma in `t1-home-figma.jpg`.

**Evidence:** `t1-home-figma.jpg`, `t1-privacy-compare.jpg`, dialog and pill shots, `t1-privacy.md`,
`t1-consent.md`, `t1-requests-compare.md`.

**Commit:** `feat(analytics): privacy notice in a dialog, Cookie settings button, /privacy removed`

### T2 — `track()` and the site-wide events

**Model:** Sonnet 5.5, high; grunt for two batches.

**Read:** *Decisions*; *Facts the edits rely on*; this task; Appendix B.6–B.7; Appendix D.2
(`events.mjs`, rows E0–E5) and Appendix E (`pixshots.mjs`); `node_modules/.cache/a1/consent.mjs`
(helpers to reuse).

**Grunt:** "A2 T2 before", "A2 T2 check". **Main:** `ids`, code, scripts, `psql`, commits.

**Files:** new `lib/analytics.js`; `app/SiteAnalytics.jsx`, `app/SiteNav.jsx`, `app/FaqAccordion.jsx`,
`app/map/GardenMap.jsx`. Evidence in `docs/evidence/a2/t2/`: `t2-events.md`, `t2-pixel-compare.md`.

**Steps:**

1. **(main)** Write `node_modules/.cache/a1/pixshots.mjs` (Appendix E.1); `a1.sh ids -`.
2. **Grunt — "A2 T2 before"** (code not changed yet): `mkdir -p docs/evidence/a2/t2`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run pixshots.mjs node_modules/.cache/a2-pix/t2-before`;
   `bash node_modules/.cache/a1/a1.sh stop`.
3. Code (Appendix B.6, B.7).
4. **(main)** Write `node_modules/.cache/a1/events.mjs` with rows E0–E5 (Appendix D.2).
5. **Grunt — "A2 T2 check":** `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run pixshots.mjs node_modules/.cache/a2-pix/t2-after`;
   `bash -c 'for f in node_modules/.cache/a2-pix/t2-before/*.png; do n=$(basename $f); printf "%s AE " $n; magick compare -metric AE $f node_modules/.cache/a2-pix/t2-after/$n null: 2>&1; echo; done' | tee docs/evidence/a2/t2/t2-pixel-compare.md`.
6. **(main, inline):** `a1.sh ids G-TEST12345`;
   `a1.sh run events.mjs on | tee docs/evidence/a2/t2/t2-events.md`; set the booking URL
   (*Quick reference*); `a1.sh run events.mjs booking | tee -a docs/evidence/a2/t2/t2-events.md`;
   reset it to `''`; `a1.sh ids -`; `a1.sh run events.mjs off | tee -a docs/evidence/a2/t2/t2-events.md`;
   `a1.sh ids G-TEST12345`.
7. **(main)** Judge the pixel diff (Appendix E.3). Head `t2-pixel-compare.md` with
   `# A2 T2 — pixel diff (D19)`, the refs, and "ID blank; WebGL 2 off on /map". Code commit, done commit.

**Test plan:** E0–E5 `PASS` (collect rows may be `INFO`); every shot AE 0 or noise; build passes.

**Done when:**
- [x] `t2-events.md` has no `FAIL`; `t2-pixel-compare.md` shows no real difference.

**Evidence:** `t2-events.md`, `t2-pixel-compare.md`.

**Commit:** `feat(analytics): track() and the Book Now, contact, FAQ and map events`

### T3 — Plant, model and species events

**Model:** Sonnet 5.5, high; grunt for two batches.

**Read:** *Decisions*; *Facts the edits rely on*; this task; Appendix B.6 (`track()`, to call) and
B.8; Appendix D.2 (rows E6–E11) and Appendix E.3; `node_modules/.cache/a1/events.mjs` (T2's script,
to extend).

**Grunt:** "A2 T3 before", "A2 T3 check". **Main:** `ids`, code, the E6–E11 rows, commits.

**Files:** `app/map/MapExplorer.jsx`, `app/species/SpeciesBrowser.jsx`, `app/ModelViewer.jsx`,
`app/map/PlantPreview.jsx`, `app/species/PlantDetails.jsx`. Evidence in `docs/evidence/a2/t3/`:
`t3-events.md`, `t3-pixel-compare.md`.

**Steps:**

1. **(main, inline)** `bash node_modules/.cache/a1/a1.sh ids -`.
2. **Grunt — "A2 T3 before"** (code not changed yet): `mkdir -p docs/evidence/a2/t3`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run pixshots.mjs node_modules/.cache/a2-pix/t3-before`;
   `bash node_modules/.cache/a1/a1.sh stop`.
3. Code (Appendix B.8).
4. **(main)** Add rows E6–E11 to `node_modules/.cache/a1/events.mjs` (Appendix D.2).
5. **Grunt — "A2 T3 check":** `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run pixshots.mjs node_modules/.cache/a2-pix/t3-after`;
   `bash -c 'for f in node_modules/.cache/a2-pix/t3-before/*.png; do n=$(basename $f); printf "%s AE " $n; magick compare -metric AE $f node_modules/.cache/a2-pix/t3-after/$n null: 2>&1; echo; done' | tee docs/evidence/a2/t3/t3-pixel-compare.md`.
6. **(main, inline):** `a1.sh ids G-TEST12345`;
   `a1.sh run events.mjs on | tee docs/evidence/a2/t3/t3-events.md` (now E0–E11).
7. **(main)** Judge the pixel diff (Appendix E.3); head `t3-pixel-compare.md` like T2's. Code
   commit, done commit.

**Test plan:** E0–E11 `PASS` (collect rows may be `INFO`; E5b and E8 `INFO` only where the spec
allows); pixel diff clean; build passes.

**Done when:**
- [x] `t3-events.md` has no `FAIL`; `t3-pixel-compare.md` shows no real difference.

**Evidence:** `t3-events.md`, `t3-pixel-compare.md`.

**Commit:** `feat(analytics): plant, 3D model and species events`

### T4 — Audit, check 5, docs, PR

**Model:** Sonnet 5.5, medium; grunt for one batch.

**Read:** *Decisions*; *Design source*; *Test plan (milestone)*; *Risks*; *Traceability*; *After
approval* (PR number); this task; `docs/ANALYTICS_PLAN.md` (*Progress*, *Milestones → A2*,
*Events*, *Verification*); `docs/REDESIGN_PLAN.md` → *Accepted deviations* (the `**A1**` block).

**Grunt:** "A2 T4 check". **Main:** the audit and fixes, docs, git, `gh`, `db-down`, the vault.

**Files:** `docs/ANALYTICS_PLAN.md`, `docs/REDESIGN_PLAN.md`, this file; code only for audit fixes.

**Steps:**

1. **(main) Audit.** Run the `figma-fidelity` agent: *"Audit the shared footer (`app/SiteFooter.jsx`,
   the `.footer*` rules in `app/globals.css`) against New Footer `662:6401` in file
   `rMr6PAgg6ZPWsDdQwbPGgk`. A2 removed A1's ' · Privacy' link; nothing should differ from the
   design. Report MATCH / MISMATCH / PARTIAL, one row per item, with file:line. Note: Figma
   `662:6319` is an empty frame; the Explore links' 12px gap comes from column `662:6317`."* Fix each
   real finding (`fix(analytics): <what> (A2 audit)`) or record it under *Design source* with its
   reason.
2. **(main)** `docs/REDESIGN_PLAN.md` → *Accepted deviations*, the `**A1**` block: append
   " (withdrawn by A2, 2026-12-07: footer back to the design)" to item 1 and " (withdrawn by A2: the
   notice is a dialog)" to item 3; after the block add `**A2** ([A2-events.md](analytics/A2-events.md),
   *Design source*):`, a blank line, `1. The privacy dialog and the Cookie settings pill have no Figma
   frame (master plan D17, D18); they follow the consent banner's theme.`, a blank line.
3. **(main)** `docs/ANALYTICS_PLAN.md`: tick the A2 boxes (AM.4's list); under *Events* replace the
   "Check in A2" paragraph with the D20 outcome: "**Outcome (A2, owner 2026-12-07, D20):** history
   page views stay on; each pop-up or filter change is a page view with its `?plant=`/`?area=` path;
   `plant_view` is the key event. A3 check 10 confirms it."
4. **Grunt — "A2 T4 check":** `bash node_modules/.cache/a1/a1.sh serve` (build tail);
   `bash node_modules/.cache/a1/a1.sh run events.mjs on`; `bash node_modules/.cache/a1/a1.sh run privacy.mjs on`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs on`; `bash node_modules/.cache/a1/a1.sh requests`;
   `ls -l docs/evidence/a2/*/`.
5. **(main)** Commit `docs(analytics): A2 deviations, events outcome and checklist [skip deploy]`.
6. **(main) Publish.** `<n>` = the draft PR from approval. Write `node_modules/.cache/a1/a2-pr-body.md`:
   `## What and why` (the privacy dialog and pill, D17–D20, AD1–AD3 one line each);
   `## Test steps` (on `npm run build && npm start` with a seeded database and `G-TEST12345` set:
   open `/` in a private window, click the banner's Privacy, read the dialog, Escape; Accept; see
   the Cookie settings pill; DevTools console: `dataLayer.filter(e => e[0] === "event")` after
   clicking Book Now, a footer contact link, a map marker, a plant, a 3D model, a species search,
   area and sort, an FAQ question; `/privacy` redirects to `/`; Cookie settings → Decline removes
   `_ga*` cookies); **`## For the owner before merge`**: read the dialog copy (Appendix A.2) and
   confirm it with MBG; `## Test evidence` (build tail, `t2-events.md`/`t3-events.md` summaries
   and the final run, the pixel-diff tables, `t1-privacy.md`, the audit table; images inline:
   `t1-dialog-1440.png`, `t1-dialog-390.png`, `t1-pill-home-1440.png`, `t1-pill-map-390.png`,
   `t1-home-figma.jpg`, the others in `<details>`); `## Production` (no migration, no new setting;
   nothing reaches `main` before A3). No AI attribution line. Then `git push -u origin feat/analytics-a2`;
   `gh release create pr-<n>-evidence docs/evidence/a2/*/*.png docs/evidence/a2/*/*.jpg --prerelease --target feat/analytics-a2 --title "PR #<n> evidence (A2)" --notes "Screenshots for PR #<n>."`;
   `gh pr edit <n> --title "feat(analytics): A2 events and the privacy dialog" --body-file node_modules/.cache/a1/a2-pr-body.md`;
   `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName` (expect `false`, `feat/analytics`).
   Do not merge.
7. **(main)** Fill in the T4 row, this file's Status ("in PR #<n>") and the master plan's A2 row
   (`In PR #<n>`); commit `docs(analytics): A2 PR ready [skip deploy]`; `git push`.
8. **(main)** `a1.sh stop`; `a1.sh db-down`; vault Handoff (PR link; next: the owner verifies and
   says "merge A2"; then `/plan-milestone docs/ANALYTICS_PLAN.md A3`).

**Test plan:** audit resolved; final build and the three scripts clean; PR images inline.

**Done when:**
- [x] Audit findings fixed or recorded; A1-1/A1-3 withdrawn and A2-1 added in `docs/REDESIGN_PLAN.md`.
- [x] `gh pr view`: `isDraft: false`, base `feat/analytics`; images render inline.

**Evidence:** none new unless an audit fix changes the footer (then rerun T1's compare as `t4`).

**Commits:** `fix(analytics): <what> (A2 audit)` (only for fixes);
`docs(analytics): A2 deviations, events outcome and checklist [skip deploy]`;
`docs(analytics): A2 PR ready [skip deploy]`.

## Test plan (milestone)

1. Every task's test plan, in order, on the production build (`a1.sh serve`) against `a1-pg`.
2. Master plan checks: **5** (`events.mjs` E0–E11); **1–4, 6** again (`consent.mjs on`/`off`, after
   T1's edits); **7** now through the pill (`privacy.mjs` P5).
3. Privacy dialog at 1440 and 390; keyboard: opens from the banner's Privacy button, Escape closes
   and focus returns to it; the pill clear of controls (P6).
4. No markup change from the events (D19): pixel diff in T2 and T3.
5. **Evidence:** `npm run build` passes (`serve` output); the footer `figma-fidelity` audit; the
   Old | New | Figma image for `/` and the dialog/pill shots inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|---|---|---|---|
| Events before `gtag('config')` are lost (deep link, early clicks) | New (AD1) | Queue until `window.gtag` exists | T3 E6c checks order |
| An event sent without consent, with the ID blank or on `/admin` | Master plan D2, D7 | `track()` requires `__mbgConsentDefaults`; admin has no `SiteAnalytics` | T2 E0 |
| `model_view` repeats on every render | New (AD3) | Fires on `ready` turning true | T3 E7 counts |
| Map preview auto-load inflates `model_view` | Owner Q3 | `surface` param | T3 E7 |
| `?plant=`/`?area=` page views read as noise in reports | Master plan *Events* | D20: kept; A3 check 10 confirms | A3 |
| Event wiring changes a page | Owner Q4/Q6 (D19) | Handlers and effects only; pixel diff | T2, T3 |
| The pill covers a control at the end of a page | New (D18) | P6 hit test; AD9 padding rule | T1 P6 |
| The dialog does not fit at 390, or traps focus wrongly | New (D17) | Native modal `<dialog>`; size rules; P3 and shots | T1 |
| Old `/privacy` links (bookmarks) | New (D17) | 308 to `/` | T1 P1 |
| Privacy copy wrong or incomplete after shortening | Master plan *Risks* | Facts from A1's dated page; owner reviews before merge (PR section) | T4 |
| Custom parameters invisible in GA4 reports | New (AD11) | A3 registers custom dimensions and key events (AM.6) | A3 |
| Ad blockers undercount | Master plan *Risks* | Nothing breaks; `track()` never throws | — |
| Lazy images or smooth scrolling skew shots and hit tests | Vault traps | `pixshots.mjs` scrolls through with `behavior: "instant"` | T2, T3 |
| `pkill -f` kills the shell; a stray server answers | Vault traps | `a1.sh` only; :3001/:5433 | rules 6, 7 |
| `book_now_click` = booking intent only once `booking_url` is set | Master plan *Risks* | Unchanged: `destination` tells them apart | T2 E1 |

## Traceability

| A2 checklist item (`docs/ANALYTICS_PLAN.md`, with AM.4) | Delivered by | Evidence |
|---|---|---|
| `lib/analytics.js` `track()`; every event wired at its hook point | T2, T3 | `t2-events.md`, `t3-events.md` (E1–E11) |
| Verification check 5; the `?plant=` outcome recorded | T2–T4 | `t3-events.md` and T4's final run; master plan *Events* outcome (D20) |
| Privacy dialog, Cookie settings pill, `/privacy` → `/`, footer back to Figma | T1 | `t1-privacy.md`, dialog and pill shots, `t1-home-figma.jpg`, `t1-privacy-compare.jpg` |
| No markup change from the events (D19) | T2, T3 | `t2-pixel-compare.md`, `t3-pixel-compare.md` |
| Footer `figma-fidelity` audit; A1-1/A1-3 withdrawn, A2-1 recorded | T4 | Audit table in the PR; `docs/REDESIGN_PLAN.md` |
| Owner reviews the dialog copy (replaces A1's open privacy review) | owner, before merge | PR section "For the owner before merge" |

## Open questions

- **For the owner, in this review:** the dialog copy (Appendix A.2), shortened from A1's page; a
  named Data Protection Officer if MBG wants one (A1 Q4).
- **For A3:** the GA4 property set-up (custom dimensions, key events), and D20 on the real property.

## After approval (planning session, not the build)

On `feat/analytics-a2`, one commit `docs(analytics): A2 detailed plan [skip deploy]` with this file
(Status → "approved by the owner (<date>)") and these `docs/ANALYTICS_PLAN.md` edits:

- **AM.1** *Progress*: A1 row → `Merged` (PR #34, squash `a05189b`); A2 row → plan link
  `[A2-events.md](analytics/A2-events.md)`, `In progress`, `#<n>`; A2 *Scope* → `S3, S6`; milestone
  name → "Events & privacy dialog".
- **AM.2** *Milestones → A1*: the item "owner has reviewed the privacy wording" → "~~owner has
  reviewed the privacy wording~~ superseded: the notice became a dialog in A2 (D17); reviewed in
  A2's PR".
- **AM.3** *Decisions*: add rows D17–D20 (this file's table, with "owner, 2026-12-07"); mark D3 and
  D11 "replaced by D17 / D18 (2026-12-07)".
- **AM.4** *Milestones → A2*: heading "A2 — Events & privacy dialog"; text "All events in the
  *Events* table (S3) and the privacy dialog (S6)." Checklist: the two existing items plus
  `- [ ] Privacy dialog from the banner, Cookie settings pill, /privacy → /, footer back to Figma (D17, D18)`,
  `- [ ] No markup change from the events: pixel diff AE 0 (D19)`,
  `- [ ] Footer figma-fidelity audit; A1-1/A1-3 withdrawn, A2-1 recorded`.
- **AM.5** *Scope items*: S4 → "Replaced by S6 (2026-12-07)"; new row **S6** "Privacy dialog:
  `app/PrivacyDialog.jsx` from the banner; Cookie settings pill; `/privacy` 308 → `/`; footer © line
  back to the design" (files as *Files* T1, milestone A2); S3 files → "`lib/analytics.js`,
  `SiteAnalytics` (contact listener), `SiteNav`, `FaqAccordion`, `GardenMap`, `MapExplorer`,
  `SpeciesBrowser`, `ModelViewer`, `PlantPreview`, `PlantDetails`". *Events* table: `model_view` and
  `model_error` params `plant_id`, `surface`: `map_preview` \| `plant_popup`; `plant_view` "fired
  whenever the pop-up shows a plant (open, Previous/Next, `/species?plant=`)"; `species_filter`
  `area` = the area's label; `contact_click` "footer and `/faq` contact links, via one listener in
  `SiteAnalytics`".
- **AM.6** *Milestones → A3*, add `- [ ] GA4 property: event-scoped custom dimensions for the event
  parameters; key events book_now_click, plant_view, contact_click (A2 AD11)`; the hand-over note
  repeats them.
- **AM.7** *Verification*: 1 "→ no banner, no Cookie settings pill, zero tracking requests"; 7
  "Cookie settings pill → Decline → `_ga*` cookies gone, no further requests"; *Evidence* A2: "event
  logs `*-events.md`; pixel diffs; dialog and pill shots; footer Old \| New \| Figma for `/`".

Then push, open a **draft** PR into `feat/analytics` (title `feat(analytics): A2 events and the
privacy dialog`, body linking this plan, no AI attribution), put its number into AM.1 with a
follow-up commit, and update the vault Handoff ("Next: A2 T1 on Opus 5.5 · high", PR link).

## Appendix A — copy (exact)

### A.1 Banner and pill

Banner unchanged except that `Privacy` is a button. Pill: `Cookie settings`.

### A.2 Privacy dialog

The JSX in Appendix B.3 is the copy. Title `Privacy`; close button `aria-label="Close"` with `×`.
`{contact}` = the contact email as a `mailto:` link, else the link `the contact details on our FAQ
page` → `/faq` (A1 AD3).

## Appendix B — code (verbatim)

### B.1 Redirect, `next.config.mjs` after `:47`

```js
      // A2 (docs/analytics/A2-events.md D17): the privacy notice is a dialog now.
      { source: "/privacy", destination: "/", permanent: true },
```

### B.2 `lib/content.js:14-17` → 

```js
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A valid GA4 ID (or null) and the contact email for the privacy dialog (A2 AD8).
export function getAnalyticsConfig(settings) {
  const gaId = normalizeGaId(settings?.ga_measurement_id);
  const email = String(settings?.contact_email ?? "").trim();
  return {
    gaId: GA_ID_PATTERN.test(gaId) ? gaId : null,
    contactEmail: EMAIL_PATTERN.test(email) ? email : null,
  };
}
```

### B.3 `app/PrivacyDialog.jsx` (new)

```jsx
"use client";

import { useEffect, useRef } from "react";

// The privacy notice in a small dialog (master plan D17; no Figma frame: the consent banner's
// theme). Opened from the banner's "Privacy" button; rendered by SiteAnalytics only. Facts
// about Google Analytics were checked on its help pages on 2026-12-07.
export default function PrivacyDialog({ open, contactEmail, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const contact = contactEmail ? (
    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
  ) : (
    <a href="/faq">the contact details on our FAQ page</a>
  );

  return (
    <dialog
      ref={ref}
      className="privacy-dialog"
      aria-labelledby="privacy-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="privacy-dialog__head">
        <h2 className="privacy-dialog__title" id="privacy-dialog-title">
          Privacy
        </h2>
        <button type="button" className="privacy-dialog__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="privacy-dialog__body">
        <p className="privacy-dialog__updated">Last updated: December 2026</p>
        <p>
          This website is run by Makiling Botanic Gardens (MBG), University of the Philippines Los
          Baños, Los Baños, Laguna. For anything about your personal data, write to {contact}.
        </p>
        <h3>What we collect, and why</h3>
        <p>
          Only if you choose Accept, Google Analytics records the pages you visit and how you
          arrived, what you do on the site (such as opening a plant or clicking Book Now), your
          device, browser, screen size and language, and your approximate location (city and
          country). Google uses your IP address for that location and then discards it. We use
          this to improve the site, not to identify you, and not for advertising. Google may process
          the data outside the Philippines; see the{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google Privacy Policy
          </a>
          .
        </p>
        <h3>Cookies</h3>
        <ul className="privacy-dialog__cookies">
          <li>
            <code>mbg_consent</code> (this website, browser storage): remembers your choice; no
            personal data; 12 months.
          </li>
          <li>
            <code>_ga</code>, <code>_ga_&lt;ID&gt;</code> (Google Analytics, only after Accept):
            tell visitors and visits apart; 2 years.
          </li>
        </ul>
        <h3>Your choice and your rights</h3>
        <p>
          Nothing from Google loads until you choose Accept. To change your mind later, use Cookie
          settings at the bottom left of any page; if you withdraw, we delete the Google Analytics
          cookies and reload the page. Google Analytics keeps the data for 14 months. Under the Data
          Privacy Act of 2012 (Republic Act No. 10173) you have the right to be informed, to object,
          to access, correct, erase or block your data, to data portability, to claim damages, and
          to complain to the National Privacy Commission (
          <a href="https://privacy.gov.ph" target="_blank" rel="noreferrer">
            privacy.gov.ph
          </a>
          ). For any request, write to {contact}. If we add another tool, the banner asks you again.
        </p>
      </div>
    </dialog>
  );
}
```

### B.4 `app/ConsentBanner.jsx` and `app/SiteAnalytics.jsx` (T1)

`app/ConsentBanner.jsx`: delete `:1` (`import Link …`) and the blank line after it; props `:5` →
`({ ref, current, onAccept, onDecline, onPrivacy })`; `:17-19` →

```jsx
          <button type="button" className="consent-banner__link" onClick={onPrivacy}>
            Privacy
          </button>
```

`app/SiteAnalytics.jsx`:
- add `import PrivacyDialog from "./PrivacyDialog";` after `import ConsentBanner from "./ConsentBanner";`;
  in the `../lib/consent` import list insert `openConsentSettings,` after `applyConsentDefaults,`.
- `:16` → `export default function SiteAnalytics({ gaId = null, contactEmail = null }) {`
- after `const [reopened, setReopened] = useState(false);` add
  `  const [privacyOpen, setPrivacyOpen] = useState(false);`
- after `:33` (`const showBanner = …`) add

```jsx
  // After a choice, a small fixed pill reopens the banner (master plan D18).
  const showPill = enabled && !showBanner && (choice === "accepted" || choice === "declined");
```

- `onDecline={decline}` (`:79`) → `onDecline={decline}` plus a new line `          onPrivacy={() => setPrivacyOpen(true)}`.
- after the `{showBanner ? (…) : null}` block (before `{choice === "accepted" ? <GoogleAnalytics …`) add

```jsx
      {showPill ? (
        <button type="button" className="cookie-settings" onClick={openConsentSettings}>
          Cookie settings
        </button>
      ) : null}
      <PrivacyDialog
        open={privacyOpen}
        contactEmail={contactEmail}
        onClose={() => setPrivacyOpen(false)}
      />
```

**Only if P6 fails (AD9):** add this effect after the banner-height effect (the one ending
`}, [showBanner, reopened]);`):

```jsx
  useEffect(() => {
    document.documentElement.classList.toggle("has-cookie-settings", showPill);
    return () => document.documentElement.classList.remove("has-cookie-settings");
  }, [showPill]);
```

`app/SiteFooter.jsx:51-57` →

```jsx
              <p className="footer__copy">© 2026 MBG Botanic Gardens. All rights reserved.</p>
```

### B.5 CSS (T1)

Delete `app/globals.css:1003-1018` (the `/* " · Privacy" …` comment, the three `.footer__privacy`
rules and the blank line after them). Delete `app/pages.css` from `:2941` (the blank line before
`/* --- Privacy page …`) to the end, so the file ends with the `.admin-picker__meta` rule's `}` and a
newline. Append to the end of `app/globals.css`:

```css

/* Privacy dialog and Cookie settings pill (docs/analytics/A2-events.md; master plan D17, D18:
   no Figma frame, so the consent banner's surface, type and focus rings). */
button.consent-banner__link {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}

.privacy-dialog {
  width: min(560px, calc(100vw - 32px));
  max-height: min(80vh, 720px);
  padding: 0;
  border: 1px solid rgba(233, 233, 145, 0.35);
  border-radius: var(--radius-card);
  background: rgba(32, 46, 19, 0.98);
  color: var(--paper);
  font-size: 14px;
  line-height: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}

.privacy-dialog[open] {
  display: flex;
  flex-direction: column;
}

.privacy-dialog::backdrop {
  background: rgba(0, 0, 0, 0.55);
}

.privacy-dialog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 12px;
}

.privacy-dialog__title {
  margin: 0;
  color: var(--cream);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.2;
}

.privacy-dialog__close {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(233, 233, 145, 0.35);
  border-radius: 5px;
  background: none;
  color: var(--paper);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.privacy-dialog__close:hover,
.privacy-dialog__close:focus-visible {
  border-color: var(--cream);
  color: var(--white);
}

.privacy-dialog__body {
  overflow-y: auto;
  padding: 0 24px 24px;
}

.privacy-dialog__body p {
  margin: 0 0 12px;
}

.privacy-dialog__body p:last-child {
  margin-bottom: 0;
}

.privacy-dialog__body h3 {
  margin: 16px 0 6px;
  color: var(--cream);
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.privacy-dialog__updated {
  color: var(--sage);
  font-size: 12px;
}

.privacy-dialog__cookies {
  margin: 0;
  padding-left: 18px;
}

.privacy-dialog__cookies li + li {
  margin-top: 4px;
}

.privacy-dialog a {
  color: var(--cream);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.privacy-dialog a:hover {
  color: var(--white);
}

.privacy-dialog a:focus-visible,
.privacy-dialog__close:focus-visible,
.cookie-settings:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}

.cookie-settings {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 80; /* below the consent banner (90) and the plant pop-up (100) */
  padding: 8px 14px;
  border: 1px solid rgba(233, 233, 145, 0.45);
  border-radius: 999px;
  background: rgba(32, 46, 19, 0.92);
  color: var(--paper);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
  cursor: pointer;
}

.cookie-settings:hover,
.cookie-settings:focus-visible {
  border-color: var(--cream);
  color: var(--white);
}

/* Only if privacy.mjs P6 found a control under the pill (A2 AD9):
html.has-cookie-settings body {
  padding-bottom: 64px;
}
*/
```

(When AD9 applies, remove the comment markers around the last rule and its first line.)

### B.6 `lib/analytics.js` (new, T2)

```js
// GA4 events (docs/analytics/A2-events.md; master plan *Events*). Browser only: client
// components call track(); it never throws and does nothing without consent (A2 AD1).
import { gtag } from "./consent";

const MAX_VALUE = 100; // GA4 parameter value limit
const WAIT_MS = 200;
const WAIT_TRIES = 25; // up to 5 s for <GoogleAnalytics> to define window.gtag

let pending = [];
let timer = 0;

function clean(params) {
  const out = {};
  for (const [key, value] of Object.entries(params || {})) {
    if (value === null || value === undefined || value === "") continue;
    out[key] = typeof value === "string" ? value.trim().slice(0, MAX_VALUE) : value;
  }
  return out;
}

// window.gtag comes from <GoogleAnalytics>'s init script, which runs gtag('config') first,
// so an event sent after it has a destination.
function flush(triesLeft) {
  timer = 0;
  if (typeof window.gtag === "function") {
    const events = pending;
    pending = [];
    for (const [name, params] of events) gtag("event", name, params);
    return;
  }
  if (triesLeft <= 0) {
    pending = [];
    return;
  }
  timer = setTimeout(() => flush(triesLeft - 1), WAIT_MS);
}

export function track(name, params) {
  try {
    if (typeof window === "undefined" || !window.__mbgConsentDefaults) return;
    pending.push([name, clean(params)]);
    if (!timer) flush(WAIT_TRIES);
  } catch {
    // Analytics never breaks the page.
  }
}

// contact_click method for a link's href, or null (A2 AD7).
export function contactMethod(href) {
  const value = String(href || "");
  if (/^tel:/i.test(value)) return "phone";
  if (/^mailto:/i.test(value)) return "email";
  if (/^https?:\/\/([a-z0-9-]+\.)*(facebook\.com|m\.me|messenger\.com)(\/|$)/i.test(value)) {
    return "facebook";
  }
  return null;
}
```

### B.7 Site-wide events (T2)

**`app/SiteAnalytics.jsx`:** add `import { contactMethod, track } from "../lib/analytics";` after
the `../lib/consent` import; after the mount effect (the one ending `}, [enabled]);`) add

```jsx
  // contact_click for the footer and the /faq contact card, without touching their markup (D19).
  useEffect(() => {
    if (!enabled) return undefined;
    const onClick = (event) => {
      const link = event.target.closest?.(".footer a[href], .faq-contact a[href]");
      const method = link ? contactMethod(link.getAttribute("href")) : null;
      if (method) track("contact_click", { method });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);
```

**`app/SiteNav.jsx`:** add `import { track } from "../lib/analytics";` after the
`next/navigation` import; after `const close = () => setOpen(false);` add

```jsx
  const onBook = () => {
    track("book_now_click", { destination: bookingUrl ? "external" : "faq" });
    close();
  };
```

and change `onClick={close}` on the two `nav__cta` elements (`:65`, `:70`) to `onClick={onBook}`
(the brand and nav links keep `close`).

**`app/FaqAccordion.jsx`:** add `import { track } from "../lib/analytics";` after the `react`
import; `:23` →

```jsx
              onClick={() => {
                if (!isOpen) track("faq_open", { question: item.q });
                setOpen(isOpen ? -1 : index);
              }}
```

**`app/map/GardenMap.jsx`:** add `import { track } from "../../lib/analytics";` after
`import PlaceCard from "./PlaceCard";`; `:65` `else setMode("poster");` →

```jsx
    else {
      setMode("poster");
      track("map_3d_unavailable", { reason: "no_webgl2" });
    }
```

in `onError` (`:216-219`) add `    track("map_3d_unavailable", { reason: "scene_error" });` after
`setMode("poster");`; in the marker `onClick` after `onMarkerSelect(place.id);` (`:356`) add

```jsx
                    track("map_place_select", { place_number: place.number, place_name: place.title });
```

### B.8 Plant, model and species events (T3)

**`app/map/MapExplorer.jsx`:** add `import { track } from "../../lib/analytics";` after
`import PlantPreview from "./PlantPreview";`; after `:78` (`const openPlantData = …`) add

```jsx
  // plant_view whenever the pop-up shows a plant: open and Previous/Next (A2 AD2).
  useEffect(() => {
    if (!openPlantData) return;
    track("plant_view", {
      plant_id: String(openPlantData.id),
      plant_name: openPlantData.name,
      source: "map",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPlantData?.id]);
```

**`app/species/SpeciesBrowser.jsx`:** add `import { track } from "../../lib/analytics";` after
`import SpeciesCard from "./SpeciesCard";`.
- After `:104` (`const trimmed = query.trim();`) add

```jsx
  // search: 1 s after typing stops, never empty, not the term sent last (A2 AD5).
  const lastSearch = useRef("");
  useEffect(() => {
    if (!trimmed || trimmed === lastSearch.current) return undefined;
    const timer = setTimeout(() => {
      lastSearch.current = trimmed;
      track("search", { search_term: trimmed });
    }, 1000);
    return () => clearTimeout(timer);
  }, [trimmed]);
```

- `selectArea` (`:130-133`) →

```jsx
  function selectArea(key) {
    setAreaKey(key);
    writeParam("area", key === "all" ? null : key);
    const label =
      key === "all"
        ? "All"
        : key === "3d"
          ? "3D plant models"
          : areas.find((area) => String(area.id) === key)?.title || key;
    track("species_filter", { area: label });
  }
```

- after `:143` (`const openPlantData = …`) add the `MapExplorer` effect with `source: "species"`
  (and the comment "open, Previous/Next and the ?plant= deep link (A2 AD2)").
- `:225` →

```jsx
              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  track("species_sort", { sort: event.target.value });
                }}
              >
```

**`app/ModelViewer.jsx`:** add `import { track } from "../lib/analytics";` after the `OrbitControls`
import; `:175` → `export default function ModelViewer({ model, hotspots = [], hint = true, plantId = null, surface = null }) {`;
after the reset effect (`:184-187`) add

```jsx
  // model_view once per loaded model (A2 AD3); surface tells the map preview from the pop-up.
  useEffect(() => {
    if (ready) track("model_view", { plant_id: plantId, surface });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
```

and in the `ModelErrorBoundary` `onError` (`:203-206`) add
`              track("model_error", { plant_id: plantId, surface });` after `setReady(false);`.

**`app/map/PlantPreview.jsx:67`:** add `plantId={String(plant.id)} surface="map_preview"` to the
`<ModelViewer …>` props. **`app/species/PlantDetails.jsx:171`:** add
`plantId={String(plant.id)} surface="plant_popup"`.

## Appendix C — `privacy.mjs` (spec, T1)

Main session writes `node_modules/.cache/a1/privacy.mjs`, reusing `consent.mjs`'s helpers (launch,
`open`, `wait`, `go`, `report`, recorder, `signIn` not needed). Run `a1.sh run privacy.mjs <mode>
[args]`; prints `PASS`/`FAIL`/`INFO <row> <what>`, a summary, exit 1 on `FAIL`. **Choose** = set
`localStorage.mbg_consent` = `{v:1, choice:<c>, at:<now ISO>}` with `addInitScript` before loading.
Each row uses a new context at 1440×900 unless stated.

Mode `on` (ID `G-TEST12345`):

| Row | Steps | Expect |
|---|---|---|
| P1 | `fetch(base + "/privacy", { redirect: "manual" })` | status 308, `location` `/` |
| P2 | `/`: click `.consent-banner button.consent-banner__link` | `dialog.privacy-dialog` has `open`; `h2` = `Privacy`; a link `mailto:mcme.uplb@up.edu.ph`; links to `https://policies.google.com/privacy` and `https://privacy.gov.ph`; zero tracking requests |
| P3 | Same page: press Escape | dialog not `open`; `document.activeElement` is the banner's Privacy button; banner still visible; zero tracking requests |
| P4 | Choose declined; `/` | no banner; `.cookie-settings` visible, text `Cookie settings`, its box ≤ 200×40 and its left and bottom gaps 16px (±1); click it → banner visible, contains `You chose Decline.` |
| P5 | `/`: click Accept; wait for a `_ga` cookie (10 s; none → set `_ga`=`GA1.1.1.1` and `_ga_TEST12345`=`GS1.1.1` and print `INFO gtag set no cookie`); click `.cookie-settings`; click Decline; `waitForEvent("load")`; wait 3 s | before the reload the banner showed `You chose Accept.`; after it: no cookie matches `/^_ga/`, `mbg_consent.choice` = `declined`, zero tracking requests, `.cookie-settings` visible |
| P6 | Choose declined. For `/`, `/about`, `/map`, `/species`, `/faq` at 1440×900 and 390×844: scroll to the end (`behavior: "instant"`), wait 500 ms; list every visible `a, button, input, select, [tabindex]` other than `.cookie-settings` whose rect intersects the pill's rect | none → `PASS` per page and width; else `FAIL` listing each element's tag, text (30 chars) and rect |

Mode `off` (ID blank): **P7** `/` and `/faq`: no `.consent-banner`, no `.cookie-settings`, no
`dialog.privacy-dialog` element; zero tracking requests; P1 again (`PASS` when 308).

Mode `shots <dir> <task>`: viewport shots: `<task>-dialog-1440.png` and `-dialog-390.png` (fresh
context, `/`, dialog open via the banner); `<task>-pill-home-1440.png`, `-pill-home-390.png` (`/`,
declined, scrolled to the end); `<task>-pill-map-1440.png`, `-pill-map-390.png` (`/map`, declined,
`.explore-zoom` scrolled to the viewport centre).

## Appendix D — `requests.mjs`, `consent.mjs` and `events.mjs`

### D.1 Edits to A1's scripts (T1)

- `requests.mjs`: the route list → `["/", "/about", "/map", "/species", "/faq"]`.
- `consent.mjs`: `PAGES` (`:12`) → the same five routes; in C2b, the expectation "link `Privacy` →
  `/privacy`" → "a `button.consent-banner__link` with text `Privacy`" (rename its `linkHref` check
  accordingly); delete the C7a–C7b block in mode `on` (from the comment `// C7a–C7b (T4)`) and, in
  mode `off`, the `/privacy` part of C7c (keep the footer-height part: print `C7c footer /: <px>`,
  `PASS` when it equals the argument). Delete every `"/privacy not built yet"` branch. Withdrawal is
  checked by `privacy.mjs` P5 now.

### D.2 `events.mjs` (spec; T2 writes E0–E5, T3 adds E6–E11)

Main session writes `node_modules/.cache/a1/events.mjs`, reusing `consent.mjs`'s helpers. Run
`a1.sh run events.mjs <on|booking|off>`; prints `PASS`/`FAIL`/`INFO <row> <what>`, a summary, exit 1
on `FAIL`. **Choose** = set `localStorage.mbg_consent` = `{v:1, choice:<c>, at:<now ISO>}` with
`addInitScript` before loading. Each row: new context 1440×900, Choose accepted unless stated, the
request recorder on. Route `https://example.com/**`,
`**facebook.com/**` and `https://www.google.com/**` to `abort` (new tabs). Install with
`addInitScript` a bubble-phase `window` click listener that calls `preventDefault()` for links whose
href starts with `mailto:`, `tel:` or is cross-origin (nothing navigates away; our capture-phase
listener runs first). **Events** = `page.evaluate(() => (window.dataLayer || []).filter((e) => e[0] === "event").map((e) => [e[1], e[2]]))`
(entries are `arguments` objects). **Settle** = wait 1.5 s after the action. **Watched names** = the
row's expected event names plus any it names under "no". Each row prints `PASS` when the new events
since the row started, filtered to the watched names, equal the expected list exactly (order,
params, count), else `FAIL` with what came. Params compare exactly; `plant_id` and `place_name`
values are read from the page: on `/species` `plant_id` = the card's `data-plant-id`; on `/map`
(no id in the DOM) `plant_id` must be a non-empty string, equal between E6a's first event and E7a,
and `plant_name` = `.explore-preview__name` (E6a's first event) or `#plant-modal-title` after Next
(its second); `place_name` = the marker's `aria-label` after `"<n>. "`. **Collect** (end of each row): wait up to 10 s for a request to `/g/collect`
whose URL or post body contains `en=<event name>` for each expected event → `PASS`, else `INFO not
delivered within 10 s` (never `FAIL`; A3 check 10 confirms delivery).

Mode `on`:

| Row | Steps | Expected events |
|---|---|---|
| E0a | **No choice** (fresh storage): `/`, click Book Now; `/faq`, click the second question; footer email link | none; `window.dataLayer` undefined; zero tracking requests |
| E0b | Choose **declined**; the same actions | none; zero tracking requests |
| E1a | `/`: click `.nav__cta` (`booking_url` blank) | `book_now_click {destination: "faq"}` |
| E2a | `/`: in `.footer`, click the `tel:`, the Facebook and the `mailto:` links, then an Explore link (`/about`, wait for load) | `contact_click {method: "phone"}`, `{method: "facebook"}`, `{method: "email"}`, nothing for Explore |
| E2b | `/faq`: in `.faq-contact`, click the Facebook link, the `mailto:` link and the holiday poster | `contact_click` `facebook`, `email`; nothing for the poster |
| E3 | `/faq` (question 1 starts open): click question 2 (opens it, closes 1); click question 2 again (closes it); click question 1 (opens it) | `faq_open {question: <text of q2>}`, then `faq_open {question: <text of q1>}` (2 events) |
| E4 | `/map`: wait for `.explore-stage[data-scene]` ≠ `loading` (20 s); hover marker 2 with the mouse (no event); click marker 1; focus marker 2 and press Enter | `map_place_select {place_number: 1, place_name: <title>}`, then `{place_number: 2, …}` (2 events) |
| E5a | `addInitScript`: `HTMLCanvasElement.prototype.getContext` returns `null` for `"webgl2"`; `/map` | `map_3d_unavailable {reason: "no_webgl2"}` once |
| E5b | Route `**/models/map/garden.glb` → 404; `/map`; wait 10 s | `map_3d_unavailable {reason: "scene_error"}` once; if the browser has no WebGL 2 (`no_webgl2` came instead) → `INFO` |
| E6a (T3) | `/map`: wait for the preview; click `.explore-preview__btn`; in the pop-up click Next (second `.plant-modal__steps .plant-modal__btn`) | `plant_view {plant_id, plant_name, source: "map"}` for the preview plant, then for the next plant (2 events) |
| E6b (T3) | `/species`: click the first `.species-card__open` | `plant_view {plant_id: <its data-plant-id>, plant_name, source: "species"}` |
| E6c (T3) | Open `/species?plant=<that id>` directly | exactly one `plant_view` with that id; in `dataLayer` its index is higher than the first `config` entry's |
| E7a (T3) | `/map`: wait up to 20 s | `model_view {plant_id: <preview plant>, surface: "map_preview"}` once |
| E7b (T3) | `/species?area=3d`: open the first card (the pop-up opens on the 3D tab for a plant with a model, `PlantDetails.jsx:50-51`); wait up to 20 s | one `model_view {plant_id, surface: "plant_popup"}` |
| E8 (T3) | Route every `**/*.glb` except `garden.glb` → 404; `/species?area=3d`; open the first card; wait 10 s | `model_error {plant_id, surface: "plant_popup"}` once; no `model_view` |
| E9 (T3) | `/species`: type `fern` (`delay: 100`); settle; type nothing for 2 s; clear the box (2 s); type `jade` then ` vine` within 500 ms; settle; type a 120-character string of `a` after clearing; settle | `search {search_term: "fern"}`, `{search_term: "jade vine"}`, `{search_term: <100 × "a">}` (3 events) |
| E10 (T3) | `/species`: click the area entry `3D Plant Models`, then the first area under the divider, then `All` | `species_filter {area: "3D plant models"}`, `{area: <that area's title>}`, `{area: "All"}` |
| E11 (T3) | `/species`: select `name-desc` | `species_sort {sort: "name-desc"}` |

Mode `booking` (main has set `booking_url`): **E1b** `/`: `.nav__cta` has `target="_blank"`; click
it → `book_now_click {destination: "external"}`.

Mode `off` (ID blank): **E0c** the E0a actions → no events, `window.dataLayer` undefined, zero
tracking requests.

## Appendix E — pixel diff (D19)

### E.1 `pixshots.mjs <dir>` (spec, T2)

Fresh context per shot, no stored consent (the ID is blank during shots, so no banner). For `/`,
`/map`, `/species`, `/faq` at 1440×900 and 390×844: on `/map` first install the `addInitScript` of
E5a (WebGL 2 off: the poster is deterministic); `goto` with `waitUntil: "load"`; scroll to the end
in steps of one viewport height with `behavior: "instant"` and 300 ms waits (lazy images), back to
the top, wait 1 s; full-page screenshot `<dir>/<name>-<width>.png` (`home`, `map`, `species`, `faq`).
Print each file and its size. Create `<dir>` if missing.

### E.2 Running it

`a1.sh ids -` before the *before* shots and keep it blank until the *after* shots are taken (T2
step 6 sets it back). `magick compare -metric AE` prints the number of differing pixels.

### E.3 Judging

`AE 0` everywhere → no markup change. A non-zero page: take the *after* shot of that page a second
time and compare after vs after; if that is also non-zero on the same page, the difference is shot
noise (vault trap: sub-visible JPEG decode in a card photo) and the row reads `noise (after vs after
AE <n>)`. Otherwise it is a real change: find and fix it, then repeat the *after* shots.

## Appendix F — Old | New | Figma config (T1)

`docs/evidence/a2/t1/t1-figma.json` (format: A1 Appendix G):

```json
{
  "task": "t1",
  "title": "Footer back to the design (A2 D18)",
  "oldRef": "a05189b",
  "newRef": "<T1 code commit>",
  "pages": [
    {
      "name": "home",
      "old": "/",
      "new": "/",
      "label": "/ (Landing)",
      "figma": "../../a1/t3/figma-src/a1-figma-home.jpg",
      "figmaNode": "Landing Page 550:770",
      "regions": [
        {
          "title": "© line",
          "old": { "sel": ".footer__copy" },
          "new": { "sel": ".footer__copy" },
          "figma": { "rect": [104, 5418, 352, 26] },
          "oldText": "© line + ' · Privacy' (A1 D11).",
          "newText": "© line only, as the design (A2 D18).",
          "figmaText": "© text 662:6314 only."
        }
      ]
    }
  ]
}
```
