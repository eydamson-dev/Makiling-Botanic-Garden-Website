# A1 — Foundation & consent (detailed plan)

Status: **approved by the owner (2026-12-07)**; draft [PR #34](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/34); T1 not started.

## Header

- **Delivers** (master plan `docs/ANALYTICS_PLAN.md`, scope S1, S2, S4):
  1. **Settings (S1):** `ga_measurement_id` and `hotjar_site_id` in Admin → Settings, validated
     on save and again before rendering, with set-up and hand-over instructions on the page.
  2. **Loader and consent (S2):** `@next/third-parties` `<GoogleAnalytics>` plus Hotjar's loader
     through `next/script`, mounted by `<SiteAnalytics>` on the six public pages only. A cookie
     banner asks first; nothing from Google or Hotjar loads before **Accept**, after **Decline**,
     or on `/admin`.
  3. **`/privacy` (S4):** the privacy notice with a **Cookie settings** button, and one **Privacy**
     link in the footer.
- **Dependencies:** the master plan (merged on `main` as `7f3ccb3`, PR #33) and the parent branch
  `feat/analytics` (`c3ec348`). There is no earlier milestone.
- **Branch:** `feat/analytics-a1`, cut from `origin/feat/analytics` at **`c3ec348`**.
  **PR target:** `feat/analytics` (squash-merged), never `main`.
- **Base commit for every `file:line`:** `c3ec348`. Grunt and the planning session checked every
  path and line on 2026-12-07.
- **Read first (build sessions):** `AGENTS.md`; the vault project note's Traps and Handoff; from
  this file *How to follow this plan*, *Quick reference* and *Progress*; then **only your task's
  Read: line**. Never read this whole file.

## How to follow this plan (build session rules)

1. **One session per task, in order, T1 → T5.** Open a new session per task on the model its
   *Progress* row gives, and paste that row's start prompt. Pick the model when the session opens
   and keep it. A task ends when every **Done when** box is ticked and its row reads `[x]`; then
   the session stops.
2. **Code in the appendices is verbatim.** Type it exactly. Where a step gives a spec instead
   (test scripts), every name, value and string in it is binding. **If a case is not covered,
   stop and ask the owner; do not invent behaviour.**
3. **Copy is exact**, including the admin instructions and the privacy notice.
4. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) runs batches of mechanical steps:
   greps, `a1.sh serve/stop/requests/admin/run`, `mkdir`, `magick`/`identify`, read-only
   `git status`/`git log`, and writing the verbatim helper files. A single quick command runs
   inline in the main session. **Main only:** git state changes, `gh`, Docker (`a1.sh db-up`,
   `ids`, `db-down`), `a1.sh compare` (git worktrees), the Figma MCP, writing code and spec-written
   scripts, judging screenshots. Start every grunt prompt with: *"A1 analytics build
   (docs/analytics/A1-foundation-consent.md). The app under test runs on 127.0.0.1:3001 and the
   test database `a1-pg` on 127.0.0.1:5433, on purpose; the main session started the database.
   Run only what this prompt says, one command at a time, from the repo root, and return every
   output in full and unedited (the 200-word report limit does not apply). Do not run git
   commands that change state."* Write every command in full in the prompt.
5. **Line numbers are hints; quoted text is the anchor.** Find the quoted code before each edit.
   If it is not there, stop and ask.
6. **Every test command goes through `node_modules/.cache/a1/a1.sh`** (Appendix C). It sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` itself; without it, `next build` reads
   `.env.local` (another database).
7. **Never** run `npm run dev`. Never use :3000 or Postgres :5432 (another project's). Never stop a
   server with `pkill -f` (vault trap); `a1.sh stop` kills only its own process group.
8. **Commits (main only):** Conventional Commits with the subjects given and **no
   `Co-Authored-By` or other AI attribution line** (owner preference, overrides tool defaults).
   Docs-only commits end with `[skip deploy]`. Run `git status --short` before each commit and
   stage files by name (never `git add -A`; `.claude/settings.json` is the owner's untracked
   file: leave it). Do not push before T5. T2–T4 make two commits each: the **code commit** (the
   task's **Commit:** subject, code only) and the **done commit**
   `docs(analytics): A1 T<k> done [skip deploy]` (the evidence folder plus this file, with the
   Progress row `[x]`, the code commit's short hash, a one-line Outcome, and the task's **Done
   when** boxes ticked). T1 makes only the done commit. T5 lists its own.
9. **Test script bugs.** `admin-flow.mjs` and `consent.mjs` are written from specs, so a `FAIL`
   can be a bug in the script. Fix the script, never the expectation, and note the fix in the
   Outcome.

## Quick reference

**Helper:** `bash node_modules/.cache/a1/a1.sh <command>` (Appendix C), from the repo root.

| Command | Who | What it does |
|---|---|---|
| `db-up` | **main** | Start `a1-pg` (127.0.0.1:5433) unless it is already running, migrate, seed (admin `admin@example.test` / `a1-test-pass`). Safe to re-run |
| `ids <ga\|-> <hotjar\|->` | **main** | Write both settings in `a1-pg` (`-` = blank) and print them. Test values: `G-TEST12345` `1234567` |
| `compare <old> <new> <dir> <task> <name>=<route> …` | **main** | `scripts/evidence/compare.sh` on :3011/:3012 (git worktrees). Put `FIGMA_CONFIG=<json>` in front for Old \| New \| Figma |
| `db-down` | **main** | Stop `a1-pg` (T5, last step) |
| `serve` | grunt | Build, start `next start` on 127.0.0.1:3001; ends `serving <hash> on http://127.0.0.1:3001` |
| `stop` | grunt | Stop the :3001 server `serve` started |
| `requests` | grunt | Each public page in a fresh browser: HTTP status, banner yes/no, tracking requests (Appendix D) |
| `admin <png> <path>` | grunt | Sign in as the test admin; 1440 full-page shot of `<path>` |
| `run <script.mjs> [args]` | grunt or main | `node node_modules/.cache/a1/<script.mjs> http://127.0.0.1:3001 [args]` |

**Stop and report to the owner** when: `serve` prints `STOP` or the build fails; a check prints
`FAIL` that is not a script bug (rule 9); `requests` shows a tracking request before Accept;
`git status --short` shows a file the task does not list.

## Progress

`[x]` done · `[ ]` not done. Each task runs in its own new session on the model below; grunt
(Haiku) takes the batched mechanical steps. Evidence: `docs/evidence/a1/t<k>/`, pre-A1 shots in
`docs/evidence/a1/baseline/`.

| Done | Task | Model (main session) | Code commit | Outcome |
|---|---|---|---|---|
| [ ] | T1 Test setup, baselines, Figma references | Sonnet 5.5 · medium | — (none) | |
| [ ] | T2 Settings: IDs, validation, admin instructions | Opus 5.5 · high | | |
| [ ] | T3 Loader, consent and banner | Opus 5.5 · high | | |
| [ ] | T4 `/privacy` and the footer link | Opus 5.5 · high | | |
| [ ] | T5 Audit, docs, evidence, PR | Sonnet 5.5 · high | | |

**Start prompts.** The next task is the first row that is not `[x]`.

**T1 — Sonnet 5.5, medium**
```text
Do A1 T1 from docs/analytics/A1-foundation-consent.md. Follow "How to follow this plan", read only T1's Read line, use grunt for the steps marked grunt, and stop after T1's done commit.
```
**T2 — Opus 5.5, high**
```text
Do A1 T2 from docs/analytics/A1-foundation-consent.md. Follow "How to follow this plan", read only T2's Read line, use grunt for the steps marked grunt, and stop after T2's done commit.
```
**T3 — Opus 5.5, high**
```text
Do A1 T3 from docs/analytics/A1-foundation-consent.md. Follow "How to follow this plan", read only T3's Read line, use grunt for the steps marked grunt, and stop after T3's done commit.
```
**T4 — Opus 5.5, high**
```text
Do A1 T4 from docs/analytics/A1-foundation-consent.md. Follow "How to follow this plan", read only T4's Read line, use grunt for the steps marked grunt, and stop after T4's done commit.
```
**T5 — Sonnet 5.5, high**
```text
Do A1 T5 from docs/analytics/A1-foundation-consent.md. Follow "How to follow this plan", read only T5's Read line, use grunt for the steps marked grunt, and stop when T5 says the PR is ready.
```

## Decisions

The master plan's D1–D15 apply unchanged unless a row below amends them.

**Asked on 2026-12-07 (owner answers):**

| # | Question | Owner's answer (2026-12-07) |
|---|---|---|
| Q1 | Where does the footer "Privacy" link go? (D11 says "under the © line"; Figma's brand block is already ≈14px taller than its 247px row, and the Landing footer is a fixed 480px box) | **On the © line**, after a middle dot. Amends D11 (AM.2) |
| Q2 | How do we get Hotjar's current install code (Hotjar's help site refuses scripts)? | "Check the vault's tools first." Obscura and headless Chromium hit Cloudflare. With the owner's permission, the session read help.hotjar.com through the owner's running Brave over CDP; uBlock Origin blocked `hotjar.com` until the owner turned it off. Result: AD4 |
| Q3 | Banner copy: add a line about Hotjar recordings? | **No: the D12 sentence only** (AM.7) |
| Q4 | Who does `/privacy` name as responsible? | **MBG (University of the Philippines Los Baños) and the contact email from Settings.** No DPO named; the owner confirms with MBG during the privacy review |

**Planning decisions (reasons given; the owner may overrule them in review):**

| # | Decision | Reason |
|---|---|---|
| AD1 | Footer: `© 2026 MBG Botanic Gardens. All rights reserved. · Privacy` (Q1). | No height change on any page; still the one deviation D11 accepts |
| AD2 | The banner names only the configured tools: "We use Google Analytics and Hotjar…", or just one of them when only one ID is set. | Copy stays true when MBG uses one tool |
| AD3 | `/privacy` links `contact_email` when it is an email address; otherwise it links "the contact details on our FAQ page" (`/faq`). | The value is admin-edited free text (R5 D8 uses the same rule) |
| AD4 | **Hotjar loader:** the classic snippet with `hjid:<Site ID>, hjsv:6`, loading `https://static.hotjar.com/c/hotjar-<id>.js?sv=6`, run by `next/script` `afterInteractive`. Source: Hotjar's open-source `hotjar-js` (`src/utils.ts`, read 2026-12-07). Hotjar's docs (read 2026-12-07) say the code is on *Sites → Install tracking code* and carries the site's `hjid`, but the snippet text exists only in the dashboard. **A3 check 10 compares it with the owner's dashboard code** (AM.5). | First-party shape without a new package; the remaining uncertainty is closed against the live dashboard |
| AD5 | Admin: the page and its nav item are renamed **"Settings"** (h1 and `AdminShell` label). The form keeps one Save button and gets a second section, "Analytics", under "Contact & hours". | The page now holds more than contact details |
| AD6 | `<SiteAnalytics>` goes **immediately before `<SiteNav>`** on each page, so the banner comes first in tab order. | D12 wants it keyboard reachable; it is the first thing a keyboard user meets |
| AD7 | Banner `z-index: 90`: above the nav (20) and the map (`.explore`, 1), below the plant pop-up (100). While it shows, `<html>` gets `has-consent-banner` and `body` a bottom padding equal to its height. | The fixed bar never hides content for good: every part of `/map` (zoom pill, legend, footer) can be scrolled above it (D12) |
| AD8 | Consent Mode defaults (D9) are pushed **before** the scripts mount: in the Accept handler, or in the mount effect before `setChoice("accepted")`. Never in an effect of the commit that mounts the scripts. | React runs child effects first, so `next/script` would run `gtag('config')` before a parent effect's `consent default`. gtag also accepts only `arguments` objects in `dataLayer`, hence the `gtag()` shim in `lib/consent.js` |
| AD9 | Tests use placeholder IDs `G-TEST12345` / `1234567`. Google requests go through (Google serves `gtag.js` for any ID: checked 2026-12-07, HTTP 200). Hotjar requests are recorded, then answered with a stub (`/* a1 stub */`) or aborted, so nothing reaches Hotjar. | Check 4 needs a real `page_view`; Hotjar would only error on a fake site |
| AD10 | Check 4's second page view (client navigation `/` → `/map`) comes from GA4 enhanced measurement's *browser history* setting, which a placeholder ID does not have. `consent.mjs` prints `PASS` if it arrives, else `INFO`; A3 check 10 confirms it on the real test property (AM.3). | A placeholder ID cannot prove a property setting |
| AD11 | Check 8 uses `g-abc1234` (saved as `G-ABC1234`) instead of `G-abc` (AM.4). | `G-ABC` has 3 characters after `G-` and fails D6's own `{4,15}` |
| AD12 | Test database `a1-pg` on 127.0.0.1:5433 and server on :3001 (the offsets R0–R5 used); compare servers :3011/:3012 (`compare.sh`). | :3000 and :5432 belong to the owner's other work |
| AD13 | `/privacy` has no Figma frame; it follows the theme (*Design source*). Plain-text `h1` in ITC Flora, not an exported curved title. | A curved title needs a Figma export that does not exist |
| AD14 | Withdrawing consent (D10) deletes every `_ga*`/`_hj*` cookie on the host and on each parent domain (with and without a leading dot), and removes local and session storage keys matching `/^_?hj/`. | Hotjar sets its cookies on the top-level domain and also uses `_hjUserAttributes`, `hjViewportId` and `hjActiveViewportIds` (Hotjar docs, 2026-12-07) |
| AD15 | T3's evidence is the three-panel image for all five Figma pages, each with one boxed region (the banner, which has no Figma frame: D12). | `AGENTS.md` → *Git workflow*: every page with a Figma design that a task changes |
| AD16 | The admin instructions leave out GA4 *key events*. | The events arrive in A2; marking them is part of A3's hand-over |

## Scope and exclusions

**In:** S1, S2, S4 as above; verification checks 1–4 and 6–8; the footer audit and the D11
deviation. **Out:** events and `lib/analytics.js` (A2); LCP check 9, the live check 10, `AGENTS.md`,
`README.md` and `docs/HANDOFF.md` updates, the hand-over note (A3); a CSP (the site has none); a
GA4 internal-traffic filter (optional later, master plan *Risks*).

## Design source

| Part | Figma | Rule |
|---|---|---|
| Footer (`app/SiteFooter.jsx`) | New Footer `662:6401`; © text `662:6314` (Inter 14/20, `#C9CDB5`) | Only change: " · Privacy" on the © line (AD1). The link uses the footer's link colours (`--sand`, hover `--paper`, focus ring `--cream`) |
| Consent banner | **none** (D12) | Fixed bottom bar: surface `rgba(32,46,19,.97)` (the nav's `--green-deep` tone), `--paper` text, Inter 14/20, nav shadow mirrored upward; both buttons are copies of `.nav__cta` (white, 5px radius, 14/700, pink hover); `--cream` link and focus rings; `.shell` padding; layout breaks at 760 (Appendix B.6) |
| `/privacy` | **none** | The `/faq` skeleton: `ForestBackdrop shade={0.69} src="/images/forest-full.webp"` without `height` (vault trap: long pages), `--green-deep` page fill, header padding 112/48 like `.faq-head`, ITC Flora title in `--cream`, lede = `.faq-lede` values, one dark card (radius `--radius-card`), Inter body; the Cookie settings button is `.btn.btn--paper` (Appendix B.7) |
| Admin settings | none (admin is out of the Figma audit) | Existing `admin-*` classes; one new `.admin-help` block |

**Intended deviations** (recorded in `docs/REDESIGN_PLAN.md` → *Accepted deviations* in T5):
A1-1 the footer's " · Privacy" (D11, AD1); A1-2 the consent banner has no frame (D12);
A1-3 `/privacy` has no frame (AD13).

## Routes and redirects

| Path | Old path | Status | Access |
|---|---|---|---|
| `/privacy` (new, `force-dynamic`) | — | 200 | public |
| `/admin/settings` (changed: Analytics section; title "Settings") | — | 200 | admin only (`proxy.js:25` matcher + `requireUser()`) |

No redirects change.

## Data, migrations and seed

| Change | Where | Production effect |
|---|---|---|
| New `site_settings` keys `ga_measurement_id`, `hotjar_site_id` (default `""`) | `DEFAULT_SETTINGS` (`db/content-defaults.mjs:2239`) | `scripts/seed.mjs:36-41` inserts missing keys on container start (`on conflict do nothing`), so they appear blank and tracking stays off. **No migration** |

## New dependencies and assets

- **npm:** `@next/third-parties` `^16.5.0` (latest on 2026-12-07; peers `next ^16`, `react ^19`;
  brings `third-party-capital` 1.0.20). Approved by the owner in D1 (2026-12-07).
- **Assets:** none shipped. Figma JPEGs for evidence only (T1).
- **Services:** the owner's test GA4 property and Hotjar site (S0) are **not** needed in A1; A3
  uses them.

## Files

| File | Task | Change |
|---|---|---|
| `db/content-defaults.mjs` | T2 | two keys |
| `lib/content.js` | T2 | patterns, `normalizeGaId`, `getAnalyticsConfig` |
| `app/admin/actions.js` | T2 | validation |
| `app/admin/SettingsForm.jsx` | T2 | rewritten (Appendix B.3) |
| `app/admin/settings/page.jsx`, `app/admin/AdminShell.jsx` | T2 | "Settings" |
| `app/pages.css` | T2, T4 | `.admin-help` (T2); privacy page block (T4) |
| `package.json`, `package-lock.json` | T3 | `@next/third-parties` |
| `lib/consent.js` (new) | T3 | Appendix B.4 |
| `app/ConsentBanner.jsx` (new), `app/SiteAnalytics.jsx` (new) | T3 | Appendix B.5 |
| `app/globals.css` | T3, T4 | banner block (T3); `.footer__privacy` (T4) |
| `app/page.jsx`, `app/about/page.jsx`, `app/map/page.jsx`, `app/species/page.jsx`, `app/faq/page.jsx` | T3 | mount `<SiteAnalytics>` |
| `app/privacy/page.jsx` (new), `app/privacy/CookieSettingsButton.jsx` (new) | T4 | Appendix B.8 |
| `app/SiteFooter.jsx` | T4 | © line link |
| `docs/ANALYTICS_PLAN.md`, `docs/REDESIGN_PLAN.md`, this file | T5 | docs |

## Facts the edits rely on (at `c3ec348`)

- `lib/content.js:4` `const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS);`. `getSiteSettings()`
  (`:21-34`) returns defaults merged with the rows; `updateSettings()` (`:40-49`) skips keys not
  in `SETTING_KEYS`, so a new key **must** be in `DEFAULT_SETTINGS`.
- `db/content-defaults.mjs:2247` `  booking_url: "",` is the last key, `:2248` `};`.
- `app/admin/actions.js:11-18` imports `SETTING_KEYS, updateSettings, …` from
  `"../../lib/content"`; `saveSettingsAction` `:74-98` trims every key (`:79-83`, 300-char limit),
  then the `booking_url` check `:85-88`, then `if (Object.keys(errors).length > 0)` `:90`.
- `app/admin/SettingsForm.jsx` (56 lines): one `FIELDS` list, `useActionState(saveSettingsAction, {})`,
  `<SaveToast state={state} />`, inline `.field__error`. React 19 resets the form after an
  action, so a failed save shows the stored values again (as for `booking_url` today).
- `app/admin/settings/page.jsx:14` `<h1 className="admin-title">Contact &amp; hours</h1>`;
  `app/admin/AdminShell.jsx:8` `{ key: "settings", label: "Contact & hours", href: "/admin/settings" },`.
- Admin CSS in `app/pages.css`: `.admin-subtitle` `:2056`, `.admin-panel` `:2356`, `.admin-hint`
  `:2364`, `.admin-subtitle--spaced` `:2585-2587`; the file ends at `:2905`.
- Public pages, the `getSiteSettings` import and the `<SiteNav` line:
  `app/page.jsx` `:6` / `:43`; `app/about/page.jsx` `:6` / `:106`; `app/map/page.jsx` `:6` / `:24`;
  `app/species/page.jsx` `:6` / `:26`; `app/faq/page.jsx` `:5`
  (`import { getFaqs, getSiteSettings } from "../../lib/content";`) / `:57`. All five already
  `await getSiteSettings()` into `settings`, and all are `force-dynamic`.
- `app/layout.jsx:30-36` wraps `/admin/*` too, so nothing is added there (D7).
- `app/SiteFooter.jsx:2` imports `Link`; `:51-53` the `<p className="footer__copy">` © line.
- `app/globals.css`: `.shell` `:81-86`; `.nav` `z-index: 20` `:264-271`; `.nav__cta` `:327-345`;
  `.footer__copy` `:996-1001`; `.landing .footer` (fixed 480 box) `:885-896`; `.explore`
  `z-index: 1` `:1117-1119` (contains the map's 1001 hover card); `.explore-zoom` `:1233`;
  `.explore-legend` `:1487`; file ends `:2082`. `app/pages.css:536-538` plant pop-up backdrop
  `z-index: 100`; `:2147-2150` admin toasts.
- `@next/third-parties` 16.5.0 `GoogleAnalytics` (package source read 2026-12-07) renders
  `<Script id="_next-ga-init">` with `gtag('js'…); gtag('config', '${gaId}')`, gaId **inlined
  unescaped**, and `<Script id="_next-ga" src="https://www.googletagmanager.com/gtag/js?id=${gaId}">`.
  `next/script` runs an `id` only once per page load, so remounts on client navigation do not
  re-run it.
- `scripts/evidence/compare.sh` needs `DATABASE_URL`, serves :3011/:3012 and takes
  `FIGMA_CONFIG`. In `figma-compare.mjs` a region's `old` and `figma` boxes are optional (`:98`).
- No CSP: `next.config.mjs` `headers()` (`:53`) sets only cache headers.

**Outside facts (read 2026-12-07):** GA4 (support.google.com 9304153, 12270356, 7667196, 9445345,
9216061, 11397207, 16871531; consent guide on developers.google.com): the menu paths in Appendix
A.1; `_ga` and `_ga_<container-id>` last 2 years; GA4 does not log or store IP addresses (it uses
them for coarse location and discards them). Hotjar (help.hotjar.com 36819972345105,
36819973371409, 36819991007505, 36819989669905, 36819965075473, 36820018911505):
`_hjSessionUser_{site_id}` 365 days, `_hjSession_{site_id}` 30 minutes, extended while active;
recordings and heatmaps are deleted at most 365 days after capture; *Verify installation* is on
the Sites page; `hj('event', name)`; Hotjar may reuse data to improve its services.

## Test environment (set up once, in T1)

`a1-pg` (Postgres 17, `--rm`) on 127.0.0.1:5433 with the normal seed and the admin
`admin@example.test` / `a1-test-pass`. Test IDs: **`G-TEST12345`** and **`1234567`**. From T1
on, both IDs are set (`ids G-TEST12345 1234567`) unless a step says otherwise. If the container
was lost, `db-up`, then `ids G-TEST12345 1234567`. Before T2 the code ignores the two keys.

## Tasks

### ◻ T1 — Test setup, baselines, Figma references

**Model:** Sonnet 5.5, medium; grunt for two batches.

**Read:** *Test environment*; this task. Grunt copies Appendices C and D itself.

**Grunt:** "A1 helpers", "A1 T1 baseline". **Main:** `db-up`, `ids`, Figma downloads, the commit.

**Files (done commit):** `docs/evidence/a1/baseline/before-admin-settings-1440.png`,
`before-requests.md`; `docs/evidence/a1/t1/t1-setup-compare.md`;
`docs/evidence/a1/t3/figma-src/a1-figma-{home,about,map,species,faq}.jpg`; this file.

**Steps:**

1. **Grunt — "A1 helpers":** `mkdir -p node_modules/.cache/a1`; write
   `node_modules/.cache/a1/a1.sh` (Appendix C), `requests.mjs` and `admin-shot.mjs` (Appendix D)
   with the exact contents of each code block (without the fences). Report
   `wc -l node_modules/.cache/a1/*`, `ss -ltn 'sport = :3001'`, `ss -ltn 'sport = :5433'` (header
   lines only), and `bash node_modules/.cache/a1/a1.sh; echo "exit $?"` (usage, then `exit 2`).
2. **(main)** `bash node_modules/.cache/a1/a1.sh db-up` (expect `site settings ensured` and
   `created admin account admin@example.test`), then
   `bash node_modules/.cache/a1/a1.sh ids G-TEST12345 1234567` (prints `ga_measurement_id=G-TEST12345`,
   `hotjar_site_id=1234567`).
3. **Grunt — "A1 T1 baseline":** `git log --oneline -2`, `git status --short` (only
   `?? .claude/settings.json`); `mkdir -p docs/evidence/a1/baseline docs/evidence/a1/t1`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh admin docs/evidence/a1/baseline/before-admin-settings-1440.png /admin/settings`;
   `bash node_modules/.cache/a1/a1.sh requests > docs/evidence/a1/baseline/before-requests.md; cat docs/evidence/a1/baseline/before-requests.md`
   (expect `/privacy status=404`, every page `banner=no tracking=0`, `total tracking requests: 0`);
   `bash node_modules/.cache/a1/a1.sh stop`.
4. **(main)** Figma (`download_figma_images`, fileKey `rMr6PAgg6ZPWsDdQwbPGgk`, localPath
   `node_modules/.cache/figma-a1`, `pngScale: 1`): `550:770` → `home.png`, `550:772` → `about.png`,
   `550:771` → `map.png`, `550:773` → `species.png`, `550:774` → `faq.png`. Then inline:
   `mkdir -p docs/evidence/a1/t3/figma-src && for n in home about map species faq; do magick node_modules/.cache/figma-a1/$n.png -quality 85 docs/evidence/a1/t3/figma-src/a1-figma-$n.jpg; done; identify docs/evidence/a1/t3/figma-src/*.jpg`
   (all 1440 wide).
5. **(main)** Write `t1-setup-compare.md`: heading `# A1 T1 — test setup`; "Nothing changes on
   screen"; the step 1 and 2 outputs; a pointer to `../baseline/before-requests.md`. Done commit
   (rule 8).

**Test plan:** usage exits 2; `db-up` and `ids` outputs; baseline requests all zero; five JPEGs.

**Done when:**
- [ ] Helpers in `node_modules/.cache/a1/`; `a1-pg` seeded with both test IDs.
- [ ] `before-requests.md`: six routes, zero tracking requests, `/privacy` 404.
- [ ] Baseline admin shot and five Figma JPEGs committed.

**Evidence:** `t1-setup-compare.md`, the baseline files.

**Commit:** done commit only.

### ◻ T2 — Settings: IDs, validation, admin instructions

**Model:** Opus 5.5, high; grunt for one batch.

**Read:** *Decisions*; *Facts the edits rely on*; this task; Appendix A.1; Appendix B.1–B.3;
Appendix E; `node_modules/.cache/a1/admin-shot.mjs` (the sign-in to reuse).

**Grunt:** "A1 T2 check". **Main:** code, `admin-flow.mjs`, `ids`, the commits.

**Files:** `db/content-defaults.mjs`, `lib/content.js`, `app/admin/actions.js`,
`app/admin/SettingsForm.jsx`, `app/admin/settings/page.jsx`, `app/admin/AdminShell.jsx`,
`app/pages.css`. Evidence: `docs/evidence/a1/t2/t2-after-admin-settings-1440.png`,
`t2-admin-settings-compare.jpg`, `t2-admin-validation-1440.png`, `t2-admin-help-1440.png`,
`t2-admin-flow.md`, `t2-requests-compare.md`.

**Steps:**

1. `db/content-defaults.mjs`: after `  booking_url: "",` (`:2247`) insert Appendix B.1 (first block).
2. `lib/content.js`: after `const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS);` (`:4`) insert
   Appendix B.1 (second block).
3. `app/admin/actions.js`: in the import from `"../../lib/content"` (`:11-18`) add
   `GA_ID_PATTERN,`, `HOTJAR_ID_PATTERN,` and `normalizeGaId,` after `SETTING_KEYS,`; after the
   `booking_url` check (the `}` closing `:86-88`) insert Appendix B.2.
4. Replace `app/admin/SettingsForm.jsx` with Appendix B.3 (the copy is Appendix A.1).
5. `app/admin/settings/page.jsx:14`: `Contact &amp; hours` → `Settings`. `app/admin/AdminShell.jsx:8`:
   `label: "Contact & hours"` → `label: "Settings"`.
6. `app/pages.css`: after the `.admin-subtitle--spaced` rule (`:2585-2587`) insert the
   `.admin-help` block of Appendix B.3.
7. **(main)** Write `node_modules/.cache/a1/admin-flow.mjs` from the spec in Appendix E.
8. **Grunt — "A1 T2 check":** `mkdir -p docs/evidence/a1/t2`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh admin docs/evidence/a1/t2/t2-after-admin-settings-1440.png /admin/settings`;
   `magick docs/evidence/a1/baseline/before-admin-settings-1440.png docs/evidence/a1/t2/t2-after-admin-settings-1440.png -background '#ffffff' -gravity north +append -resize 2880x\> -quality 82 docs/evidence/a1/t2/t2-admin-settings-compare.jpg`;
   `bash node_modules/.cache/a1/a1.sh run admin-flow.mjs docs/evidence/a1/t2/t2-admin-validation-1440.png docs/evidence/a1/t2/t2-admin-help-1440.png | tee docs/evidence/a1/t2/t2-admin-flow.md`;
   `bash node_modules/.cache/a1/a1.sh requests`.
9. **(main)** `bash node_modules/.cache/a1/a1.sh ids G-TEST12345 1234567` (the flow ends with both
   blank). Look at the three shots. Write `t2-requests-compare.md`: *Before* = `baseline/before-requests.md`,
   *After* = step 8's `requests` output (still zero: no public page changed). Commits (rule 8).

**Test plan:** `admin-flow.mjs` F1–F7 all `PASS` (check 8: `g-abc1234` → `G-ABC1234`; `UA-123`,
`<script>`, `12ab` rejected); `npm run build` passes (inside `serve`); public pages unchanged
(`requests` all zero).

**Done when:**
- [ ] `t2-admin-flow.md` ends `7/7 PASS`.
- [ ] Admin compare, validation and help shots show the Analytics section as specified.
- [ ] `requests` still zero everywhere.

**Evidence:** `t2-admin-settings-compare.jpg` (Old | New; admin has no Figma design),
`t2-admin-validation-1440.png`, `t2-admin-help-1440.png`, `t2-admin-flow.md`,
`t2-requests-compare.md`.

**Commit:** `feat(analytics): GA4 and Hotjar IDs in Admin → Settings`

### ◻ T3 — Loader, consent and banner

**Model:** Opus 5.5, high; grunt for two batches.

**Read:** *Decisions*; *Design source*; *Facts the edits rely on*; this task; Appendix A.2;
Appendix B.4–B.6; Appendix F (helpers, modes `on`, `off`, `ga-only`, `shots`; rows C1–C6, C8);
Appendix G; `node_modules/.cache/a1/requests.mjs` and `admin-shot.mjs` (code to reuse); Next docs
`node_modules/next/dist/docs/01-app/02-guides/third-party-libraries.md` § *Google Analytics* and
`node_modules/next/dist/docs/01-app/02-guides/scripts.md`.

**Grunt:** "A1 T3 install", "A1 T3 check". **Main:** code, `consent.mjs`, `ids`, the compare
run, the commits.

**Files:** `package.json`, `package-lock.json`, new `lib/consent.js`, new `app/ConsentBanner.jsx`,
new `app/SiteAnalytics.jsx`, `app/globals.css`, `app/page.jsx`, `app/about/page.jsx`,
`app/map/page.jsx`, `app/species/page.jsx`, `app/faq/page.jsx`. Evidence in `docs/evidence/a1/t3/`:
`t3-figma.json`, `t3-{home,about,map,species,faq}-figma.jpg`,
`t3-banner-{home,map}-{1440,390}.png`, `t3-consent.md`, `t3-requests-compare.md`.

**Steps:**

1. **Grunt — "A1 T3 install":** `npm i @next/third-parties@16.5.0`; `git diff package.json`
   (expect `"@next/third-parties": "^16.5.0"`); `npm ls @next/third-parties`.
2. Write `lib/consent.js`, `app/ConsentBanner.jsx`, `app/SiteAnalytics.jsx` (Appendix B.4, B.5).
3. `app/globals.css`: append the banner block (Appendix B.6) at the end of the file (after `:2082`).
4. Mount on five pages. Change the import to `import { getAnalyticsConfig, getSiteSettings } from "<same path>";`
   (`app/faq/page.jsx:5`: `import { getAnalyticsConfig, getFaqs, getSiteSettings } from "../../lib/content";`),
   add `import SiteAnalytics from "./SiteAnalytics";` (`app/page.jsx`) or `"../SiteAnalytics"`
   (others) next to the `SiteNav` import, and insert
   `<SiteAnalytics {...getAnalyticsConfig(settings)} />` on its own line **directly above** the
   `<SiteNav …/>` line: `app/page.jsx:43`, `app/about/page.jsx:106`, `app/map/page.jsx:24`,
   `app/species/page.jsx:26`, `app/faq/page.jsx:57`.
5. **(main)** Write `node_modules/.cache/a1/consent.mjs` from Appendix F (rows C1–C6, C8 and the
   `shots` mode; the C7 rows come in T4).
6. **Grunt — "A1 T3 check":** `mkdir -p docs/evidence/a1/t3`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs on | tee docs/evidence/a1/t3/t3-consent.md`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs shots docs/evidence/a1/t3 t3 | tee -a docs/evidence/a1/t3/t3-consent.md`;
   `bash node_modules/.cache/a1/a1.sh requests`.
7. **(main, inline, one command each):** `a1.sh ids - -`;
   `a1.sh run consent.mjs off | tee -a docs/evidence/a1/t3/t3-consent.md`; `a1.sh ids G-TEST12345 -`;
   `a1.sh run consent.mjs ga-only | tee -a docs/evidence/a1/t3/t3-consent.md`;
   `a1.sh ids G-TEST12345 1234567`. (Every command is `bash node_modules/.cache/a1/a1.sh …`; the
   server reads the settings on each request.)
8. **(main)** Look at the four banner shots (1440/390, `/` and `/map`): one line on desktop
   (text left, buttons right), stacked at 390, nothing of the page hidden at the scroll end.
   Write `t3-requests-compare.md`: *Before* = `baseline/before-requests.md`; *After* = the C1–C4
   and C6 rows of `t3-consent.md`.
9. **(main)** Code commit. Write `docs/evidence/a1/t3/t3-figma.json` (Appendix G, `newRef` = the
   code commit, `oldRef` = the commit T3 started from), then
   `FIGMA_CONFIG=docs/evidence/a1/t3/t3-figma.json bash node_modules/.cache/a1/a1.sh compare <oldRef> <newRef> docs/evidence/a1/t3 t3 home=/ about=/about map=/map species=/species faq=/faq`.
   Check that each image boxes the banner. Done commit.

**Test plan:** `consent.mjs on` (C1–C6, C8 rows), `off` and `ga-only` all `PASS` or `INFO`
(C4b only); build passes; the shots match Appendix B.6.

**Done when:**
- [ ] `t3-consent.md` has no `FAIL`; C4b's outcome (`PASS` or `INFO`) is recorded in the Outcome.
- [ ] Nothing loads before Accept, after Decline, on `/admin` (C2, C3, C6), and with both IDs blank (off).
- [ ] Banner shots and the five three-panel images are committed.

**Evidence:** `t3-*-figma.jpg` (Old | New | Figma, banner boxed), banner shots, `t3-consent.md`,
`t3-requests-compare.md`.

**Commit:** `feat(analytics): consent banner and GA4/Hotjar loader on the public pages`

### ◻ T4 — `/privacy` and the footer link

**Model:** Opus 5.5, high; grunt for one batch.

**Read:** *Decisions*; *Design source*; this task; Appendix A.3; Appendix B.7–B.8; Appendix F
(helpers, rows C7a–C7c, modes `off` and `privacy-shots`); Appendix G (the T4 part);
`node_modules/.cache/a1/consent.mjs` (T3's script, to extend).

**Grunt:** "A1 T4 check". **Main:** code, the C7 rows in `consent.mjs`, `ids`, compare, commits.

**Files:** new `app/privacy/page.jsx`, new `app/privacy/CookieSettingsButton.jsx`,
`app/SiteFooter.jsx`, `app/globals.css`, `app/pages.css`. Evidence in `docs/evidence/a1/t4/`:
`t4-figma.json`, `t4-home-figma.jpg`, `t4-privacy-compare.jpg`, `t4-privacy-{1440,390}.png`,
`t4-consent.md`, `t4-requests-compare.md`.

**Steps:**

1. Write `app/privacy/CookieSettingsButton.jsx` and `app/privacy/page.jsx` (Appendix B.8; copy
   in Appendix A.3).
2. `app/pages.css`: append the privacy block (Appendix B.7) at the end of the file.
3. `app/SiteFooter.jsx:51-53` and `app/globals.css` after `.footer__copy` (`:996-1001`): Appendix B.7
   (footer part).
4. **(main)** Add rows C7a–C7c to `consent.mjs` (Appendix F).
5. **Grunt — "A1 T4 check":** `mkdir -p docs/evidence/a1/t4`;
   `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs on | tee docs/evidence/a1/t4/t4-consent.md`;
   `bash node_modules/.cache/a1/a1.sh run consent.mjs privacy-shots docs/evidence/a1/t4 t4`;
   `bash node_modules/.cache/a1/a1.sh requests`.
6. **(main, inline):** `a1.sh ids - -`;
   `a1.sh run consent.mjs off <px> | tee -a docs/evidence/a1/t4/t4-consent.md` (`<px>` = the
   `footer height /:` line in `docs/evidence/a1/t3/t3-consent.md`; includes C7c); `a1.sh ids G-TEST12345 1234567`.
7. **(main)** Look at both privacy shots (copy complete, table readable at 390 by scrolling
   sideways inside the table only, no page-level horizontal scroll). Write `t4-requests-compare.md`
   (*Before*: T3's C3/C4 rows for `/privacy`, which was 404; *After*: the C7 rows and `requests`).
8. **(main)** Code commit. Write `t4-figma.json` (Appendix G), then
   `FIGMA_CONFIG=docs/evidence/a1/t4/t4-figma.json bash node_modules/.cache/a1/a1.sh compare <T3 done commit> <T4 code commit> docs/evidence/a1/t4 t4 home=/ privacy=/privacy`
   (`home` → three-panel; `privacy` → two-panel, old is the 404 page). Done commit.

**Test plan:** `consent.mjs on`/`off` no `FAIL` (C7a–C7c: settings button, withdraw, cookies and
storage cleared, reload, off-mode text); the footer is as tall as before at 1440 (C7c's footer
row); `/privacy` at 1440 and 390; build passes.

**Done when:**
- [ ] C7a–C7c `PASS`; `requests` shows `/privacy status=200`, zero tracking requests.
- [ ] `t4-home-figma.jpg` boxes the © line; `t4-privacy-compare.jpg` and both privacy shots committed.

**Evidence:** `t4-home-figma.jpg`, `t4-privacy-compare.jpg`, `t4-privacy-1440.png`,
`t4-privacy-390.png`, `t4-consent.md`, `t4-requests-compare.md`.

**Commit:** `feat(analytics): privacy notice with cookie settings and footer link`

### ◻ T5 — Audit, docs, evidence, PR

**Model:** Sonnet 5.5, high; grunt for one batch.

**Read:** *Decisions*; *Design source*; *Test plan (milestone)*; *Risks*; *Traceability*; *Open
questions*; *After approval* (for the PR number); this task; `docs/ANALYTICS_PLAN.md` (*Progress*,
*Milestones → A1*, *Verification*); `docs/REDESIGN_PLAN.md` → *Accepted deviations* (its first
and last lines).

**Grunt:** "A1 T5 check". **Main:** the audit and its fixes, doc edits, every git and `gh`
command, `db-down`, the vault.

**Files:** `docs/ANALYTICS_PLAN.md`, `docs/REDESIGN_PLAN.md`, this file; code only for audit fixes.

**Steps:**

1. **(main) Audit.** Run the `figma-fidelity` agent with: *"Audit the shared footer
   (`app/SiteFooter.jsx`, the `.footer*` rules in `app/globals.css`) against New Footer `662:6401`
   in file `rMr6PAgg6ZPWsDdQwbPGgk`. The only intended change is ' · Privacy' on the © line
   (`docs/analytics/A1-foundation-consent.md` AD1, master plan D11): mark it ACCEPTED. Report
   MATCH / MISMATCH / PARTIAL / ACCEPTED, one row per item, with file:line."* Fix each
   `MISMATCH`/`PARTIAL` (commit `fix(analytics): <what> (A1 audit)`) or record it under
   *Intended deviations* here with its reason. If a fix changes the footer, rerun T4's compare
   as task `t5` into `docs/evidence/a1/t5` (`t5-figma.json` = `t4-figma.json` with `"task": "t5"`
   and the new refs) and embed `t5-home-figma.jpg` in the PR instead of T4's.
2. **(main)** `docs/REDESIGN_PLAN.md` → *Accepted deviations*: before the line starting
   `R4 D15 replaces R0 D7` add
   `**A1** ([A1-foundation-consent.md](analytics/A1-foundation-consent.md), *Design source*):`,
   a blank line, the three deviations A1-1…A1-3 as a numbered list, a blank line.
3. **(main)** `docs/ANALYTICS_PLAN.md`: tick the A1 boxes except "owner has reviewed the privacy
   wording"; under *Verification* item 4 add the C4b outcome from T3 (`PASS`, or "deferred to
   check 10").
4. **Grunt — "A1 T5 check":** `bash node_modules/.cache/a1/a1.sh serve` (build tail);
   `bash node_modules/.cache/a1/a1.sh run consent.mjs on`; `bash node_modules/.cache/a1/a1.sh requests`;
   `ls -l docs/evidence/a1/*/`.
5. **(main)** Commit `docs/REDESIGN_PLAN.md`, `docs/ANALYTICS_PLAN.md` and this file:
   `docs(analytics): A1 accepted deviations and checklist [skip deploy]`.
6. **(main) Publish.** `<n>` = the draft PR opened at approval
   (`gh pr view feat/analytics-a1 --json number,isDraft,baseRefName`). Write
   `node_modules/.cache/a1/pr-body.md`: `## What and why` (the three deliverables; D2, D5–D11,
   AD1, AD4, AD8 one line each); `## Test steps` (on `npm run build && npm start` with a migrated,
   seeded database: set `G-TEST12345`/`1234567` in Admin → Settings and see the validation
   messages; open `/` in a private window and see the banner and no requests to Google/Hotjar in
   DevTools → Network; Decline, reload; Accept on another private window and see `gtag/js` and
   `hotjar-` requests; `/privacy` → Cookie settings → Decline and see `_ga*` cookies gone; `/admin`
   loads nothing; clear both IDs and see no banner); **`## For the owner before merge`**: read
   `/privacy` (Appendix A.3) and the admin instructions, confirm the wording with MBG (Q4);
   `## Test evidence` (build tail, `t3-consent.md`/`t4-consent.md` summaries, `requests`, the audit
   table; images inline: `t2-admin-settings-compare.jpg`, `t2-admin-validation-1440.png`, the four
   banner shots, `t3-home-figma.jpg` and `t3-map-figma.jpg` (the other three in `<details>`),
   `t4-home-figma.jpg`, both privacy shots); `## Production` (no migration; two blank settings
   keys from the seed, so tracking stays off until IDs are set; nothing reaches `main` before A3's
   final PR). No AI attribution line. Then:
   `git push -u origin feat/analytics-a1`;
   `gh release create pr-<n>-evidence docs/evidence/a1/*/*.png docs/evidence/a1/*/*.jpg --prerelease --target feat/analytics-a1 --title "PR #<n> evidence (A1)" --notes "Screenshots for PR #<n>."`
   (image URLs `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file>`);
   `gh pr edit <n> --title "feat(analytics): A1 foundation and consent (settings, banner, /privacy)" --body-file node_modules/.cache/a1/pr-body.md`;
   `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName` (expect `false`, `feat/analytics`).
   Do not merge.
7. **(main)** Fill in the T5 row, this file's Status ("in PR #<n>, waiting for the owner's
   privacy review") and the master plan's A1 row (`In PR #<n>`); commit
   `docs(analytics): A1 PR ready [skip deploy]`; `git push`.
8. **(main)** `bash node_modules/.cache/a1/a1.sh stop`; `bash node_modules/.cache/a1/a1.sh db-down`;
   vault Handoff (PR link; the owner reviews `/privacy` and merges; next: `/plan-milestone
   docs/ANALYTICS_PLAN.md A2`).

**Test plan:** audit resolved; final build, `consent.mjs on` and `requests` clean; the PR shows
every image inline.

**Done when:**
- [ ] Every audit finding fixed or recorded; A1-1…A1-3 in `docs/REDESIGN_PLAN.md`.
- [ ] `gh pr view`: `isDraft: false`, base `feat/analytics`; images render inline.

**Evidence:** none new unless an audit fix changes the footer (step 1); the PR embeds T2–T4's.

**Commits:** `fix(analytics): <what> (A1 audit)` (only for fixes);
`docs(analytics): A1 accepted deviations and checklist [skip deploy]`;
`docs(analytics): A1 PR ready [skip deploy]`.

## Test plan (milestone)

1. Every task's test plan, in order, on the production build (`a1.sh serve`) against `a1-pg`.
2. Master plan checks: **1** (IDs blank: `consent.mjs off`, `requests`), **2** (C2), **3** (C3),
   **4** (C4a–C4d; C4b may be `INFO`, AD10), **6** (C6), **7** (C7a–C7b), **8** (`admin-flow.mjs`).
   Checks 5, 9, 10 belong to A2/A3.
3. Banner: 1440 and 390 on `/` and `/map` (shots); `/map` zoom pill, legend and footer reachable
   above it (C8); keyboard: first Tab lands in the banner, no focus trap (C2b).
4. `/privacy` 1440 and 390; footer height at 1440 unchanged (C7c).
5. **Evidence:** `npm run build` passes (`serve` output), the footer `figma-fidelity` audit with
   every finding fixed or recorded, the Old | New | Figma images and the admin compare inline in
   the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|---|---|---|---|
| A bad ID in the database injects markup (`gaId` is inlined unescaped) | Master plan D6; package source | Validated on save and in `getAnalyticsConfig()` before render | T2 F3–F5; T3 `off` |
| Consent defaults arrive after `gtag('config')` | New (AD8) | Pushed before the scripts mount; C4a checks the `dataLayer` order | T3 C4a |
| Scripts load before Accept or on admin pages | Master plan D2, D7 | Mounted per public page; C2, C3, C6 count requests | T3 |
| Hotjar's dashboard code differs from the classic loader | Master plan *Risks*; AD4 | `hjid`/`hjsv` shape from Hotjar's own `hotjar-js`; A3 check 10 compares it with the dashboard (AM.5) | A3 |
| Ad blockers drop Hotjar (uBlock Origin blocks `hotjar.com`) and often GA | New (found 2026-12-07) | Numbers undercount; noted in the master plan (AM.6); nothing breaks (the page never waits for them) | T3 (stubbed and aborted requests) |
| Client-side page views unproven with a placeholder ID | New (AD10) | `INFO`, confirmed in A3 check 10 | T3 C4b |
| The fixed banner hides the `/map` controls | Master plan D12 | Body padding while visible; C8 hit tests at 1440 and 390 | T3 C8 |
| Banner over the plant pop-up or under the map's hover card | New | `z-index: 90` between the nav/map and the pop-up (AD7) | T3 shots |
| Withdrawal leaves cookies behind (parent-domain cookies, storage) | Master plan D10 | AD14 cleanup on every domain level; C7b checks cookies and storage | T4 C7b |
| The footer change shifts the Landing's fixed 480px footer | New (Q1) | Inline link (AD1); C7c compares the footer height at 1440 | T4 |
| Privacy wording wrong or incomplete | Master plan *Risks* | First-party facts (dated); the owner reviews before merge (PR section) | T5 |
| The footer departs from the RESULT design | Master plan *Risks* (D11) | One inline link (AD1); recorded as A1-1 in `docs/REDESIGN_PLAN.md`; audited | T4, T5 |
| The 14-month retention and "no Google signals" in `/privacy` depend on GA4 settings MBG makes | New | The admin instructions mark both as required; A3's hand-over repeats them | T2 copy, A3 |
| Hotjar's retention page contradicts itself (per-plan months vs "365 days for all plans") | New | The copy says "at most 365 days", true under both | T4 |
| The test IDs stored on production during A3's preview | Master plan note | Unchanged: A1 stores nothing outside `a1-pg` | — |
| A stray dev server or another database answers | Vault trap | `a1.sh` only; :3001 and :5433 | rule 6 |
| `pkill -f` kills the calling shell | Vault trap | `a1.sh stop` by process group | rule 7 |
| Lazy images blank or smooth scrolling breaks hit tests | Vault traps | `consent.mjs` scrolls with `behavior: "instant"` | T3 C8 |

## Traceability

| A1 checklist item (`docs/ANALYTICS_PLAN.md`) | Delivered by | Evidence |
|---|---|---|
| `ga_measurement_id` and `hotjar_site_id` settings, validated, with set-up instructions | T2 | `t2-admin-flow.md` (7/7), `t2-admin-settings-compare.jpg`, `t2-admin-validation-1440.png`, `t2-admin-help-1440.png` |
| `SiteAnalytics` + `ConsentBanner` on the six public pages; nothing before Accept, after Decline or on `/admin` | T3 (five pages), T4 (`/privacy`) | `t3-consent.md` C1–C6, C8; `t4-consent.md`; `requests`; banner shots; `t3-*-figma.jpg` |
| `/privacy` with "Cookie settings"; footer "Privacy" link | T4 | `t4-privacy-*`, `t4-home-figma.jpg`, C7 rows |
| Verification checks 1–4 and 6–8; owner has reviewed the privacy wording | T2–T4 (checks); owner (review, before merge) | `t3-requests-compare.md`, `t4-requests-compare.md`, `t2-admin-flow.md`; PR section "For the owner before merge" |
| Footer `figma-fidelity` audit; footer deviation (D11) recorded | T5 | Audit table in the PR; `docs/REDESIGN_PLAN.md` A1-1 |

## Open questions

- **For the owner, before merge:** the `/privacy` wording and the admin instructions (Appendix A),
  confirmed with MBG; whether MBG wants a named Data Protection Officer added (Q4).
- **For A3:** compare the Hotjar dashboard code with `hotjarSnippet()`; confirm the cookies and the
  client-side page view on the real test property (AM.3, AM.5).
- None blocking the build.

## After approval (planning session, not the build)

On `feat/analytics-a1`, one commit `docs(analytics): A1 detailed plan [skip deploy]` with this
file (Status → "approved by the owner (<date>)") and these `docs/ANALYTICS_PLAN.md` edits:

- **AM.1** `:102` A1 row → `| A1 | Foundation & consent | S1, S2, S4 | \`feat/analytics-a1\` | [A1-foundation-consent.md](analytics/A1-foundation-consent.md) | Opus 5.5 · high | In progress | #<n> |`
- **AM.2** D11 (`:175`): "in the brand block under the © line" → "in the brand block, on the
  © line after a middle dot (owner, 2026-12-07: a line of its own makes the footer ≈26px taller on
  every page)".
- **AM.3** *Verification* 4 (`:255`): append " (the second page view needs the property's
  enhanced-measurement history setting, which a placeholder ID lacks: A1 records it as INFO if
  it is missing, and check 10 confirms it)".
- **AM.4** *Verification* 8 (`:259`): `` `G-abc` `` → `` `g-abc1234` `` (A1 AD11: `G-ABC` fails
  D6's `{4,15}`).
- **AM.5** *Verification* 10 (`:261-262`): append "; the tracking code on Hotjar's *Sites → View
  tracking code* has the shape of A1's `hotjarSnippet()` (`hjid`, `hjsv:6`); the cookies set match
  the `/privacy` table; the client-side page view of check 4 arrives".
- **AM.6** *Risks*, the Hotjar bullet (`:279-280`) → "**Hotjar is now part of Contentsquare.** Its
  help centre answers scripts with a Cloudflare challenge (read through the owner's browser,
  2026-12-07); the install code is on *Sites → Install tracking code* and carries the site's
  `hjid`; A1 uses the classic loader shape (A1 AD4), checked against the dashboard in check 10.
  Ad blockers (uBlock Origin's default lists block `hotjar.com`) stop Hotjar and often GA4 for
  some visitors, so both undercount."
- **AM.7** D12 (`:182`): after the copy add "(owner, 2026-12-07: this sentence only; with one ID
  set it names only that tool)".

Then push, open a **draft** PR into `feat/analytics` (title `feat(analytics): A1 foundation and consent (settings, banner, /privacy)`,
body linking this plan, no AI attribution), put its number into AM.1 with a follow-up commit, and
update the vault Handoff ("Next: A1 T1 on Sonnet 5.5 · medium", PR link) plus a vault Trap for
help.hotjar.com (Cloudflare; old `1150…` article URLs 404; uBlock blocks `hotjar.com`).

## Appendix A — copy (exact)

### A.1 Admin → Settings (T2)

- h1 and nav label: `Settings`. Section 1 keeps `Contact & hours` and its hint.
- Section 2 heading: `Analytics`. Hint: `Tracking starts only after a visitor accepts the cookie
  banner. Leave both blank to switch it off.`
- Fields: `Google Analytics Measurement ID` (placeholder `G-XXXXXXXXXX`); `Hotjar Site ID`
  (placeholder `1234567`).
- Errors: `Enter a Measurement ID like G-XXXXXXXXXX (letters and digits after G-).`;
  `Enter the Hotjar Site ID: digits only, like 1234567.`
- Instructions (`<details>`, summary `How to get these IDs`): the JSX in Appendix B.3 is the copy.

### A.2 Banner (T3)

`We use Google Analytics and Hotjar to see how visitors use this site.` (only the configured tools,
joined with " and "), then the link `Privacy`; when reopened after a choice, ` You chose Accept.`
or ` You chose Decline.`; buttons `Accept`, `Decline`. Region label `Cookie consent`.

### A.3 `/privacy` (T4)

The JSX in Appendix B.8 is the copy. Title `Privacy — Makiling Botanic Gardens`; description
`How the Makiling Botanic Gardens website uses Google Analytics and Hotjar, the cookies they set,
and your choices.` Footer link text `Privacy`.

## Appendix B — code (verbatim)

### B.1 Settings keys and config (T2)

`db/content-defaults.mjs`, after `  booking_url: "",`:

```js
  // Analytics (docs/analytics/A1-foundation-consent.md). Empty means "off": no banner, no scripts.
  ga_measurement_id: "",
  hotjar_site_id: "",
```

`lib/content.js`, after line 4:

```js

// Analytics IDs (docs/analytics/A1-foundation-consent.md, master plan D6). Checked on save and
// again here, before an ID is written into a script, so a bad row cannot inject markup.
export const GA_ID_PATTERN = /^G-[A-Z0-9]{4,15}$/;
export const HOTJAR_ID_PATTERN = /^\d{5,10}$/;

export function normalizeGaId(value) {
  return String(value ?? "").trim().toUpperCase();
}

export function getAnalyticsConfig(settings) {
  const gaId = normalizeGaId(settings?.ga_measurement_id);
  const hotjarId = String(settings?.hotjar_site_id ?? "").trim();
  return {
    gaId: GA_ID_PATTERN.test(gaId) ? gaId : null,
    hotjarId: HOTJAR_ID_PATTERN.test(hotjarId) ? hotjarId : null,
  };
}
```

### B.2 Validation (T2), `app/admin/actions.js` after the `booking_url` check

```js

  // Analytics IDs (A1): optional; GA4 Measurement IDs are stored upper-case.
  entries.ga_measurement_id = normalizeGaId(entries.ga_measurement_id);
  if (entries.ga_measurement_id && !GA_ID_PATTERN.test(entries.ga_measurement_id)) {
    errors.ga_measurement_id =
      "Enter a Measurement ID like G-XXXXXXXXXX (letters and digits after G-).";
  }
  if (entries.hotjar_site_id && !HOTJAR_ID_PATTERN.test(entries.hotjar_site_id)) {
    errors.hotjar_site_id = "Enter the Hotjar Site ID: digits only, like 1234567.";
  }
```

### B.3 `app/admin/SettingsForm.jsx` (T2, whole file) and `.admin-help`

```jsx
"use client";

import { useActionState } from "react";
import { saveSettingsAction } from "./actions";
import { SaveToast } from "./AdminToast";

const CONTACT_FIELDS = [
  { key: "contact_facebook", label: "Facebook Messenger", placeholder: "https://web.facebook.com/makilingbotanicgardens" },
  { key: "contact_email", label: "Email", placeholder: "mcme.uplb@up.edu.ph" },
  { key: "contact_phone", label: "Phone", placeholder: "09399845991- Viber calls only" },
  { key: "office_hours", label: "Office hours", placeholder: "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays" },
  { key: "location", label: "Location", placeholder: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
  {
    key: "booking_url",
    label: "Booking form URL",
    placeholder: "https://forms.gle/… or https://…typeform.com/…",
  },
];

// docs/analytics/A1-foundation-consent.md (S1). Instructions checked against the live
// consoles' help pages on 2026-12-07.
const ANALYTICS_FIELDS = [
  { key: "ga_measurement_id", label: "Google Analytics Measurement ID", placeholder: "G-XXXXXXXXXX" },
  { key: "hotjar_site_id", label: "Hotjar Site ID", placeholder: "1234567" },
];

function Field({ field, settings, state }) {
  return (
    <label className="admin-field">
      <span className="admin-field__label">{field.label}</span>
      <input
        className="admin-field__input"
        name={field.key}
        defaultValue={settings[field.key] ?? ""}
        placeholder={field.placeholder}
        aria-invalid={Boolean(state?.errors?.[field.key])}
      />
      {state?.errors?.[field.key] ? (
        <span className="field__error">{state.errors[field.key]}</span>
      ) : null}
    </label>
  );
}

export default function SettingsForm({ settings }) {
  const [state, formAction, pending] = useActionState(saveSettingsAction, {});

  return (
    <form className="admin-panel" action={formAction}>
      <h2 className="admin-subtitle">Contact &amp; hours</h2>
      <p className="admin-hint">
        Contact &amp; hours appear on the public FAQ page, where a full https://
        address and an email address become links. The booking form URL
        powers every &ldquo;Book Now&rdquo; link and opens in a new tab. Changes appear
        immediately.
      </p>

      <SaveToast state={state} />

      {CONTACT_FIELDS.map((field) => (
        <Field key={field.key} field={field} settings={settings} state={state} />
      ))}

      <h2 className="admin-subtitle admin-subtitle--spaced">Analytics</h2>
      <p className="admin-hint">
        Tracking starts only after a visitor accepts the cookie banner. Leave both blank to
        switch it off.
      </p>

      {ANALYTICS_FIELDS.map((field) => (
        <Field key={field.key} field={field} settings={settings} state={state} />
      ))}

      <details className="admin-help">
        <summary>How to get these IDs</summary>

        <h3>Google Analytics</h3>
        <ol>
          <li>
            Go to analytics.google.com and sign in with the Google account that should own the
            data (an MBG account, not a personal one).
          </li>
          <li>
            Click <strong>Admin</strong> (the gear icon), then <strong>Create</strong> →{" "}
            <strong>Property</strong>. Name: Makiling Botanic Gardens; time zone: Philippines;
            currency: Philippine Peso. Click <strong>Next</strong>, answer the questions about
            the business, then <strong>Create</strong>.
          </li>
          <li>
            In <strong>Admin</strong>, under <strong>Data collection and modification</strong>,
            click <strong>Data streams</strong> → <strong>Add stream</strong> →{" "}
            <strong>Web</strong>. Website URL: makilingbotanicgardens.com; stream name: Website.
            Leave <strong>Enhanced measurement</strong> on and click{" "}
            <strong>Create stream</strong>.
          </li>
          <li>
            In <strong>Stream details</strong>, copy the <strong>Measurement ID</strong> (it
            starts with G-) and paste it into &ldquo;Google Analytics Measurement ID&rdquo; above.
          </li>
          <li>
            Required, because the privacy notice promises it: <strong>Admin</strong> →{" "}
            <strong>Data settings</strong> →{" "}
            <strong>Data retention</strong>: set <strong>Event data retention</strong> to 14
            months and Save. Under <strong>Data collection and modification</strong> →{" "}
            <strong>Data collection</strong>, leave &ldquo;Enable Google signals data
            collection&rdquo; switched off.
          </li>
        </ol>

        <h3>Hotjar</h3>
        <ol>
          <li>
            Sign up at hotjar.com (the free plan is enough) and add the site
            https://makilingbotanicgardens.com.
          </li>
          <li>
            On the <strong>Sites</strong> page, click <strong>Install tracking code</strong> (or{" "}
            <strong>View tracking code</strong>). Do not paste the code anywhere: this website
            already contains it.
          </li>
          <li>
            Copy only the <strong>Site ID</strong>: the number after <code>hjid:</code> in the
            code (for example <code>hjid:1234567</code> → 1234567). Paste it into &ldquo;Hotjar
            Site ID&rdquo; above.
          </li>
          <li>
            Save, open the public site in a browser without an ad blocker, click Accept on the
            cookie banner, then click <strong>Verify installation</strong> in Hotjar.
          </li>
        </ol>

        <h3>Moving to new accounts</h3>
        <p>
          To move to other accounts (for example MBG&rsquo;s own), create the property and the
          site as above under those accounts, replace both IDs here and click Save. The website
          switches at once. Data already collected stays in the old accounts and is not moved;
          visitors keep the choice they made on the banner.
        </p>
      </details>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
```

`app/pages.css`, after `.admin-subtitle--spaced`:

```css

/* Admin → Settings: "How to get these IDs" (docs/analytics/A1-foundation-consent.md) */
.admin-help {
  margin: 4px 0 18px;
  padding: 12px 16px;
  border: 1px solid #e2e6df;
  border-radius: 8px;
  background: #f7f8f5;
  font-size: 13px;
  line-height: 1.5;
  color: #3b3b34;
}

.admin-help summary {
  cursor: pointer;
  font-weight: 600;
}

.admin-help h3 {
  margin: 16px 0 6px;
  font-size: 14px;
}

.admin-help ol {
  margin: 0;
  padding-left: 20px;
}

.admin-help li + li {
  margin-top: 4px;
}

.admin-help p {
  margin: 0;
}

.admin-help code {
  font-size: 12px;
}
```

### B.4 `lib/consent.js` (T3, new)

```js
// Visitor consent for analytics (docs/analytics/A1-foundation-consent.md; master plan D8–D10).
// Browser only: imported by client components.

export const CONSENT_KEY = "mbg_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const CONSENT_OPEN_EVENT = "mbg:consent-open";

// The stored choice, or null when there is none, it is from another version, or it expired.
export function readConsent() {
  try {
    const value = JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "null");
    if (!value || value.v !== CONSENT_VERSION) return null;
    if (value.choice !== "accepted" && value.choice !== "declined") return null;
    const at = Date.parse(value.at);
    if (!Number.isFinite(at) || Date.now() - at > CONSENT_MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
}

export function writeConsent(choice) {
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ v: CONSENT_VERSION, choice, at: new Date().toISOString() }),
    );
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
}

// gtag reads `arguments` objects from dataLayer, never arrays.
export function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
}

// Consent Mode v2 defaults (D9). Must run before <GoogleAnalytics> mounts (AD8).
export function applyConsentDefaults() {
  if (window.__mbgConsentDefaults) return;
  window.__mbgConsentDefaults = true;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
}

// Deletes Google Analytics and Hotjar cookies on this host and every parent domain, and Hotjar's
// local/session storage items (AD14).
export function clearTrackingStorage() {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => /^_(ga|hj)/.test(name));
  const labels = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < labels.length - 1; i += 1) {
    const domain = labels.slice(i).join(".");
    domains.push(`; domain=${domain}`, `; domain=.${domain}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
  for (const store of [window.localStorage, window.sessionStorage]) {
    try {
      for (const key of Object.keys(store)) {
        if (/^_?hj/.test(key)) store.removeItem(key);
      }
    } catch {
      // Storage blocked: nothing to remove.
    }
  }
}

// Decline after an earlier Accept (D10): tell gtag, delete what the tools stored, reload so no
// script stays in memory.
export function withdrawConsent() {
  writeConsent("declined");
  gtag("consent", "update", { analytics_storage: "denied" });
  clearTrackingStorage();
  window.location.reload();
}

// "Cookie settings" on /privacy reopens the banner (D11).
export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
```

### B.5 `app/ConsentBanner.jsx` and `app/SiteAnalytics.jsx` (T3, new)

```jsx
import Link from "next/link";

// Cookie consent bar (master plan D12; no Figma frame, site theme). Accept and Decline have
// equal weight. Rendered by SiteAnalytics only.
export default function ConsentBanner({ ref, tools, current, onAccept, onDecline }) {
  return (
    <section
      ref={ref}
      className="consent-banner"
      role="region"
      aria-label="Cookie consent"
      tabIndex={-1}
    >
      <div className="shell consent-banner__inner">
        <p className="consent-banner__text">
          We use {tools.join(" and ")} to see how visitors use this site.{" "}
          <Link className="consent-banner__link" href="/privacy">
            Privacy
          </Link>
          {current ? (
            <span className="consent-banner__current">
              {" "}
              You chose {current === "accepted" ? "Accept" : "Decline"}.
            </span>
          ) : null}
        </p>
        <div className="consent-banner__actions">
          <button type="button" className="consent-banner__btn" onClick={onAccept}>
            Accept
          </button>
          <button type="button" className="consent-banner__btn" onClick={onDecline}>
            Decline
          </button>
        </div>
      </div>
    </section>
  );
}
```

```jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import ConsentBanner from "./ConsentBanner";
import {
  CONSENT_OPEN_EVENT,
  applyConsentDefaults,
  readConsent,
  withdrawConsent,
  writeConsent,
} from "../lib/consent";

// Hotjar's classic loader (shape from Hotjar's hotjar-js, src/utils.ts; A1 AD4). hotjarId is
// digits only (getAnalyticsConfig).
function hotjarSnippet(hotjarId) {
  return `(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${hotjarId},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`;
}

// Mounted next to SiteNav on each public page, never in the root layout (master plan D7).
// gaId and hotjarId come from getAnalyticsConfig(): valid IDs or null.
export default function SiteAnalytics({ gaId = null, hotjarId = null }) {
  const enabled = Boolean(gaId || hotjarId);
  // "unknown" until the browser has read the stored choice; the server cannot know it.
  const [choice, setChoice] = useState("unknown"); // unknown | none | accepted | declined
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const stored = readConsent();
    if (stored?.choice === "accepted") applyConsentDefaults(); // before the scripts mount (AD8)
    setChoice(stored ? stored.choice : "none");
    const onOpen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, [enabled]);

  const showBanner = enabled && (choice === "none" || reopened);

  // Keep every part of the page scrollable above the fixed banner (AD7).
  useEffect(() => {
    const banner = bannerRef.current;
    if (!showBanner || !banner) return undefined;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--consent-banner-h", `${banner.offsetHeight}px`);
    update();
    root.classList.add("has-consent-banner");
    const observer = new ResizeObserver(update);
    observer.observe(banner);
    if (reopened) banner.focus();
    return () => {
      observer.disconnect();
      root.classList.remove("has-consent-banner");
      root.style.removeProperty("--consent-banner-h");
    };
  }, [showBanner, reopened]);

  if (!enabled) return null;

  const accept = () => {
    writeConsent("accepted");
    applyConsentDefaults();
    setReopened(false);
    setChoice("accepted");
  };

  const decline = () => {
    if (choice === "accepted") {
      withdrawConsent(); // reloads the page (D10)
      return;
    }
    writeConsent("declined");
    setReopened(false);
    setChoice("declined");
  };

  const tools = [gaId && "Google Analytics", hotjarId && "Hotjar"].filter(Boolean);

  return (
    <>
      {showBanner ? (
        <ConsentBanner
          ref={bannerRef}
          tools={tools}
          current={reopened && choice !== "none" ? choice : null}
          onAccept={accept}
          onDecline={decline}
        />
      ) : null}
      {choice === "accepted" && gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      {choice === "accepted" && hotjarId ? (
        <Script
          id="mbg-hotjar"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: hotjarSnippet(hotjarId) }}
        />
      ) : null}
    </>
  );
}
```

### B.6 Banner CSS (T3), end of `app/globals.css`

```css

