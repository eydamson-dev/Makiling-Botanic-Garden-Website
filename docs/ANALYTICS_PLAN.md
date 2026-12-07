# Analytics plan — Google Analytics 4

**Live** since 2026-12-08 (merge commit `5d57bbb`, PR #37). A1–A3 are done; what is left for the owner
and MBG is under *Open after launch* at the end.

Master plan, **approved by the owner 2026-12-07**. Three milestones (A1–A3), each planned in its own
session into `docs/analytics/` and built one session per task, on the parent branch
**`feat/analytics`**, which reaches `main` in one final PR. Start with **How to use this plan**.

## Goal

Measure how visitors use the public site (which pages, places and plants draw interest, whether
"Book Now" is used, whether the 3D map works on their device) with **GA4**, without tracking
anyone who has not agreed to it.

**Hotjar removed (owner, 2026-12-07, D16).** The approved plan also loaded Hotjar heatmaps and
recordings. The owner dropped it from the requirements before any A1 code was written; GA4 is
the only tool. The opt-in banner (D2) stays.

## How to use this plan (owner)

The work runs in three kinds of Claude Code session. Each starts fresh, so the files below carry
everything between sessions.

| Session | You type | It ends with |
|---|---|---|
| **Plan a milestone** | `/plan-milestone docs/ANALYTICS_PLAN.md A1` | a draft `docs/analytics/A1-<name>.md`, waiting for your approval |
| **Build one task** | the task's start prompt from that file's *Progress* table | the task committed, its row ticked, the vault Handoff updated |
| **Fix or merge** | "merge A1" (after you verified the PR), or what to change | a merged PR or a follow-up commit |

Branches:

```
main ──────────────────────────────────────────────────────●── final PR (merge commit)
  └─ feat/analytics (parent) ──●──────●──────●── live check ┘
        ├─ feat/analytics-a1 ──┘ squash
        ├─ feat/analytics-a2 ─────────┘ squash
        └─ feat/analytics-a3 ────────────────┘ squash
```

Step by step:

1. **Plan the milestone.** Open a new session on an up-to-date `feat/analytics` and type
   `/plan-milestone docs/ANALYTICS_PLAN.md A1` (later `A2`, `A3`). The session reads this plan and
   the code (grunt does the searching), asks you its open questions, writes the detailed plan on
   the milestone branch (cut from `origin/feat/analytics`), checks it against the skill's quality
   gate and stops.
2. **Review the detailed plan.** Read `docs/analytics/A1-<name>.md`. Ask for changes in the same
   session until it is right, then say **"approved"**. It commits the plan, pushes, opens a
   **draft PR into `feat/analytics`**, sets the milestone's row below to *In progress* and stops.
3. **Build task by task.** For each row of the detailed plan's *Progress* table, in order:
   open a **new session**, switch to the row's model and effort (`/model`), paste the row's
   start prompt. The session reads only what the task's **Read:** line names, does the work
   (grunt does the mechanical parts), commits, ticks the row, updates the vault Handoff and stops.
   Check its summary before you close it; if something is wrong, say so in that session.
4. **Verify the PR.** The last task's session marks the PR ready, with test steps and evidence
   (screenshots inline). Follow the test steps yourself.
5. **Merge the milestone.** Tell a session "merge A1" (or squash-merge on GitHub). It
   **squash-merges into `feat/analytics`**, never `main`; nothing reaches production yet.
6. **Next milestone.** Back to step 1 with `A2`. Its planning session sets A1's row to *Merged*.
7. **Live check (A3).** A3 checks the real test property from a local production build (D21)
   and production right after the final merge; there is no Coolify preview.
8. **Final PR.** A3's last task opens the PR **`feat/analytics` → `main`** with the test steps
   and the evidence of all three milestones. You verify it and say "merge analytics to main":
   it is merged with a **merge commit**, which deploys to production. Then MBG swaps in its own
   ID (S0).

A session that runs out of context mid-task: open a new one with the same start prompt plus
"continue; the last commit is <hash>". Never start the next task until the current row is ticked.

### Rules every session follows

- **Branches and PRs:** the parent branch is **`feat/analytics`**, cut from `main` at `7f3ccb3`.
  Each milestone branches from the latest `origin/feat/analytics` as `feat/analytics-a<n>`; its
  PR targets **`feat/analytics`** and is **squash-merged**. Keep the parent current by merging
  `main` into it (never rebase) whenever `main` moves. The parent reaches `main` in **one final PR
  merged with a merge commit** (A3). Never merge without the owner's word in that session; never
  force-push.
- **Coolify:** A3 does not change Coolify's branch (D21). `npm run deploy` refuses on a
  non-`main` branch (vault Trap).
- **Detailed plans** go in `docs/analytics/A<n>-<name>.md`, in the R2 format
  (`docs/redesign/R2-species.md`): every task has **Model**, **Read:**, Files, numbered Steps
  (grunt batches marked), Done when, Evidence and Commit; the *Progress* table has a Done
  column, the model per task and a start prompt per task. Aim for a few hundred lines; put
  exact copy (banner text, admin instructions, privacy draft) in the plan, not in the session.
- **Grunt** (`.claude/agents/grunt.md`) does the mechanical work in every session: searches,
  label collection, reading configs and scripts, installs, builds, network captures,
  screenshots, evidence files. The main session keeps design decisions, code that needs
  judgment and reviews.
- **Models (defaults; the detailed plan sets each task):** A1 Opus 5.5 · high; A2 Sonnet 5.5 ·
  medium; A3 Sonnet 5.5 · medium.
- **Evidence** goes in `docs/evidence/a<n>/t<k>/`, file names starting with the task, as
  `AGENTS.md` → *Git workflow* describes.
- **`file:line` references** in a detailed plan are taken at its base commit; a task session
  re-checks them before editing.
- **Changes to this master plan** (a decision, the scope of a milestone) are made by the
  planning session that needs them, recorded with the date and reason, and committed with its
  detailed plan.

## Progress

Status key: Not started · Planning · In progress · In PR #n · Merged · Live.

| # | Milestone | Scope | Branch | Detailed plan | Default model | Status | PR |
|---|---|---|---|---|---|---|---|
| A1 | Foundation & consent | S1, S2, S4 | `feat/analytics-a1` | [A1-foundation-consent.md](analytics/A1-foundation-consent.md) | Opus 5.5 · high | Merged (squash `a05189b`) | [#34](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/34) |
| A2 | Events & privacy dialog | S3, S6 | `feat/analytics-a2` | [A2-events.md](analytics/A2-events.md) | Sonnet 5.5 · medium | Merged (squash `c73b34c`) | [#35](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/35) |
| A3 | Ship & hand-over | S5 | `feat/analytics-a3` | [A3-ship.md](analytics/A3-ship.md) | Sonnet 5.5 · medium | Merged (squash `5e6ab5f`) | [#36](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/36) |
| Final | `feat/analytics` → `main` | A1–A3 | `feat/analytics` | — | (A3's last task) | Live (merge commit `5d57bbb`) | [#37](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/37) |

## Milestones

### A1 — Foundation & consent

Settings and admin instructions (S1), loader and consent banner (S2), `/privacy` and the footer
link (S4). Grouped because the banner links to `/privacy` and must not ship without it.

- [x] `ga_measurement_id` setting, validated, with set-up instructions on the admin page
- [x] `SiteAnalytics` + `ConsentBanner` on the six public pages; nothing loads before Accept, after Decline or on `/admin`
- [x] `/privacy` page with "Cookie settings"; footer "Privacy" link
- [x] Verification checks 1–4 and 6–8; ~~owner has reviewed the privacy wording~~ superseded: the notice became a dialog in A2 (D17); reviewed in A2's PR
- [x] Footer `figma-fidelity` audit; footer deviation (D11) recorded

### A2 — Events & privacy dialog

All events in the *Events* table (S3) and the privacy dialog (S6).

- [x] `lib/analytics.js` `track()`; every event wired at its hook point
- [x] Verification check 5; the `?plant=` page-view outcome recorded in this plan
- [x] Privacy dialog from the banner, Cookie settings pill, `/privacy` → `/`, footer back to Figma (D17, D18)
- [x] No markup change from the events: pixel diff AE 0 (D19)
- [x] Footer `figma-fidelity` audit; A1-1/A1-3 withdrawn, A2-1 recorded

### A3 — Ship & hand-over

Verification with the owner's test ID on the real property (local build, D21), performance, docs, the final PR and
the hand-over (S5).

- [x] Verification check 10 on the owner's test property from a local production build (D21); production smoke check right after the final merge
- [x] Verification check 9 (LCP)
- [x] GA4 property: event-scoped custom dimensions for the event parameters; key events `book_now_click`, `plant_view`, `contact_click` (A2 AD11)
- [x] `AGENTS.md`, `README.md`, `docs/HANDOFF.md` describe analytics
- [x] Hand-over: GA4 set-up steps (custom dimensions, key events) in Admin → Settings, and `docs/analytics/MBG-handover.md` (D23)
- [x] Final PR `feat/analytics` → `main` with all milestones' evidence; after the owner's merge (merge commit): test ID set on production, this plan set to *Live*

## Decisions (owner, 2026-12-07)

| # | Decision | Chosen | Rejected and why |
|---|---|---|---|
| D1 | How GA4 loads | **Direct gtag** via `@next/third-parties/google` `<GoogleAnalytics>` | Google Tag Manager: tags could change without code review; another tool to run |
| D2 | Consent | **Opt-in banner**: nothing from Google loads until the visitor clicks Accept (kept after D16) | Consent Mode "advanced" cookieless pings (little modelled data at this traffic); GA4 for everyone on legitimate interest; notice only ("by visiting you agree"): consent under RA 10173 / NPC guidance is an explicit act, and EU visitors need prior consent |
| D3 | Privacy notice (replaced by D17, 2026-12-07) | **New `/privacy` page**, linked from the footer and the banner | A section on `/faq` |
| D4 | Where the ID lives | **Admin → Settings** (`site_settings` key), editable by MBG staff, with set-up instructions on the page | Coolify env vars |
| D14 | Workflow | Master plan → `/plan-milestone` session per milestone → one session per task | — |
| D15 | Branching (owner, 2026-12-07, replaces "PRs into `main`") | Parent branch **`feat/analytics`**; milestone PRs **squash-merged** into it; A3 checks a **Coolify preview** of the parent; one final PR to `main` with a **merge commit** (preview step replaced by D21, 2026-12-08) | Milestone PRs straight into `main`; checking live only after the final merge |
| D16 | Tools (owner, 2026-12-07, replaces "GA4 + Hotjar") | **GA4 only.** Removed before any code: the `hotjar_site_id` setting, the Hotjar loader, D13 (events sent to Hotjar), Hotjar in the banner, `/privacy`, cookie cleanup and checks | Keeping Hotjar heatmaps and recordings: the owner dropped them from the requirements |
| D17 | Privacy notice (owner, 2026-12-07, replaces D3) | A **small dialog** (native `<dialog>`, `showModal()`), opened by the banner's "Privacy" button; `/privacy` is removed and 308-redirects to `/` | Keeping the `/privacy` page |
| D18 | Reopening the choice (owner, 2026-12-07, replaces D11) | **No footer link.** After Accept or Decline, a small **Cookie settings** pill fixed at the bottom left reopens the banner, whose "Privacy" opens the dialog | The footer link and the button on `/privacy` |
| D19 | Event wiring (owner, 2026-12-07) | Events add **no markup** to existing pages: `track()` in existing handlers and effects; one capture-phase listener in `SiteAnalytics` for contact clicks; evidence is a pixel diff (AE 0) at 1440 and 390 | Editing page files or the footer and `/faq` markup |
| D20 | History page views (owner, 2026-12-07) | GA4 *page changes based on browser history events* stays **on**: `?plant=` and `?area=` changes are page views; A3 check 10 confirms | Switching it off, which also loses client-navigation page views |
| D21 | Live check (owner, 2026-12-08, replaces D15's preview) | **No Coolify preview.** Check 10 runs on a local production build with the owner's test ID `G-TN5F4R95YQ` (real requests, Realtime, history page views); production gets a smoke run right after the final merge | The preview: production would serve the branch for 30–60 minutes; the owner did not want to wait |
| D22 | GA4 console (owner, 2026-12-08) | Done in the **owner's Brave over CDP** (chrome-devtools MCP, `.mcp.json`) | The owner clicking through plan steps |
| D23 | Hand-over (owner, 2026-12-08) | GA4 report set-up steps in **Admin → Settings** (*How to get this ID*) plus `docs/analytics/MBG-handover.md` | A repo note only; a shareable doc only |

Design decisions taken while planning (the owner can overrule any of these in review):

- **D5 No ID, no banner.** If the GA4 ID is blank, nothing renders: no banner, no scripts.
  Clearing the ID in the admin switches tracking off for everyone immediately (pages are
  `force-dynamic`).
- **D6 The ID is validated twice.** Once on save (admin error message) and again before it is
  rendered into a script tag, so a bad row in the database cannot inject markup.
  GA4: `^G-[A-Z0-9]{4,15}$` (input is upper-cased).
- **D7 Mounted per public page, not in the root layout.** `<SiteAnalytics>` sits next to
  `<SiteNav>` on `/`, `/about`, `/map`, `/species`, `/faq`, `/privacy`. The root layout also wraps
  `/admin/*` and statically built routes; mounting per page keeps admin traffic and admin forms
  out of GA4 by construction.
- **D8 Consent is stored in `localStorage`** (`mbg_consent` = `{ v: 1, choice, at }`), not a
  cookie: the server never needs it. The banner asks again after 12 months, or when `v` is
  bumped (for example when a new tool is added).
- **D9 Consent Mode v2 defaults are still set** before gtag loads: `analytics_storage: granted`
  (only reached after Accept), `ad_storage`, `ad_user_data`, `ad_personalization`: **denied**
  always. The site runs no ads; Google signals stays off in the GA4 admin.
- **D10 Withdrawing consent** (Decline after an earlier Accept) sends a consent update,
  deletes the `_ga*` cookies for the domain and reloads the page, so no script stays
  in memory.
- **D11 (replaced by D18, 2026-12-07) "Cookie settings" lives on `/privacy`** (a button that reopens the banner), not in the
  footer. The footer gets one link, "Privacy", in the brand block, on the © line after a middle
  dot (owner, 2026-12-07: a line of its own makes the footer ≈26px taller on every page). That is the
  only change to a Figma-designed component; record it as an accepted deviation (the RESULT
  footer dropped Privacy/Terms in R0).
- **D12 The banner has no Figma frame and must match the site's theme.** A non-modal bar fixed
  to the bottom of the page: the site's colour tokens (deep green surface, cream text), Inter
  body, ITC Flora only if a heading is used, the site's button styles (a `nav__cta`-like pill),
  the same radius and spacing scale. **Accept** and **Decline** at equal weight (no nudging) and
  a "Privacy" link. Copy: *We use Google Analytics to see how visitors use this site.* (owner,
  2026-12-07: this sentence only; D16 removed "and Hotjar")
  `role="region"`, `aria-label="Cookie consent"`, keyboard reachable, no focus trap. Checked at
  1440 and 390; on `/map` it must not block the zoom pill or the legend.
- **D13** (removed by D16; it sent key events to Hotjar.)

Owner answers (2026-12-07): the owner creates a **test** GA4 property; after the
production deploy MBG creates its own and swaps the ID using the admin instructions. The
owner reviews the `/privacy` wording before A1 merges. No Figma frame for the banner (D12).

## Current state (inventory, 2026-12-07, base `4957291`)

- No analytics, consent, CSP or `next/script` anywhere. No `NEXT_PUBLIC_*` variables.
- `site_settings` is a key/value table (`db/migrations.mjs:55`). Keys come from
  `DEFAULT_SETTINGS` (`db/content-defaults.mjs:2239`); `lib/content.js:4` derives `SETTING_KEYS`
  from it; `scripts/seed.mjs:37` inserts missing keys only. **Adding a key needs no migration.**
- Admin settings: `app/admin/settings/page.jsx` → `app/admin/SettingsForm.jsx` (flat `FIELDS`
  list, one panel) → `saveSettingsAction` (`app/admin/actions.js:74`, trims, 300-char limit,
  `booking_url` must start with `http(s)://`).
- All five public pages are `force-dynamic` and already call `getSiteSettings()`.
- `SiteNav` is a client component; `SiteFooter` is a server component with hard-coded contact
  links (`app/SiteFooter.jsx:13-23`).
- **`booking_url` is blank in production**, so "Book Now" currently opens `/faq` in the same tab.
- `@next/third-parties` 16.5.0 accepts Next 16 / React 19 (peer ranges checked).

## Scope items

Milestones group these; each detailed plan breaks its items into numbered tasks (T1, T2 …).

| Item | What | Files | Milestone |
|---|---|---|---|
| **S0** (owner) | **Testing:** test GA4 property on the owner's account (web stream for `makilingbotanicgardens.com`, enhanced measurement on, data retention 14 months, Google signals off). **Hand-over:** MBG creates its own and replaces the ID in Admin → Settings. Data under the test ID stays in the owner's account. | none | before A3 |
| **S1** | Settings: `ga_measurement_id` in `DEFAULT_SETTINGS` (blank); validation and error message in `saveSettingsAction`; an "Analytics" group in `SettingsForm` with a hint ("Tracking starts only after a visitor accepts the cookie banner. Leave it blank to switch it off."); `getAnalyticsConfig(settings)` in `lib/content.js` that returns only a valid ID. **Set-up instructions** in a collapsible "How to get this ID": GA4 (property, web data stream, Measurement ID `G-…`, recommended settings), hand-over (create your own property, paste the new ID, Save; old data stays in the old property). Each step checked against the live console. | `db/content-defaults.mjs`, `app/admin/SettingsForm.jsx`, `app/admin/actions.js`, `lib/content.js` | A1 |
| **S2** | Loader and consent: `npm i @next/third-parties`; `app/SiteAnalytics.jsx` (client: reads consent, sets Consent Mode defaults, renders `<GoogleAnalytics>` after Accept); `app/ConsentBanner.jsx`; `lib/consent.js` (read, write, withdraw, cookie cleanup); banner styles in `app/globals.css`; mounted on the public pages. | new files + the public `page.jsx` files | A1 |
| **S3** | Events: `lib/analytics.js` and the hook points in the *Events* table. | `lib/analytics.js`, `SiteAnalytics` (contact listener), `SiteNav`, `FaqAccordion`, `GardenMap`, `MapExplorer`, `SpeciesBrowser`, `ModelViewer`, `PlantPreview`, `PlantDetails` | A2 |
| **S4** | Replaced by S6 (2026-12-07). Built in A1: `/privacy`: `app/privacy/page.jsx` on the `/faq` skeleton (`ForestBackdrop`, `SiteNav`, `.shell`, `SiteFooter`, static `metadata`, `force-dynamic` because it reads the contact email from settings). Sections: who we are; what GA4 collects; cookies (names, purpose, lifetime); only with consent; retention; rights under RA 10173 and how to use them; contact. "Cookie settings" button (D11). Footer "Privacy" link. | `app/privacy/page.jsx`, `app/SiteFooter.jsx`, `app/pages.css` | A1 |
| **S5** | Production check with test IDs; LCP before/after; docs (`AGENTS.md` admin/settings line and a short analytics section, `README.md`, `docs/HANDOFF.md`); hand-over note. | docs | A3 |
| **S6** | Privacy dialog: `app/PrivacyDialog.jsx` from the banner; Cookie settings pill; `/privacy` 308 → `/`; footer © line back to the design. | as the T1 files in [A2-events.md](analytics/A2-events.md) → *Files* | A2 |

## Events

`lib/analytics.js` exports `track(name, params)`. It is a no-op until gtag exists (no consent,
no ID, admin, server), and never throws. Parameter values are trimmed to GA4's 100-character
limit. GA4 enhanced measurement adds page views (including client-side navigation), scrolls
and outbound clicks without code.

| Event | Fired from | Params | GA4 |
|---|---|---|---|
| `book_now_click` | `SiteNav.jsx:59-72` | `destination`: `external` \| `faq` | **key event** |
| `map_place_select` | marker tap/keyboard, `GardenMap.jsx:85-92` (not hover) | `place_number`, `place_name` | |
| `plant_view` | fired whenever the pop-up shows a plant (open, Previous/Next, `/species?plant=`) | `plant_id`, `plant_name`, `source`: `map` \| `species` | key event |
| `model_view` | `ModelViewer.jsx` `onReady` | `plant_id`, `surface`: `map_preview` \| `plant_popup` | |
| `model_error` | `ModelViewer.jsx` error boundary | `plant_id`, `surface`: `map_preview` \| `plant_popup` | |
| `map_3d_unavailable` | `GardenMap.jsx:65` (no WebGL2), `:216` (scene error) | `reason`: `no_webgl2` \| `scene_error` | |
| `search` (GA4 standard) | species search, 1 s after typing stops, non-empty | `search_term` | |
| `species_filter` | `selectArea` (`SpeciesBrowser.jsx:130`) | `area` (the area's label) | |
| `species_sort` | sort select (`SpeciesBrowser.jsx:225`) | `sort` | |
| `faq_open` | `FaqAccordion.jsx:19` (opening only) | `question` (text; questions have no id) | |
| `contact_click` | footer and `/faq` contact links, via one listener in `SiteAnalytics` | `method`: `phone` \| `facebook` \| `email` | key event |

**Outcome (A2, owner 2026-12-07, D20):** history page views stay on; each pop-up or filter change
is a page view with its `?plant=`/`?area=` path; `plant_view` is the key event. Confirmed by A3
check 10 on the real property (2026-12-08).

## Verification

There is no test suite; `npm run build` plus browser checks are the gate. Grunt drives Playwright
against a throwaway seeded database with a placeholder ID (`G-TEST12345`) and records
every request to `googletagmanager.com` and `google-analytics.com`.

1. ID blank → no banner, no Cookie settings pill, zero tracking requests on every public page.
2. ID set, first visit → banner visible, zero tracking requests.
3. Decline → banner gone, zero requests, still gone after reload.
4. Accept → gtag loads; `page_view` sent; navigating `/` → `/map` sends another (the
   second page view needs the property's enhanced-measurement history setting, which a
   placeholder ID lacks: A1 records it as INFO if it is missing, and check 10 confirms it).
   A1 outcome: C4b `INFO` (deferred to check 10); the first page view and C4a, C4c, C4d `PASS`.
5. Each event in the table fires once per action with the expected params.
6. `/admin` and `/admin/settings` (logged in, consent accepted) → zero tracking requests.
7. Cookie settings pill → Decline → `_ga*` cookies gone, no further requests.
8. Admin: `g-abc1234` upper-cases and saves (A1 AD11: `G-ABC` fails D6's `{4,15}`); `UA-123` and `<script>` are rejected inline.
9. LCP on `/` and `/map` (3 runs each, before vs after Accept) does not regress beyond noise.
10. With the owner's test ID `G-TN5F4R95YQ` on a local production build (D21): GA4 Realtime shows
    the visit and every event; the cookies match the privacy dialog (A3 AD6); the client-side page
    view of check 4 arrives. After the final merge, a smoke run on production.

**Results (A3):** check 9 passed (`docs/evidence/a3/t2/t2-lcp-compare.md`). Check 10 passed on the local
build (`docs/evidence/a3/t2/`) and on production after the merge (`docs/evidence/a3/t6/`).

## Evidence

`docs/evidence/a<n>/t<k>/`, file names starting with the task (per `AGENTS.md`). Each detailed
plan names its files; at least:

- A1: two-panel old/new `/admin/settings`; validation error shot; banner at 1440 and 390 on `/`
  and `/map`; request logs for checks 1–4, 6–8 (`*-requests-compare.md`); `/privacy` at 1440
  and 390; footer three-panel Old | New | Figma for `/` (`FIGMA_CONFIG`, the change boxed).
- A2: event logs (`*-events.md`); pixel diffs; dialog and pill shots; footer Old \| New \| Figma for `/`.
- A3: LCP table (`*-lcp-compare.md`); GA4 Realtime screenshots; property set-up record and
  screenshots; admin help compare.

## Risks and notes

- **Ad blockers** stop GA4 for some visitors, so the numbers undercount. Nothing breaks: the
  page never waits for it.
- **Privacy copy is reviewed by the owner** before A1 merges. The draft states facts about
  GA4; it is not legal advice.
- ~~**Footer change departs from the RESULT design** (one "Privacy" link).~~ Withdrawn in A2: the
  link is gone and the footer matches the design again (D18).
- **`book_now_click` means "booking intent" only once `booking_url` is set**; until then it
  measures clicks that land on `/faq`. At launch (2026-12-08) production has a booking form URL set.
- Staff browsing the public site are counted once they accept. Optional later: a GA4 internal
  traffic filter by IP.

## Open after launch

Nothing here blocks the site; each needs the owner or MBG.

- [ ] **MBG's own property (S0).** Production sends to the test property `G-TN5F4R95YQ` in the owner's
      account. MBG follows `docs/analytics/MBG-handover.md`; data already collected is not moved.
- [ ] **Privacy dialog wording** confirmed with MBG, and whether it should name a Data Protection
      Officer (asked in PRs #34 and #35).
- [ ] **Custom dimensions in reports:** they fill 24–48 hours after registration (2026-12-08); check
      once that reports show them.
- Optional: a GA4 internal-traffic filter so staff visits are not counted.