/* Cookie consent banner (docs/analytics/A1-foundation-consent.md; master plan D12: no Figma
   frame, so the nav's surface, the .nav__cta button and the site's focus rings). */
.consent-banner {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 90; /* above the nav (20) and the map (.explore, 1); below the plant pop-up (100) */
  background: rgba(32, 46, 19, 0.97);
  color: var(--paper);
  box-shadow: 0 -4px 4px rgba(32, 46, 19, 0.6);
}

.consent-banner:focus {
  outline: none;
}

.consent-banner:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: -4px;
}

.consent-banner__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-block: 20px;
}

.consent-banner__text {
  max-width: 760px;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
}

.consent-banner__link {
  color: var(--cream);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.consent-banner__link:hover,
.consent-banner__link:focus-visible {
  color: var(--white);
}

.consent-banner__link:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}

.consent-banner__current {
  color: var(--sage);
}

.consent-banner__actions {
  display: flex;
  flex-shrink: 0;
  gap: 12px;
}

.consent-banner__btn {
  padding: 14px 28px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: var(--white);
  color: rgba(32, 46, 19, 0.87);
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.consent-banner__btn:hover,
.consent-banner__btn:focus-visible {
  background: var(--pink);
  border-color: #5a0f0f;
  color: var(--white);
}

.consent-banner__btn:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}

html.has-consent-banner body {
  padding-bottom: var(--consent-banner-h, 0px);
}

@media (max-width: 760px) {
  .consent-banner__inner {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding-block: 16px;
  }

  .consent-banner__actions {
    gap: 8px;
  }

  .consent-banner__btn {
    flex: 1;
    padding: 12px 16px;
  }
}
```

### B.7 Privacy CSS and the footer (T4)

`app/pages.css`, end of file:

```css

/* --- Privacy page (docs/analytics/A1-foundation-consent.md; no Figma frame: the /faq theme) --- */
.privacy-page {
  background-color: var(--green-deep);
  color: var(--paper);
}

.privacy-head {
  padding: 112px 0 48px;
}

.privacy-head__inner {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.privacy-head__title {
  margin: 0;
  color: var(--cream);
  font-family: var(--font-display);
  font-size: 64px;
  font-weight: 700;
  line-height: 1.1;
}

.privacy-head__lede {
  max-width: 760px;
  margin: 0;
  color: var(--sage);
  font-size: 18px;
  line-height: 22px;
}

.privacy-head__updated {
  margin: 0;
  color: var(--sand);
  font-size: 14px;
  line-height: 20px;
}

.privacy-body {
  padding-bottom: 154px;
}

.privacy-card {
  display: flex;
  flex-direction: column;
  gap: 40px;
  max-width: 880px;
  padding: 48px 56px;
  border-radius: var(--radius-card);
  background: rgba(32, 46, 19, 0.82);
}

.privacy-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.privacy-section h2 {
  margin: 0;
  color: var(--cream-soft);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
}

.privacy-section h3 {
  margin: 8px 0 0;
  color: var(--paper);
  font-size: 17px;
  font-weight: 600;
}

.privacy-section p,
.privacy-section li {
  margin: 0;
  color: var(--paper);
  font-size: 16px;
  line-height: 26px;
}

.privacy-section ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 20px;
}

.privacy-section a {
  color: var(--cream);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.privacy-section a:hover,
.privacy-section a:focus-visible {
  color: var(--white);
}

.privacy-section a:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}

.privacy-table-wrap {
  overflow-x: auto;
}

.privacy-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 20px;
}

.privacy-table th,
.privacy-table td {
  padding: 10px 12px;
  border-bottom: 1px solid rgba(201, 205, 181, 0.25);
  color: var(--paper);
  text-align: left;
  vertical-align: top;
}

.privacy-table th {
  color: var(--sage);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.privacy-table code {
  color: var(--cream);
  font-size: 13px;
}

.privacy-settings {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

@media (max-width: 760px) {
  .privacy-head {
    padding: 72px 0 32px;
  }

  .privacy-head__title {
    font-size: 44px;
  }

  .privacy-card {
    gap: 32px;
    padding: 28px 20px;
  }

  .privacy-body {
    padding-bottom: 96px;
  }
}
```

`app/SiteFooter.jsx:51-53`, replace the `<p className="footer__copy">…</p>` with:

```jsx
              <p className="footer__copy">
                © 2026 MBG Botanic Gardens. All rights reserved.
                <span className="footer__sep" aria-hidden="true"> · </span>
                <Link className="footer__privacy" href="/privacy">
                  Privacy
                </Link>
              </p>
```

`app/globals.css`, after the `.footer__copy` rule (`:996-1001`):

```css

/* " · Privacy" on the © line (docs/analytics/A1-foundation-consent.md AD1, master plan D11). */
.footer__privacy {
  color: var(--sand);
  transition: color 0.15s ease;
}

.footer__privacy:hover,
.footer__privacy:focus-visible {
  color: var(--paper);
}

.footer__privacy:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}
```

### B.8 `/privacy` (T4, new)

`app/privacy/CookieSettingsButton.jsx`:

```jsx
"use client";

import { openConsentSettings } from "../../lib/consent";

// Reopens the consent banner (master plan D11). SiteAnalytics on this page listens.
export default function CookieSettingsButton() {
  return (
    <button type="button" className="btn btn--paper" onClick={openConsentSettings}>
      Cookie settings
    </button>
  );
}
```

`app/privacy/page.jsx`:

```jsx
import CookieSettingsButton from "./CookieSettingsButton";
import ForestBackdrop from "../ForestBackdrop";
import SiteAnalytics from "../SiteAnalytics";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getAnalyticsConfig, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Privacy — Makiling Botanic Gardens",
  description:
    "How the Makiling Botanic Gardens website uses Google Analytics and Hotjar, the cookies they set, and your choices.",
};

// No Figma frame: the /faq theme (docs/analytics/A1-foundation-consent.md AD13). Facts about
// Google Analytics and Hotjar were checked on their help pages on 2026-12-07; the owner reviews
// this wording with MBG before it ships.
export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  const analytics = getAnalyticsConfig(settings);
  const enabled = Boolean(analytics.gaId || analytics.hotjarId);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contact_email)
    ? settings.contact_email
    : null;
  const contact = email ? (
    <a href={`mailto:${email}`}>{email}</a>
  ) : (
    <a href="/faq">the contact details on our FAQ page</a>
  );

  return (
    <div className="page privacy-page page--forest">
      <ForestBackdrop shade={0.69} src="/images/forest-full.webp" />
      <SiteAnalytics {...analytics} />
      <SiteNav active="/privacy" bookingUrl={settings.booking_url} />

      <header className="privacy-head">
        <div className="shell privacy-head__inner">
          <h1 className="privacy-head__title">Privacy</h1>
          <p className="privacy-head__lede">
            How this website uses Google Analytics and Hotjar, and the choices you have.
          </p>
          <p className="privacy-head__updated">Last updated: December 2026</p>
        </div>
      </header>

      <section className="privacy-body" aria-label="Privacy notice">
        <div className="shell">
          <article className="privacy-card">
            <section className="privacy-section" aria-labelledby="privacy-who">
              <h2 id="privacy-who">Who we are</h2>
              <p>
                This website is run by Makiling Botanic Gardens (MBG), University of the
                Philippines Los Baños, Los Baños, Laguna. For anything about your personal data,
                write to us at {contact}.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-what">
              <h2 id="privacy-what">What we collect, and why</h2>
              <p>
                We want to know which pages, places and plants interest visitors and whether the
                site works on their devices, so that we can improve it. We use two tools for
                this, and only if you choose Accept on the cookie banner.
              </p>
              <h3>Google Analytics (Google)</h3>
              <p>
                The pages you visit and how you arrived (for example from a search engine), what
                you do on the site (such as opening a plant profile or clicking Book Now),
                scrolling and clicks on links to other sites, your device type, browser, screen
                size and language, and your approximate location (city and country). Google uses
                your IP address to work out that location and then discards it; Google Analytics
                does not store IP addresses.
              </p>
              <h3>Hotjar (Hotjar, part of Contentsquare)</h3>
              <p>
                Recordings and heatmaps of how pages are used: clicks, taps, mouse movements and
                scrolling, with your device type, screen size, browser and country. Hotjar may
                reuse this data to develop and improve its own services.
              </p>
              <p>
                We do not use these tools to identify you, this site does not ask for your name
                or email address, and the data is not used for advertising: advertising features
                are switched off (the site tells Google so through its consent settings). Google and Hotjar may
                process the data outside the Philippines.
                Their own notices:{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                  Google Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://www.hotjar.com/legal/policies/privacy/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Hotjar Privacy Policy
                </a>
                .
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies">Cookies and similar storage</h2>
              <div className="privacy-table-wrap">
                <table className="privacy-table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Set by</th>
                      <th scope="col">Purpose</th>
                      <th scope="col">Kept for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>mbg_consent</code> (browser storage)</td>
                      <td>This website</td>
                      <td>Remembers your Accept or Decline. Holds no personal data.</td>
                      <td>12 months</td>
                    </tr>
                    <tr>
                      <td><code>_ga</code></td>
                      <td>Google Analytics</td>
                      <td>A random ID that tells visitors apart</td>
                      <td>2 years</td>
                    </tr>
                    <tr>
                      <td><code>_ga_&lt;ID&gt;</code></td>
                      <td>Google Analytics</td>
                      <td>Keeps track of the current visit</td>
                      <td>2 years</td>
                    </tr>
                    <tr>
                      <td><code>_hjSessionUser_&lt;ID&gt;</code></td>
                      <td>Hotjar</td>
                      <td>A random user ID for this site only</td>
                      <td>365 days</td>
                    </tr>
                    <tr>
                      <td><code>_hjSession_&lt;ID&gt;</code></td>
                      <td>Hotjar</td>
                      <td>Keeps track of the current visit</td>
                      <td>30 minutes, extended while you are active</td>
                    </tr>
                    <tr>
                      <td>Other <code>_hj…</code> cookies and storage</td>
                      <td>Hotjar</td>
                      <td>Short technical checks and screen size</td>
                      <td>The visit or less</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>Everything except <code>mbg_consent</code> is set only after you choose Accept.</p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-choice">
              <h2 id="privacy-choice">Your choice</h2>
              {enabled ? (
                <>
                  <p>
                    Nothing from Google or Hotjar loads until you choose Accept. If you choose
                    Decline, nothing loads and we remember your choice. You can change your mind
                    at any time; if you withdraw consent, we delete the Google Analytics and
                    Hotjar cookies in your browser and reload the page. We ask again after 12
                    months.
                  </p>
                  <div className="privacy-settings">
                    <CookieSettingsButton />
                  </div>
                </>
              ) : (
                <p>
                  Analytics is switched off on this website at the moment, so no analytics
                  cookies are set.
                </p>
              )}
            </section>

            <section className="privacy-section" aria-labelledby="privacy-keep">
              <h2 id="privacy-keep">How long the data is kept</h2>
              <p>
                Google Analytics keeps the data for 14 months, then deletes it automatically.
                Hotjar deletes recordings and heatmaps automatically, at most 365 days after they
                are captured.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-rights">
              <h2 id="privacy-rights">Your rights</h2>
              <p>
                Under the Data Privacy Act of 2012 (Republic Act No. 10173) you have the right to
                be informed, to object, to access the personal data we hold about you, to have it
                corrected, to have it erased or blocked, to data portability, to claim damages,
                and to file a complaint with the National Privacy Commission (
                <a href="https://privacy.gov.ph" target="_blank" rel="noreferrer">
                  privacy.gov.ph
                </a>
                ). The quickest way to stop collection is Decline or Cookie settings above. For
                any other request, write to {contact}.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-changes">
              <h2 id="privacy-changes">Changes to this notice</h2>
              <p>
                We post any change on this page with a new date. If we add another tool, the
                cookie banner asks you again.
              </p>
            </section>
          </article>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
```

## Appendix C — `node_modules/.cache/a1/a1.sh` (verbatim, T1)

Adapted from `docs/redesign/R2-species.md` Appendix E.

```bash
#!/usr/bin/env bash
# A1 test helper (docs/analytics/A1-foundation-consent.md, Appendix C). Not committed: it lives in
# node_modules/.cache/a1/. Every Bash tool call starts a new shell, so this script sets the
# whole environment itself; never rely on an `export` from an earlier call.
#
#   bash node_modules/.cache/a1/a1.sh <command> [args]
#
# Anyone (grunt or main):
#   serve                    stop :3001, npm run build, start next on 127.0.0.1:3001
#   stop                     stop the :3001 server this script started (by its process group)
#   requests                 tracking requests per public page, fresh browser (requests.mjs)
#   admin <png> <path>       sign in as the test admin; 1440 full-page shot of <path>
#   run <script.mjs> [args]  node node_modules/.cache/a1/<script.mjs> <base url> [args]
# Main session only (Docker, database writes, git worktrees):
#   db-up                    start a1-pg on 127.0.0.1:5433 unless running; migrate, seed
#   ids <ga|-> <hotjar|->    set ga_measurement_id / hotjar_site_id in a1-pg ('-' = blank)
#   compare <old> <new> <dir> <task> <name>=<route> ...
#                            scripts/evidence/compare.sh; FIGMA_CONFIG=<json> in front for figma
#   db-down                  stop a1-pg (started with --rm, so it is deleted)
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
H=node_modules/.cache/a1
DB=postgres://mbg:mbgpass@127.0.0.1:5433/mbg
BASE=http://127.0.0.1:3001
export DATABASE_URL=$DB          # overrides .env.local (Next never replaces a set variable)
export CHROMIUM=/usr/bin/chromium-browser
PLAYWRIGHT_MODULE=$(dirname "$(find ~/.npm/_npx -path '*/node_modules/playwright/package.json' 2>/dev/null | head -1)")
if [ ! -f "$PLAYWRIGHT_MODULE/package.json" ]; then
  echo "STOP: no Playwright in ~/.npm/_npx; run 'npx -y playwright --version' once, then retry"; exit 1
fi
export PLAYWRIGHT_MODULE

stop_server() {
  if [ -f "$H/server.pid" ]; then
    kill -- "-$(cat "$H/server.pid")" 2>/dev/null || true
    rm -f "$H/server.pid"
    sleep 1
  fi
  if ss -ltn 'sport = :3001' | grep -q LISTEN; then
    echo "STOP: something else listens on :3001; free it, then retry"; exit 1
  fi
}

cmd=${1:-}
shift || true
case "$cmd" in
  stop)
    stop_server
    ;;
  serve)
    stop_server
    if ! npm run build >"$H/build.log" 2>&1; then tail -40 "$H/build.log"; exit 1; fi
    echo "--- build OK; last 15 lines of $H/build.log ---"; tail -15 "$H/build.log"; echo "---"
    setsid npx next start -p 3001 -H 127.0.0.1 >"$H/serve.log" 2>&1 </dev/null &
    echo $! >"$H/server.pid"
    for _ in $(seq 60); do
      if curl -sf -o /dev/null "$BASE/"; then echo "serving $(git rev-parse --short HEAD)$(git diff --quiet HEAD || echo ' + uncommitted changes') on $BASE"; exit 0; fi
      sleep 1
    done
    echo "STOP: the server did not answer on $BASE/"; tail -20 "$H/serve.log"; exit 1
    ;;
  requests)
    node "$H/requests.mjs" "$BASE"
    ;;
  admin)
    node "$H/admin-shot.mjs" "$BASE" admin@example.test a1-test-pass "${1:?png}" "${2:?path}"
    ;;
  run)
    script=${1:?script}; shift
    node "$H/$script" "$BASE" "$@"
    ;;
  ids)
    ga=${1:?ga id or -} hj=${2:?hotjar id or -}
    [ "$ga" = "-" ] && ga=""
    [ "$hj" = "-" ] && hj=""
    if ! [[ "$ga" =~ ^(G-[A-Z0-9]+)?$ && "$hj" =~ ^[0-9]*$ ]]; then
      echo "STOP: ids must look like G-TEST12345 and 1234567 (or -)"; exit 1
    fi
    docker exec a1-pg psql -U mbg -d mbg -v ON_ERROR_STOP=1 -q -c \
      "insert into site_settings (key, value) values ('ga_measurement_id', '$ga'), ('hotjar_site_id', '$hj') on conflict (key) do update set value = excluded.value"
    docker exec a1-pg psql -U mbg -d mbg -Atc \
      "select key || '=' || value from site_settings where key in ('ga_measurement_id', 'hotjar_site_id') order by key"
    ;;
  compare)
    stop_server
    scripts/evidence/compare.sh "$@"
    ;;
  db-up)
    if ! docker ps --format '{{.Names}}' | grep -qx a1-pg; then
      docker run -d --rm --name a1-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass \
        -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine >/dev/null
    fi
    timeout 60 bash -c 'until docker exec a1-pg pg_isready -U mbg -q; do sleep 1; done'
    npm run -s db:migrate
    ADMIN_EMAIL=admin@example.test ADMIN_PASSWORD=a1-test-pass ADMIN_NAME="A1 test" npm run -s db:seed
    ;;
  db-down)
    docker stop a1-pg
    ;;
  *)
    sed -n 2,19p "$0"; exit 2
    ;;
esac
```

## Appendix D — `requests.mjs` and `admin-shot.mjs` (verbatim, T1)

`node_modules/.cache/a1/requests.mjs`:

```js
// A1: tracking requests per public page in a fresh browser (no stored consent). Not committed.
//   bash node_modules/.cache/a1/a1.sh requests
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const base = process.argv[2];
const TRACK = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|hotjar\.(com|io)|contentsquare\.net/;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let total = 0;
for (const route of ["/", "/about", "/map", "/species", "/faq", "/privacy"]) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const hits = [];
  page.on("request", (request) => {
    if (TRACK.test(request.url())) hits.push(request.url());
  });
  await context.route(TRACK, (r) => r.abort());
  const response = await page.goto(base + route, { waitUntil: "load" });
  await page.waitForTimeout(3000);
  const banner = await page.locator(".consent-banner").count();
  total += hits.length;
  console.log(`${route} status=${response.status()} banner=${banner ? "yes" : "no"} tracking=${hits.length}`);
  for (const url of hits) console.log(`  ${url}`);
  await context.close();
}
console.log(`total tracking requests: ${total}`);
await browser.close();
```

`node_modules/.cache/a1/admin-shot.mjs` (R2 Appendix J with the A1 names):

```js
// A1 admin shot: sign in as the test admin and save a 1440 full-page shot of one admin path.
// Not committed. Run it through a1.sh: bash node_modules/.cache/a1/a1.sh admin <png> <path>
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [base, email, password, png, path] = process.argv.slice(2);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${base}/admin/login`, { waitUntil: "networkidle" });
await page.fill('input[name="email"]', email);
await page.fill('input[name="password"]', password);
await Promise.all([page.waitForURL((u) => !u.pathname.startsWith("/admin/login")), page.click('button[type="submit"]')]);
await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
const labels = await page.$$eval(".admin-field__label", (s) => s.map((e) => e.textContent.trim()));
console.log(`${path} fields: ${labels.join(" | ")}`);
await page.screenshot({ path: png, fullPage: true });
console.log(`screenshot ${png}`);
await browser.close();
```

## Appendix E — `admin-flow.mjs` (spec, T2)

Written by the main session in T2; run as `a1.sh run admin-flow.mjs <validation.png> <help.png>`
(`process.argv[2]` = base URL). Launch and sign in exactly like `admin-shot.mjs`
(`admin@example.test` / `a1-test-pass`), viewport 1440×900, then open `/admin/settings`. Print
`PASS F<n> <what>` or `FAIL F<n> <what> (got <value>)` per row, then `<passed>/7 PASS`; exit 1 on
any failure. **Save** = click `form.admin-panel button[type="submit"]` and wait for
`.admin-toast__text`. **Reload** = `page.reload({ waitUntil: "networkidle" })`.

| # | Steps | Expect |
|---|---|---|
| F1 | Open | `h1.admin-title` = `Settings`; the admin nav link `a[href="/admin/settings"]` reads `Settings`; inputs `ga_measurement_id` and `hotjar_site_id` exist (values = what `a1.sh ids` set: `G-TEST12345`, `1234567`); `details.admin-help` is closed and its summary reads `How to get these IDs` |
| F2 | Fill `ga_measurement_id` = `g-abc1234`, `hotjar_site_id` = ` 1234567 `; save; reload | toast `Settings saved.`; values `G-ABC1234` and `1234567` |
| F3 | Fill `ga_measurement_id` = `UA-123`; save | `.field__error` under it = `Enter a Measurement ID like G-XXXXXXXXXX (letters and digits after G-).`; after reload still `G-ABC1234` |
| F4 | Fill `ga_measurement_id` = `<script>` and `hotjar_site_id` = `12ab`; save; screenshot full page to argv[3] | both errors; the Hotjar one = `Enter the Hotjar Site ID: digits only, like 1234567.`; after reload `G-ABC1234` / `1234567` |
| F5 | Open `details.admin-help`; screenshot full page to argv[4] | the three `h3` read `Google Analytics`, `Hotjar`, `Moving to new accounts` |
| F6 | Clear both; save; reload | toast `Settings saved.`; both empty |
| F7 | — | `contact_email` still `mcme.uplb@up.edu.ph` (the other settings survive every save) |

## Appendix F — `consent.mjs` (spec, T3; C7 rows added in T4)

Written by the main session. Run: `a1.sh run consent.mjs <mode> [args]`; `process.argv[2]` is the
base URL. Modes: `on` (IDs `G-TEST12345`/`1234567` set), `off` (both blank), `ga-only`
(`G-TEST12345` only), `shots <dir> <task>`, `privacy-shots <dir> <task>`. Print `PASS`/`FAIL`/`INFO`
per row with the row id, then a summary line; exit 1 on any `FAIL`.

**Helpers:** each row uses a **new browser context** (empty storage) at 1440×900 unless stated.
**Recorder:** `page.on("request")` keeps every URL matching the `TRACK` regex of `requests.mjs`.
**Routing (AD9):** `context.route(/hotjar\.(com|io)|contentsquare\.net/, …)` fulfils
`static.hotjar.com/c/hotjar-*.js` with status 200, `application/javascript`, body
`/* a1 stub */`, and aborts every other Hotjar/Contentsquare request; Google requests are not
routed. **Wait** = `waitUntil: "load"` plus 3 s. **Collect** = a request whose URL contains
`/g/collect` and `en=page_view`. **Pages** = `/`, `/about`, `/map`, `/species`, `/faq`, and
`/privacy` from T4 on (before T4 a 404 row prints `INFO /privacy not built yet`). Scroll with
`scrollTo({ top, behavior: "instant" })` (vault trap).

Mode `on`:

| Row | Steps | Expect |
|---|---|---|
| C2a | Open each page | `.consent-banner` visible; zero tracking requests |
| C2b | `/`: read the banner; press Tab once from a fresh load | `role="region"`, `aria-label="Cookie consent"`; text starts `We use Google Analytics and Hotjar to see how visitors use this site.`; link `Privacy` → `/privacy`; buttons `Accept`, `Decline`; the focused element is inside `.consent-banner` |
| C2c | `/`: computed styles of both buttons | equal `background-color`, `color`, `font-size`, `font-weight`, `padding`, `border-radius` |
| C3 | `/`: click Decline; wait; reload; wait | banner gone after the click; `localStorage.mbg_consent` has `choice: "declined"`, `v: 1`; zero tracking requests before and after the reload; no banner after the reload |
| C4a | `/`: click Accept; wait up to 10 s for a collect | banner gone; requests to `www.googletagmanager.com/gtag/js?id=G-TEST12345` and `static.hotjar.com/c/hotjar-1234567.js?sv=6`; at least one collect; in `window.dataLayer` the first entry whose `[0]` is `"consent"` has `[1] === "default"` and `[2]` = `{ analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }`, and its index is lower than that of the first entry whose `[0]` is `"config"`; `typeof window.hj === "function"` |
| C4b | Same context: click the nav link `Explore Map`; wait up to 10 s | a second collect whose URL contains `%2Fmap` → `PASS`; none → `INFO second page view needs the real property (AD10)` (never `FAIL`) |
| C4c | Same context: open `/` again (full load) | no banner; the gtag request is made without a click |
| C4d | New context; before load set `mbg_consent` to `{v:1, choice:"accepted", at:<366 days ago>}`, then open `/`; again with `{v:0, choice:"accepted", at:<now>}` | banner visible and zero tracking requests, both times |
| C6 | New context: sign in as `admin-shot.mjs` does; set `mbg_consent` = accepted (now) on the origin; open `/admin`, then `/admin/settings`; wait | no `.consent-banner`; zero tracking requests |
| C8 | Viewports 1440×900 and 390×844, `/map`, banner showing: (a) scroll `.explore-zoom` to the viewport's vertical centre, `elementFromPoint` at its centre; (b) the same for `.explore-legend`; (c) scroll to the end | (a) and (b) hit an element inside that control; (c) `footer.getBoundingClientRect().bottom <= banner.getBoundingClientRect().top + 1` |
| C7a (T4) | `/privacy`: click Accept, wait for a `_ga` cookie (up to 10 s; if gtag sets none on `127.0.0.1`, add `_ga` = `GA1.1.1.1` and `_ga_TEST12345` = `GS1.1.1` yourself and print `INFO gtag set no cookie`); add cookies `_hjSession_1234567` and `_hjSessionUser_1234567` (value `1`, the page's host, path `/`) and storage items `localStorage._hjUserAttributes`, `sessionStorage.hjViewportId`; click `Cookie settings` | banner visible; `document.activeElement` is `.consent-banner`; it contains `You chose Accept.` |
| C7b (T4) | Click Decline; wait for the reload (`waitForEvent("load")`); wait 3 s | no cookie name matches `/^_(ga\|hj)/`; no storage key matches `/^_?hj/`; `mbg_consent.choice` = `"declined"`; zero tracking requests after the reload |

Mode `off [<footer px>]`: **C1** every page: no `.consent-banner` element, zero tracking requests;
**C7c (T4)** `/privacy` has no `Cookie settings` button and shows `Analytics is switched off on this
website at the moment`; when `<footer px>` is given (the `footer height /:` value T3's `shots`
printed into `t3-consent.md`), the `.footer` on `/` at 1440 is that tall (print both; `PASS` when
equal). Before T4, C7c prints `INFO /privacy not built yet`.

Mode `ga-only`: **C5** `/`: banner text starts `We use Google Analytics to see how visitors use this
site.`; Accept → gtag request, no Hotjar request.

Mode `shots <dir> <task>`: banner showing, viewport (not full-page) shots
`<dir>/<task>-banner-home-1440.png`, `-home-390.png`, `-map-1440.png`, `-map-390.png` (`/map` scrolled
so the zoom pill is in view); print `footer height /: <px>` at 1440 (used by C7c).
Mode `privacy-shots <dir> <task>`: full-page shots of `/privacy` after Decline (no banner),
`<dir>/<task>-privacy-1440.png` and `-390.png`; print `horizontal scroll: none|<px>` for each width.

## Appendix G — Old | New | Figma configs

`docs/evidence/a1/t3/t3-figma.json` (format: `docs/evidence/r0/t5/t5-figma.json`; paths relative to
the config). One page entry per page, all alike; `home` in full:

```json
{
  "task": "t3",
  "title": "Consent banner (no Figma frame, D12)",
  "oldRef": "<T3 start commit>",
  "newRef": "<T3 code commit>",
  "pages": [
    {
      "name": "home",
      "old": "/",
      "new": "/",
      "label": "/ (Landing)",
      "figma": "figma-src/a1-figma-home.jpg",
      "figmaNode": "Landing Page 550:770",
      "regions": [
        {
          "title": "Cookie consent banner",
          "new": { "sel": ".consent-banner" },
          "oldText": "no banner; nothing loads.",
          "newText": "fixed bar, nav surface, Accept and Decline at equal weight, Privacy link; nothing loads before a choice.",
          "figmaText": "no frame (master plan D12): accepted deviation A1-2."
        }
      ]
    }
  ]
}
```

The other four entries: `about` (`/about`, `figma-src/a1-figma-about.jpg`, `About Us 550:772`), `map`
(`/map`, `a1-figma-map.jpg`, `Explore the Map 550:771`), `species` (`/species`,
`a1-figma-species.jpg`, `Species and Plants 550:773`), `faq` (`/faq`, `a1-figma-faq.jpg`,
`FAQ 550:774`), each with the same region.

`docs/evidence/a1/t4/t4-figma.json`: `"task": "t4"`, title `Footer: Privacy link (D11)`, one page
`home` (`/`, figma `../t3/figma-src/a1-figma-home.jpg`, `Landing Page 550:770`), one region:
`title` "© line with Privacy", `old` and `new` `{ "sel": ".footer__copy" }`, `figma`
`{ "rect": [93, 5350, 460, 80] }` (the brand text in the 480px footer at y 5073; check the box on
the JPEG and move it onto the © line if it misses: evidence only), `oldText` "© line only",
`newText` "© line + ' · Privacy' (sand, hover paper)", `figmaText` "© text 662:6314 only: accepted
deviation A1-1 (D11)".
