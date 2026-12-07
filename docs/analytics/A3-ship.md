# A3 — Ship & hand-over (detailed plan)

Status: **live** since 2026-12-08 (plan approved by the owner 2026-12-08).

## Header

- **Delivers** (master plan `docs/ANALYTICS_PLAN.md`, scope S5): the owner's test GA4 property set
  up for reports (12 custom dimensions, 3 key events, the settings the privacy dialog promises);
  verification check 10 on the **real property** from a local production build (D21) and check 9
  (LCP); the GA4 hand-over steps in Admin → Settings and a hand-over note for MBG; `AGENTS.md`,
  `README.md`, `docs/HANDOFF.md`; the A3 PR, the final PR `feat/analytics` → `main`, and after
  the owner's merge the production smoke check and *Live*.
- **Dependencies:** A1 (PR #34, squash `a05189b`) and A2 (PR #35, squash `c73b34c`), both
  **merged** into `feat/analytics`. The owner's test property exists: Measurement ID
  **`G-TN5F4R95YQ`** (owner, 2026-12-08). The owner's Brave runs with CDP on `127.0.0.1:9222`
  (checked 2026-12-08).
- **Branch:** `feat/analytics-a3`, cut from `origin/feat/analytics` at **`c73b34c`**. **PR target:**
  `feat/analytics` (squash-merged). The final PR is `feat/analytics` → `main` (merge commit).
- **Base commit for every `file:line`:** `c73b34c`. The planning session checked every path and
  line on 2026-12-08.
- **Read first (build sessions):** `AGENTS.md`; the vault project note's Traps and Handoff; from this
  file *How to follow this plan*, *Quick reference* and *Progress*; then **only your task's Read:
  line**. Never read this whole file.

## How to follow this plan (build session rules)

1. **One session per task, in order, T1 → T6.** Open a new session per task on the model its
   *Progress* row gives and paste that row's start prompt. A task ends when every **Done when** box
   is ticked and its row reads `[x]`; then the session stops. T5 and T6 start only on the owner's
   word ("merge A3", "merge analytics to main"), which their start prompts carry.
2. **Code and copy in the appendices are verbatim.** Test scripts are specs: every name, value and
   string in a spec is binding. **If a case is not covered, stop and ask the owner.**
3. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) runs the batches marked **Grunt**:
   `a1.sh serve/stop/run/admin`, `mkdir`, `magick`, `ls`, read-only `git status`/`git log`. **Main
   only:** git state changes, `gh`, Docker (`a1.sh db-up`, `ids`, `db-down`, `psql`), the Brave
   session (chrome-devtools MCP), writing code and spec-written scripts, judging results. Start
   every grunt prompt with: *"A3 analytics build (docs/analytics/A3-ship.md). The app under test runs
   on 127.0.0.1:3001 and the test database `a1-pg` on 127.0.0.1:5433, on purpose; the main session
   started the database. Run only what this prompt says, one command at a time, from the repo root,
   and return every output in full and unedited (the 200-word report limit does not apply). Do not
   run git commands that change state."* Write every command in full in the prompt.
4. **Line numbers are hints; quoted text is the anchor.** Find the quoted text before each edit; if
   it is not there, stop and ask.
5. **Every local test command goes through `node_modules/.cache/a1/a1.sh`** (A1 plan Appendix C,
   plus this plan's Appendix E). Never run `npm run dev`; never use :3000 or Postgres :5432; never
   stop a server with `pkill -f` (vault trap).
6. **The owner's Brave is the owner's real Google account.** Use only the chrome-devtools MCP
   (`mcp__chrome-devtools__*`), only `analytics.google.com`, only in a tab you open with `new_page`
   and close with `close_page`; never touch other tabs. Before any change, confirm the property's
   web stream shows `G-TN5F4R95YQ`. Never delete anything in GA4. Screenshots are **element
   screenshots** of the named card or table only (no account name, email or other property
   visible); look at each one before saving it into `docs/evidence/`.
7. **Commits (main only):** Conventional Commits with the subjects given and **no `Co-Authored-By`
   or other AI attribution line** (owner preference); PR bodies carry none either. Docs-only commits
   end with `[skip deploy]`. Run `git status --short` before each commit and stage files by name
   (never `git add -A`; `.claude/settings.json` is the owner's untracked file: leave it). T1–T3 end
   with a **done commit** `docs(analytics): A3 T<k> done [skip deploy]` (evidence folder plus this
   file: Progress row `[x]`, the code commit's short hash or `—`, a one-line Outcome, the task's
   **Done when** boxes ticked). Do not push before T4.
8. **Test script bugs.** `live.mjs` and `lcp.mjs` are written from specs, so a `FAIL` can be a bug in
   the script. Fix the script, never the expectation, and note it in the Outcome.

## Quick reference

**Helper:** `bash node_modules/.cache/a1/a1.sh <command>` (A1 plan Appendix C; `prod` added in T2,
Appendix E), from the repo root.

| Command | Who | What it does |
|---|---|---|
| `db-up` | **main** | Start `a1-pg` (127.0.0.1:5433) unless running, migrate, seed (admin `admin@example.test` / `a1-test-pass`) |
| `ids <ga\|->` | **main** | Write `ga_measurement_id` (`-` = blank). A3 uses the real test ID `G-TN5F4R95YQ` |
| `db-down` | **main** | Stop `a1-pg` (T4, last step) |
| `serve` / `stop` | grunt | Build and start / stop `next start` on 127.0.0.1:3001 |
| `admin <png> <path>` | grunt | Sign in as the test admin; 1440 full-page shot of `<path>` |
| `run <script.mjs> [args]` | grunt or main | `node node_modules/.cache/a1/<script.mjs> http://127.0.0.1:3001 [args]` |
| `prod <script.mjs> [args]` | main | The same against `https://makilingbotanicgardens.com` (T6 only) |

**GA4 console (main, Brave over CDP):** property with web stream `G-TN5F4R95YQ`. Admin paths
(Google help pages, read 2026-12-08): *Admin → Data collection and modification → Data streams*;
*Admin → Data display → Custom definitions* (tab *Custom dimensions*, button *Create custom
dimension*); *Admin → Data display → Events* (*Create event*, toggle *Mark as key event*, *Don't set a default key event value*, *Create with code*; or the
star next to an event under *Recent events*); *Reports → Realtime*.

**Stop and report to the owner** when: Brave's CDP or the chrome-devtools tools are missing; GA4
asks to sign in; no property shows `G-TN5F4R95YQ`; `serve` prints `STOP` or the build fails; a check
prints `FAIL` that is not a script bug (rule 8); LCP fails Appendix D's rule; `git status --short`
shows a file the task does not list; the deploy in T6 fails.

## Progress

`[x]` done · `[ ]` not done. Evidence: `docs/evidence/a3/t<k>/`.

| Done | Task | Model (main session) | Code commit | Outcome |
|---|---|---|---|---|
| [x] | T1 GA4 property set-up in the owner's Brave | Sonnet 5.5 · high | — | Property `makilingbotanicgardens-dev` (567720726): event retention 2 → 14 months; enhanced measurement, history page views on and signals off already; 12 dimensions (`method` accepted, no AD2) and 3 key events created by name (no AD3 fallback). B.1/Quick reference copy fixed: *Create custom dimension* (singular); the event dialog pre-selects a US$ 1 default value and *Create without code*, so B.1 now adds *Don't set a default key event value* and *Create with code* |
| [x] | T2 Check 10 on the real property (local build), check 9 LCP | Sonnet 5.5 · high | — | live L1–L4 7 PASS (`?plant=` and `?area=` **are** page views, so no AD7 rewrite; `_ga`/`_ga_TN5F4R95YQ` 399 days), events 38 PASS, consent 22 PASS (C4b PASS). Realtime first showed nothing: GA4's bot filter drops Playwright's `HeadlessChrome` user agent although `/g/collect` answers 204. Owner chose a fix: `live.mjs`/`events.mjs` take an opt-in `UA` env var (normal Chrome UA) and were re-run; Realtime then listed `page_view` + all 11 events and the 3 key events. LCP PASS: `/` off 1284, banner 1096, accepted 1096 (limit 1512); `/map` off 5196, banner 5348, accepted 5632 (limit 5816) |
| [x] | T3 Admin hand-over steps, MBG note, docs | Sonnet 5.5 · medium | `90cc79f` | Appendix B applied verbatim (no AD2/AD3 variant); build and admin flow 7/7 PASS. Script fix: `admin-flow.mjs` F5 now expects the three help headings (B.1 adds one). Order fix: the flow ends with a blank ID, so the ID was set again before `privacy.mjs shots` (6 PASS before and after) |
| [x] | T4 A3 PR ready | Sonnet 5.5 · medium | — | consent 22 PASS, privacy 15 PASS, 0 tracking requests before Accept; PR #36 ready, base `feat/analytics`; evidence in release `pr-36-evidence` (the dialog compare is in the PR body too) |
| [x] | T5 Merge A3; final PR `feat/analytics` → `main` | Sonnet 5.5 · medium | — | #36 squash-merged as `5e6ab5f`; `main` had not moved (`7f3ccb3`); build OK (exit code checked); final PR #37 |
| [x] | T6 Merge to `main`; production check; *Live* | Sonnet 5.5 · medium | — | #37 merged as `5d57bbb`, deploy green. ID entered by Claude in the owner's signed-in Brave (owner's choice in this session, replaces AD9's step). Smoke S1–S3 PASS; Realtime shows production `page_view`. The first Realtime window still held T2's local runs, so the smoke ran again at 02:02 for a production-only window. Docs PR merged on the owner's word (replaces *Do not merge*) |

**Start prompts.** The next task is the first row that is not `[x]`.

**T1 — Sonnet 5.5, high**
```text
Do A3 T1 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T1's Read line, use grunt for the steps marked Grunt, and stop after T1's done commit.
```
**T2 — Sonnet 5.5, high**
```text
Do A3 T2 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T2's Read line, use grunt for the steps marked Grunt, and stop after T2's done commit.
```
**T3 — Sonnet 5.5, medium**
```text
Do A3 T3 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T3's Read line, use grunt for the steps marked Grunt, and stop after T3's done commit.
```
**T4 — Sonnet 5.5, medium**
```text
Do A3 T4 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T4's Read line, use grunt for the steps marked Grunt, and stop when T4 says the PR is ready.
```
**T5 — Sonnet 5.5, medium** (only after you verified the A3 PR)
```text
The owner says: merge A3. Do A3 T5 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T5's Read line, and stop when the final PR is open.
```
**T6 — Sonnet 5.5, medium** (only after you verified the final PR)
```text
The owner says: merge analytics to main. Do A3 T6 from docs/analytics/A3-ship.md. Follow "How to follow this plan", read only T6's Read line, and stop when T6 says so.
```

## Decisions

The master plan's D1–D20 apply unless a row below replaces one. A3 adds D21–D23 (*After
approval*, AM.3).

**Asked on 2026-12-08 (owner answers):**

| # | Question | Owner's answer (2026-12-08) |
|---|---|---|
| Q1 | Who does the GA4 console work (custom dimensions, key events, Realtime)? | **"Claude via my Brave (CDP)"** (D22) |
| Q2 | The Coolify preview puts `feat/analytics` on production for 30–60 minutes; OK? | **"Can we simulate the test? I created my own account, here is the id G-TN5F4R95YQ. I don't want to wait that long just to test."** → no preview; check 10 runs on a local production build with the real ID (D21) |
| Q3 | Is the test property (S0) ready? | **"I already have the id G-TN5F4R95YQ."** T1 checks and sets its settings (Appendix A.3) |
| Q4 | Where do MBG's hand-over steps live? | **Admin page + repo note** (D23) |
| Q5 | The dialog says `_ga` lasts "2 years"; Chromium keeps it 400 days at most. Keep or change? | **"up to 2 years"** (AD6) |

**New master-plan decisions (owner, 2026-12-08):**

| # | Decision | Replaces |
|---|---|---|
| D21 | **No Coolify preview.** Check 10 runs on a local production build (`a1.sh serve`) with the owner's real test ID `G-TN5F4R95YQ`: the requests are real, so GA4 Realtime shows them, and the property's enhanced-measurement config makes the history page views testable. Production is checked by a smoke run right after the final merge (T6) | D15's preview step; the master plan's A3 item 1 and its preview note |
| D22 | GA4 console work runs in the **owner's Brave over CDP** through the chrome-devtools MCP (rule 6) | — |
| D23 | MBG's hand-over: the steps for custom dimensions and key events go into Admin → Settings → *How to get this ID* (the page MBG uses to swap the ID), plus a short note `docs/analytics/MBG-handover.md` that the owner forwards | — |

**Planning decisions (reasons given; the owner may overrule them in review):**

| # | Decision | Reason |
|---|---|---|
| AD1 | Custom dimensions: the 12 rows of Appendix A.1. `search_term` is **not** registered | GA4's predefined *Search term* dimension is filled from `search_term` on the `search` event (GA4 dimensions page, read 2026-12-08) |
| AD2 | `method` is registered as *Contact method*. If GA4 refuses it because `method` is a predefined parameter (an error in the create form), T1 skips it, records the message, and Appendix A.1/B.1 drop that row (reports then use the predefined *Method* dimension) | Predefined *Method* exists for `sign_up`/`login`/`share`; whether it fills for a custom event is not documented |
| AD3 | Key events are created **by name** before they arrive (*+ Create event* → name → *Mark as key event* → *Create*; counting *Once per event*). If the create dialog cannot make an event without a page_view rule (it offers only *Create without code* conditions), T1 cancels and T2 marks the three with the star under *Recent events* after its runs; Appendix B.1's copy then names the star path | Help page 13128484 (read 2026-12-08) documents both; the create dialog's exact options were not seen |
| AD4 | DebugView is **not** used; check 10 reads *Realtime* | DebugView needs `debug_mode` in code or Tag Assistant; Realtime shows the last 30 minutes' event names without it |
| AD5 | Check 9 runs locally in three states (ID blank = no analytics, D5; banner showing; accepted), 3 runs each on `/` and `/map`, Chromium with 4× CPU and Lighthouse's slow-4G network (Appendix D). Pass: median ≤ off median × 1.10 + 100 ms | "Before vs after Accept" needs a baseline without analytics; ID blank renders nothing, so no second build is needed |
| AD6 | Cookie check: `_ga` and `_ga_TN5F4R95YQ` must exist with a lifetime over 390 days. The dialog's "2 years" becomes **"up to 2 years"** (owner, 2026-12-08, Q5; T3, Appendix B.5) | GA asks for 2 years; Chromium caps cookies at 400 days, so a 2-year expiry cannot be observed in Chromium |
| AD7 | If `?plant=` produces no page view on the real property, check 10 records it as `INFO` and T2 rewrites the master plan's *Events* outcome with what was seen (D20 is about keeping the setting on, not about the result) | The outcome is a fact to record, not a defect |
| AD8 | `chrome-devtools-mcp` is added to `.mcp.json` **pinned to 1.15.0** (npm, 2026-12-08) in the plan commit, so T1's new session loads it | MCP servers load at session start; a pin keeps T1/T2/T6 on the same tool |
| AD9 | After the final merge, the owner enters `G-TN5F4R95YQ` in production's Admin → Settings, then T6 runs the smoke check | It also tests the production admin login with real credentials (an open vault item) |
| AD10 | The "Live" docs update after the final merge goes on a branch `docs/analytics-live` with its own PR into `main` (owner merges) | `main` takes changes only through PRs (as PR #32 did after the redesign) |

## Scope and exclusions

**In:** S5; the GA4 property work the master plan moved to A3 (A2 AD11); checks 9 and 10; the final
PR and *Live*. **Out:** a Coolify preview (D21); DebugView (AD4); a GA4 internal-traffic filter
(master plan *Risks*, later); MBG's own property (MBG does it from the hand-over); any change to a
public page, the banner or the pill; any dialog change beyond AD6's two words; GA4 data API or reports beyond Realtime.

## Design source

| Part | Figma | Rule |
|---|---|---|
| Admin → Settings help (`app/admin/SettingsForm.jsx`) | **none** (admin pages are out of the Figma audit, `AGENTS.md`) | Existing `.admin-help` styles; one CSS selector added so a `<ul>` looks like the `<ol>` (Appendix B.2) |
| Privacy dialog (`app/PrivacyDialog.jsx`) | **none** (master plan D17) | Text only: "2 years" → "up to 2 years" (AD6); styles unchanged |
| Public pages, banner, pill | unchanged | No change; no `figma-fidelity` run is needed because no Figma-designed page or component changes |

No intended deviations; `docs/REDESIGN_PLAN.md` is not edited.

## Routes and redirects

None.

## Data, migrations and seed

None. Local `a1-pg` gets `ga_measurement_id = G-TN5F4R95YQ` (`a1.sh ids`); production gets it from
the owner in T6 (AD9). No new `site_settings` key.

## New dependencies and assets

- `chrome-devtools-mcp@1.15.0` via `npx` in `.mcp.json` (AD8; the owner chose the Brave route, Q1,
  2026-12-08). No npm package in `package.json`, no asset, no new service.

## Files

| File | Task | Change |
|---|---|---|
| `.mcp.json` | plan commit | `chrome-devtools` server (After approval, AM.0) |
| `node_modules/.cache/a1/live.mjs`, `lcp.mjs` (new, not committed) | T2 | Appendices C, D |
| `node_modules/.cache/a1/a1.sh` (not committed) | T2 | `prod` command (Appendix E) |
| `app/admin/SettingsForm.jsx` | T3 | Appendix B.1 |
| `app/pages.css` | T3 | Appendix B.2 |
| `app/PrivacyDialog.jsx` | T3 | Appendix B.5 (AD6) |
| `docs/analytics/MBG-handover.md` (new) | T3 | Appendix B.3 |
| `AGENTS.md`, `README.md`, `docs/HANDOFF.md` | T3 (T6: `docs/HANDOFF.md`) | Appendix B.4 |
| `docs/ANALYTICS_PLAN.md`, this file | every task | Progress, checklist, outcomes |

## Facts the edits rely on (at `c73b34c`)

- `app/admin/SettingsForm.jsx:20-21` comment `// docs/analytics/A1-foundation-consent.md (S1).
  Instructions checked against Google` / `// Analytics' help pages on 2026-12-07.`; the `<details
  className="admin-help">` `:73-116`: steps 1–5 in one `<ol>` `:77-107` (step 5 = data retention and
  Google signals, `:99-106`), then `<h3>Moving to a new account</h3>` `:109` and its `<p>` `:110-115`.
- `app/pages.css:2611` `.admin-help ol {` (`margin: 0; padding-left: 20px;`); `:2616` `.admin-help
  li + li`; no `ul` rule.
- `lib/content.js:8` `GA_ID_PATTERN = /^G-[A-Z0-9]{4,15}$/` (`G-TN5F4R95YQ` passes); `a1.sh ids`
  accepts `^(G-[A-Z0-9]+)?$`.
- Event parameters sent (A2): `destination`, `place_number`, `place_name`, `plant_id`, `plant_name`,
  `source`, `surface`, `reason`, `search_term`, `area`, `sort`, `question`, `method`
  (`grep -rn 'track(' app`, 13 call sites).
- `app/PrivacyDialog.jsx:62-71` lists `mbg_consent` (browser storage, 12 months) and `_ga`,
  `_ga_<ID>` (2 years); `:76` "Google Analytics keeps the data for 14 months".
- On `127.0.0.1` gtag sets `_ga` and `_ga_<ID>` (A1 `t4-consent.md` C7a; A2 `t1-privacy.md` P5).
- `consent.mjs on` row C4b printed `INFO second page view needs the real property` in A1/A2.
- `AGENTS.md:55` `` `/admin/settings` (contact/hours + the **booking form URL** that drives every "Book Now" CTA) ``;
  the *Booking (M2)* bullet `:68-70` ends `and falls back to `/faq` when unset. See `docs/REBRAND_PLAN.md`.`
- `README.md:84-85` `` - `/admin/settings` — contact/hours and the **booking form URL** that every "Book Now" CTA `` /
  `  opens (external, in a new tab).`
- `docs/HANDOFF.md`: *Snapshot* `:29`, its *Public surface* bullet `:38-40`; *Completed milestones*
  `:116`, first entry `:118`; *Known issues* `:632`.
- Coolify app `h8nc00illlc0twufjfgve7cn`: `git_branch` `main`, running:healthy (CLI 1.8.0, 2026-12-08).
  `.github/workflows/deploy.yml` deploys on a push to `main` unless the head commit says
  `[skip deploy]` or only docs changed.
- `origin/main` is at `7f3ccb3`, an ancestor of `feat/analytics` (2026-12-08). The only `db/` change on
  `feat/analytics` is the `ga_measurement_id: ""` default (no migration).
- Release assets `pr-34-evidence` and `pr-35-evidence` hold A1's and A2's images.

## Test environment

`a1-pg` is gone (stopped with `--rm` in A2 T4). T2 runs `db-up` and `ids G-TN5F4R95YQ`; T3 runs
`db-up` again only if `docker ps` does not list `a1-pg`. If `node_modules/.cache/a1/a1.sh` is
missing, stop and ask (A1/A2's scripts would need rebuilding from their plans).

## Tasks

### T1 — GA4 property set-up in the owner's Brave

**Model:** Sonnet 5.5, high; grunt for one batch.

**Read:** *Decisions*; rule 6; *Quick reference* (GA4 console); Appendix A; this task; vault
`Tools/Instructions/Browser-Automation.md` and `Tools/MCP/chrome-devtools.md`.

**Grunt:** "A3 T1 files" (step 7). **Main:** everything in Brave, the record, git.

**Files:** `docs/evidence/a3/t1/` (new), this file (and Appendix A/B.1 copy if step 6 applies).

**Steps:**

1. **(main)** `curl -s -m 2 http://127.0.0.1:9222/json/version` names a browser, and the
   `mcp__chrome-devtools__*` tools exist. Otherwise stop: the owner starts Brave with
   `--remote-debugging-port=9222` and approves the project MCP server, then starts this task again.
2. **(main)** `new_page` `https://analytics.google.com/`. Sign-in page → stop and ask the owner to sign
   in. Open *Admin → Data collection and modification → Data streams*; find the web stream whose
   Measurement ID is `G-TN5F4R95YQ` (when the selected property shows another ID, switch property with the property picker). Record in
   `docs/evidence/a3/t1/t1-ga4-settings.md`: property name, property number, stream URL, date.
3. **(main) Settings (Appendix A.3).** For each row: read the value, write `before`, change it to the
   target when different, write `after` and the UI's exact label.
4. **(main) Custom dimensions.** *Admin → Data display → Custom definitions → Custom dimensions →
   Create custom dimensions*, once per row of Appendix A.1 (name, Scope *Event*, description, event
   parameter, *Save*). A row whose parameter already has a dimension: skip and note it. `method`:
   AD2. Element screenshot of the dimensions table → `t1-ga4-dimensions.png`.
5. **(main) Key events (Appendix A.2, AD3).** *Admin → Data display → Events → + Create event*. Element
   screenshot of the *Key events* tab → `t1-ga4-key-events.png` (skip the shot when AD3's fallback
   applies, and write `key events: deferred to T2 (AD3)` in `t1-ga4-settings.md`).
6. **(main) Copy check.** Compare every label you clicked with Appendix B.1's copy. A label that
   differs: correct it in Appendix B.1 (and Appendix A) in this file and list each change in the
   Outcome. `close_page` the tab.
7. **Grunt — "A3 T1 files":** `ls -l docs/evidence/a3/t1/`;
   `magick identify docs/evidence/a3/t1/*.png`; `git status --short`.
8. **(main)** Done commit (rule 7), code commit `—`.

**Test plan:** the settings record shows every Appendix A.3 target as `after`; the dimensions table
lists the Appendix A.1 rows (AD2 noted); the key events tab lists the three names (or AD3's deferral
is recorded); no screenshot shows an account name, email or another property.

**Done when:**
- [x] `t1-ga4-settings.md` complete; settings at their targets.
- [x] 12 (or 11, AD2) custom dimensions and 3 key events (or AD3's deferral) exist.

**Evidence:** `t1-ga4-settings.md`, `t1-ga4-dimensions.png`, `t1-ga4-key-events.png` (no page
changes, so no compare image).

**Commit:** `docs(analytics): A3 T1 done [skip deploy]`.

### T2 — Check 10 on the real property (local build), check 9 LCP

**Model:** Sonnet 5.5, high; grunt for three batches.

**Read:** *Quick reference*; *Decisions*; rule 6; Appendices C, D, E; this task;
`node_modules/.cache/a1/consent.mjs` (helpers to reuse: browser launch, recorder, `TRACK`);
`docs/ANALYTICS_PLAN.md` → *Events* (the outcome paragraph) and *Verification*.

**Grunt:** "A3 T2 run", "A3 T2 LCP off", "A3 T2 LCP on". **Main:** Docker, the scripts, Brave, judging.

**Files:** `node_modules/.cache/a1/live.mjs`, `lcp.mjs`, `a1.sh`, `consent.mjs` (not committed);
`docs/evidence/a3/t2/` (new); this file; `docs/ANALYTICS_PLAN.md` (only under AD7).

**Steps:**

1. **(main)** `bash node_modules/.cache/a1/a1.sh db-up`; `bash node_modules/.cache/a1/a1.sh ids G-TN5F4R95YQ`.
2. **(main)** Write `live.mjs` (Appendix C) and `lcp.mjs` (Appendix D); edit `a1.sh` (Appendix E);
   in `consent.mjs:14` change `const GTAG = "www.googletagmanager.com/gtag/js?id=G-TEST12345";` to
   ``const GTAG = `www.googletagmanager.com/gtag/js?id=${process.env.GA_ID || "G-TEST12345"}`;``.
3. **Grunt — "A3 T2 run":** `mkdir -p docs/evidence/a3/t2`; `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run live.mjs on | tee docs/evidence/a3/t2/t2-live.md`;
   `bash node_modules/.cache/a1/a1.sh run events.mjs on | tee docs/evidence/a3/t2/t2-events.md`;
   `GA_ID=G-TN5F4R95YQ bash node_modules/.cache/a1/a1.sh run consent.mjs on | tee docs/evidence/a3/t2/t2-consent.md`.
   Expect: `live.mjs` L1–L4 `PASS` (L3 may be `INFO`, AD7); `events.mjs` 38 `PASS`; `consent.mjs`
   C4b now **`PASS`** (the history page view on the real property).
4. **(main) Realtime, within 30 minutes of step 3.** In Brave (rule 6): `new_page`, *Reports →
   Realtime* of the property. Element screenshot of the card *Event count by Event name*; page
   through it until every name has been seen (one shot per page: `t2-ga4-realtime.png`,
   `t2-ga4-realtime-2.png` …). **Pass:** the card shows `page_view` and the 11 event names of the
   master plan's *Events* table. If T1 deferred key events (AD3), mark `book_now_click`,
   `plant_view`, `contact_click` with the star under *Admin → Data display → Events → Recent events*
   and take `t2-ga4-key-events.png` of the *Key events* tab. `close_page`.
5. **(main)** AD7: when L3 printed `INFO`, replace the master plan's *Events* outcome paragraph with
   "**Outcome (A3 check 10, 2026-12-<dd>):** history page views stay on; filter changes (`?area=`)
   <are|are not> page views; opening a plant (`?plant=`) is **not** a page view on the real property;
   `plant_view` is the measure of plant interest." (fill `<are|are not>` from L3's `area` line).
6. **(main)** `bash node_modules/.cache/a1/a1.sh ids -`.
   **Grunt — "A3 T2 LCP off":** `bash node_modules/.cache/a1/a1.sh run lcp.mjs off | tee docs/evidence/a3/t2/t2-lcp-off.txt`.
7. **(main)** `bash node_modules/.cache/a1/a1.sh ids G-TN5F4R95YQ`.
   **Grunt — "A3 T2 LCP on":** `bash node_modules/.cache/a1/a1.sh run lcp.mjs banner | tee docs/evidence/a3/t2/t2-lcp-banner.txt`;
   `bash node_modules/.cache/a1/a1.sh run lcp.mjs accepted | tee docs/evidence/a3/t2/t2-lcp-accepted.txt`.
8. **(main)** Write `docs/evidence/a3/t2/t2-lcp-compare.md` (Appendix D.2 format) and judge by D.3.
9. **(main)** Done commit (rule 7; add `docs/ANALYTICS_PLAN.md` when step 5 ran), code commit `—`.

**Test plan:** L1–L4, 38 events, C4b `PASS`; Realtime lists all 12 names; LCP within D.3's rule
on both pages in both states.

**Done when:**
- [x] `t2-live.md`, `t2-events.md`, `t2-consent.md` as expected; Realtime shots saved.
- [x] `t2-lcp-compare.md` written, every row `PASS`.

**Evidence:** `t2-live.md`, `t2-events.md`, `t2-consent.md`, `t2-ga4-realtime*.png`,
`t2-lcp-*.txt`, `t2-lcp-compare.md` (no page changes: command output, per `AGENTS.md`).

**Commit:** `docs(analytics): A3 T2 done [skip deploy]`.

### T3 — Admin hand-over steps, MBG note, docs

**Model:** Sonnet 5.5, medium; grunt for two batches.

**Read:** Appendices A.1, A.2, B; *Decisions* (AD6); this task; `node_modules/.cache/a1/admin-flow.mjs` (its arguments
and what it saves).

**Grunt:** "A3 T3 before", "A3 T3 after". **Main:** edits, `ids`, git.

**Files:** `app/admin/SettingsForm.jsx`, `app/pages.css`, `app/PrivacyDialog.jsx`, `docs/analytics/MBG-handover.md` (new),
`AGENTS.md`, `README.md`, `docs/HANDOFF.md`, `docs/evidence/a3/t3/` (new), this file.

**Steps:**

1. **(main)** `docker ps` lists `a1-pg`, else `a1.sh db-up`; then `a1.sh ids G-TEST12345` (`admin-flow.mjs:59-60`
   expects that value). **Grunt — "A3 T3 before":**
   `mkdir -p docs/evidence/a3/t3`; `bash node_modules/.cache/a1/a1.sh serve`;
   `bash node_modules/.cache/a1/a1.sh run admin-flow.mjs docs/evidence/a3/t3/t3-before-validation-1440.png docs/evidence/a3/t3/t3-before-help-1440.png`.
   `bash node_modules/.cache/a1/a1.sh run privacy.mjs shots docs/evidence/a3/t3 t3-before`.
   Then **(main)** `a1.sh ids G-TN5F4R95YQ` (admin-flow saves test values).
2. **(main)** Edit `SettingsForm.jsx` (B.1), `pages.css` (B.2) and `PrivacyDialog.jsx` (B.5). Read T1's and T2's Outcomes first: if
   key events were deferred (AD3), use B.1's fallback `<li>`; if `method` was skipped (AD2), drop its
   line. Then `a1.sh ids G-TEST12345` again.
3. **Grunt — "A3 T3 after":** `bash node_modules/.cache/a1/a1.sh serve` (build tail);
   `bash node_modules/.cache/a1/a1.sh run admin-flow.mjs docs/evidence/a3/t3/t3-after-validation-1440.png docs/evidence/a3/t3/t3-after-help-1440.png | tee docs/evidence/a3/t3/t3-admin-flow.md`;
   `magick docs/evidence/a3/t3/t3-before-help-1440.png docs/evidence/a3/t3/t3-after-help-1440.png -background '#ffffff' -gravity north +append -resize 2880x\> -quality 82 docs/evidence/a3/t3/t3-admin-help-compare.jpg`;
   `bash node_modules/.cache/a1/a1.sh run privacy.mjs shots docs/evidence/a3/t3 t3-after`;
   `magick docs/evidence/a3/t3/t3-before-dialog-1440.png docs/evidence/a3/t3/t3-after-dialog-1440.png -background '#ffffff' -gravity north +append -resize 2880x\> -quality 82 docs/evidence/a3/t3/t3-dialog-compare.jpg`;
   `rm docs/evidence/a3/t3/t3-before-validation-1440.png docs/evidence/a3/t3/t3-after-validation-1440.png`;
   `ls docs/evidence/a3/t3/` (keep `t3-*-dialog-*` and `t3-dialog-compare.jpg`; delete the other `privacy.mjs` shots, `t3-before-pill-*`/`t3-after-pill-*`).
   Then **(main)** `a1.sh ids G-TN5F4R95YQ`.
4. **(main)** Look at `t3-dialog-compare.jpg`: only the cookie line reads "up to 2 years". Look at the help compare: the new step 6, the *Reports* section with both lists, the
   updated *Moving* paragraph; nothing else changed. `t3-admin-flow.md` passes as in A1.
5. **(main)** Commit code: `feat(analytics): GA4 report set-up steps in Admin → Settings; cookie lifetime "up to 2 years"`.
6. **(main)** Write `docs/analytics/MBG-handover.md` (B.3) and the docs edits (B.4). Commit
   `docs(analytics): analytics in AGENTS, README, HANDOFF and the MBG hand-over [skip deploy]`.
7. **(main)** Done commit (rule 7) with the code commit's hash.

**Test plan:** build passes; admin flow as in A1; the help panel reads as Appendix B.1 at 1440.

**Done when:**
- [x] `t3-admin-help-compare.jpg` shows only the B.1 changes; admin flow passes.
- [x] Hand-over note and the three docs edited as B.3/B.4.

**Evidence:** `t3-admin-help-compare.jpg` (Old | New; admin has no Figma design), `t3-dialog-compare.jpg`
(Old | New; the dialog has no Figma frame), `t3-before-dialog-*.png`, `t3-after-dialog-*.png`,
`t3-before-help-1440.png`, `t3-after-help-1440.png`, `t3-admin-flow.md`.

**Commits:** the two above, then `docs(analytics): A3 T3 done [skip deploy]`.

### T4 — A3 PR ready

**Model:** Sonnet 5.5, medium; grunt for one batch.

**Read:** *Decisions*; *Risks*; *Traceability*; *After approval* (PR number); this task;
`docs/ANALYTICS_PLAN.md` (*Progress*, *Milestones → A3*, *Verification*).

**Grunt:** "A3 T4 check". **Main:** docs, git, `gh`, `db-down`, the vault.

**Files:** `docs/ANALYTICS_PLAN.md`, this file.

**Steps:**

0. **(main)** `docker ps` lists `a1-pg`, else `a1.sh db-up`; `a1.sh ids G-TN5F4R95YQ`.
1. **Grunt — "A3 T4 check":** `bash node_modules/.cache/a1/a1.sh serve` (build tail);
   `GA_ID=G-TN5F4R95YQ bash node_modules/.cache/a1/a1.sh run consent.mjs on`; `bash node_modules/.cache/a1/a1.sh run privacy.mjs on`;
   `bash node_modules/.cache/a1/a1.sh requests`; `ls -l docs/evidence/a3/*/`.
2. **(main)** `docs/ANALYTICS_PLAN.md` → *Milestones → A3*: tick items 1–5 (item 6 is ticked in T6).
   Commit `docs(analytics): A3 checklist [skip deploy]`.
3. **(main) Publish.** `<n>` = the draft PR from approval: **#36**. Write
   `node_modules/.cache/a1/a3-pr-body.md`: `## What and why` (D21–D23, AD1–AD6 one line each);
   `## Test steps` (Admin → Settings → *How to get this ID* reads as the plan; in GA4, *Custom
   definitions* and *Key events* list Appendix A.1/A.2; `npm run build && npm start` with a seeded
   database and `G-TN5F4R95YQ`: Accept on `/`, open *Realtime*, see your visit and events);
   `## Test evidence` (build tail, `t2-live.md`, the events/consent summaries, `t2-lcp-compare.md`
   table, `t1-ga4-settings.md`; images inline: `t3-admin-help-compare.jpg`,
   `t1-ga4-dimensions.png`, `t1-ga4-key-events.png`, `t2-ga4-realtime.png`);
   `## Production` (no migration, no new setting; nothing reaches `main` until the final PR).
   `git push -u origin feat/analytics-a3`;
   `gh release create pr-<n>-evidence docs/evidence/a3/*/*.png docs/evidence/a3/*/*.jpg --prerelease --target feat/analytics-a3 --title "PR #<n> evidence (A3)" --notes "Screenshots for PR #<n>."`;
   `gh pr edit <n> --title "feat(analytics): A3 ship and hand-over" --body-file node_modules/.cache/a1/a3-pr-body.md`;
   `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName` (expect `false`, `feat/analytics`).
4. **(main)** T4 row `[x]`, Status "in PR #<n>", master plan A3 row `In PR #<n>`; commit
   `docs(analytics): A3 PR ready [skip deploy]`; `git push`.
5. **(main)** `a1.sh stop`; `a1.sh db-down`; vault Handoff (PR link; next: the owner verifies and
   starts T5 with "merge A3").

**Test plan:** build passes; `consent.mjs` all `PASS` (C4b now `PASS`), `privacy.mjs` 15 `PASS`, zero
tracking requests before Accept; PR images render inline.

**Done when:**
- [x] `gh pr view`: `isDraft: false`, base `feat/analytics`; images render inline.

**Evidence:** none new. **Commits:** the two above.

### T5 — Merge A3; final PR `feat/analytics` → `main`

**Model:** Sonnet 5.5, medium; grunt for one batch.

**Read:** *Decisions* (D21); *Risks*; this task; `docs/ANALYTICS_PLAN.md` (*Goal*, *Decisions*,
*Verification*, *Progress*); the bodies of PRs #34, #35 and the A3 PR (`gh pr view <n> --json body`).

**Grunt:** "A3 T5 build". **Main:** merges, git, `gh`.

**Files:** `docs/ANALYTICS_PLAN.md`, this file (on `feat/analytics`); `node_modules/.cache/a1/final-pr-body.md`
(not committed).

**Steps:**

1. **(main)** Confirm the start prompt says "merge A3". `gh pr merge <A3 PR> --squash`
   (subject `feat(analytics): A3 ship and hand-over (#<n>)`); `git fetch --prune`;
   `git switch feat/analytics && git pull --ff-only`.
2. **(main)** `git merge-base --is-ancestor origin/main HEAD`. Exit 0 → go on. Exit 1 (`main` moved)
   → `git merge origin/main` (no rebase; a conflict → stop and ask), then step 3, then `git push`.
3. **Grunt — "A3 T5 build":** `npm run build 2>&1 | tail -15`; `git log --oneline -5`.
4. **(main)** Write `node_modules/.cache/a1/final-pr-body.md`: `## What and why` (the *Goal* in two
   sentences; D1, D2, D5–D10, D16–D23 one line each); `## Milestones` (A1 #34, A2 #35, A3 #<n>, one
   line each); `## Test steps` (on production after the merge: Admin → Settings shows the Analytics
   group; enter `G-TN5F4R95YQ`, Save; `/` in a private window shows the banner; Accept; Cookie
   settings pill; Privacy dialog; GA4 Realtime shows the visit; Decline removes `_ga*` cookies);
   `## Test evidence` (images inline from the release assets `pr-34-evidence`, `pr-35-evidence`,
   `pr-<n>-evidence`: A1 `t2-admin-settings-compare.jpg`, `t3-banner-home-1440.png`,
   `t3-banner-map-390.png`; A2 `t1-dialog-1440.png`, `t1-pill-home-1440.png`,
   `t4-home-figma.jpg`; A3 `t3-admin-help-compare.jpg`, `t2-ga4-realtime.png`; the check results
   1–10 as a table); `## Deploy` (merge commit → push-to-deploy; no migration; after deploy the
   owner enters the ID; MBG swaps it later, `docs/analytics/MBG-handover.md`).
5. **(main)** `gh pr create --base main --head feat/analytics --title "feat(analytics): GA4 analytics with opt-in consent (A1–A3)" --body-file node_modules/.cache/a1/final-pr-body.md`.
   Master plan *Progress*: A3 row `Merged (squash <hash>)`, Final row `In PR #<m>`; this file's T5
   row; commit `docs(analytics): final PR open [skip deploy]` on `feat/analytics`; `git push`.
6. **(main)** Vault Handoff (final PR link; next: the owner verifies and starts T6). Stop.

**Test plan:** the build on `feat/analytics` passes; `gh pr view <m> --json baseRefName,mergeable`
shows `main` and `MERGEABLE`; the images render.

**Done when:** [x] A3 squash-merged; [x] final PR open, base `main`, images inline.

**Evidence:** none new. **Commit:** `docs(analytics): final PR open [skip deploy]`.

### T6 — Merge to `main`; production check; *Live*

**Model:** Sonnet 5.5, medium.

**Read:** *Decisions* (AD9, AD10); rule 6; Appendix C (mode `smoke`); this task; `AGENTS.md` →
*Deployment*.

**Grunt:** none (every step is a single command or needs Brave). **Main:** all.

**Files:** on `docs/analytics-live`: `docs/ANALYTICS_PLAN.md`, this file, `docs/HANDOFF.md`,
`docs/evidence/a3/t6/` (new).

**Steps:**

1. **(main)** Confirm the start prompt says "merge analytics to main".
   `gh pr merge <m> --merge` (merge commit, default subject). `gh run list --workflow deploy.yml -L 1`,
   then `gh run watch <id> --exit-status`. A failure → stop and report (production keeps the old
   container). `coolify app get h8nc00illlc0twufjfgve7cn --format json` shows `"git_branch":"main"`.
2. **(main)** Ask the owner to sign in to `https://makilingbotanicgardens.com/admin/settings`, enter
   `G-TN5F4R95YQ` in *Google Analytics Measurement ID* and click Save (AD9); wait for "done".
3. **(main)** `bash node_modules/.cache/a1/a1.sh prod live.mjs smoke | tee docs/evidence/a3/t6/t6-prod-smoke.md`
   (`mkdir -p` first). Expect S1–S3 `PASS`.
4. **(main)** Brave (rule 6): *Realtime*, element shot of *Event count by Event name* →
   `docs/evidence/a3/t6/t6-ga4-realtime-prod.png` (shows `page_view` from the smoke run).
5. **(main)** `git switch -c docs/analytics-live origin/main`. `docs/ANALYTICS_PLAN.md`: status line
   under the title "**Live** since <date> (merge commit `<hash>`, PR #<m>)"; A3 item 6 ticked;
   *Progress* Final row `Live`; this file: T6 row `[x]`, Status `**live**`. `docs/HANDOFF.md`: the
   *Completed milestones* entry (B.4) "(<date>, PR #<m>, merged `<hash>`)" and *Snapshot* "Last
   updated". Commit `docs(analytics): analytics live on production [skip deploy]` with the evidence
   folder; `git push -u origin docs/analytics-live`; `gh pr create --base main --title "docs(analytics): analytics live" --body "Marks analytics live after PR #<m>: master plan, A3 plan, HANDOFF."` → `<k>`;
   `gh release create pr-<k>-evidence docs/evidence/a3/t6/*.png --prerelease --target docs/analytics-live --title "PR #<k> evidence" --notes "Production check."`;
   `gh pr edit <k> --body` with the same sentence, the `t6-prod-smoke.md` lines and the Realtime image inline. Do not merge.
6. **(main)** Vault: Handoff (live; next: MBG swaps the ID via the note; the docs PR to merge);
   project note *Current status*. Commit the vault (its own rules).

**Test plan:** the Deploy workflow succeeds; `curl -sI https://makilingbotanicgardens.com/` 200;
smoke S1–S3 `PASS`; Realtime lists `page_view`.

**Done when:** [x] deploy green; [x] smoke S1–S3 `PASS`; [x] Realtime shows production; [x] docs PR open.

**Evidence:** `t6-prod-smoke.md`, `t6-ga4-realtime-prod.png`.

## Test plan (milestone)

1. Every task's test plan, in order, on the production build (`a1.sh serve`) against `a1-pg`.
2. Master plan checks: **10** on the real property (T2: `live.mjs`, `consent.mjs` C4b, Realtime;
   production in T6); **9** (T2 LCP); **1–8** again in T4's final run (`consent.mjs`, `privacy.mjs`,
   `requests`), with `events.mjs` in T2.
3. Admin help panel at 1440 (T3); no Figma-designed page changes, so no `figma-fidelity` run.
4. **Evidence:** `npm run build` passes (`serve` tail in T3/T4, T5's build); PR images inline (T4,
   T5).

## Risks

| Risk | Source | Mitigation | Task/test |
|---|---|---|---|
| A wrong click in the owner's Google account (other property, deletion) | New (D22) | Rule 6: own tab, verify `G-TN5F4R95YQ` first, no deletions | T1 step 2 |
| Screenshots leak the account name or email | New (D22) | Element screenshots only; checked before saving | T1, T2, T6 |
| GA4's UI labels differ from the help pages | New | T1 step 6 corrects Appendix B.1 before T3 builds it | T1 |
| `method` clashes with the predefined dimension | New (AD2) | Skip rule, recorded | T1 step 4 |
| Key event cannot be created by name | New (AD3) | Star fallback in T2 | T1 step 5, T2 step 4 |
| No preview: production differs from the local build (nginx, Cloudflare, real host cookies) | New (D21) | T6 smoke right after deploy, with cookie and Decline checks on the real domain | T6 step 3 |
| History page views (`?plant=`) behave differently than D20 assumed | Master plan D20 | L3 records it; AD7 rewrites the outcome | T2 |
| Cookie lifetime vs the dialog's "2 years" | New (AD6) | Check accepts > 390 days; copy → "up to 2 years" (owner) | T2 L4, T3 |
| Analytics slows the first paint | Master plan check 9 | LCP in three states; stop on fail | T2 |
| `main` moved since `7f3ccb3` | Master plan rules | Merge `main` into the parent before the final PR | T5 step 2 |
| The deploy fails | Master plan | Watch the workflow; Coolify keeps the old container | T6 step 1 |
| Test runs fill the test property with 127.0.0.1 traffic | New (D21) | It is the owner's test property; MBG starts clean with its own | T2 |
| The test ID tracks real visitors until MBG swaps | Master plan S0 | Hand-over note; Realtime proves the swap | T3, T6 |
| `book_now_click` is booking intent only once `booking_url` is set | Master plan *Risks* | Hand-over note says so | T3 |
| Ad blockers undercount | Master plan *Risks* | Hand-over note says so; nothing breaks | T3 |
| Custom dimensions show only 24–48 h later and not for earlier data | GA4 help (2026-12-08) | Check 10 uses Realtime; the note says so | T2, T3 |
| Stray server, `pkill -f`, smooth scroll | Vault traps | `a1.sh` only; scripts scroll with `behavior: "instant"` | rule 5 |

## Traceability

| A3 checklist item (`docs/ANALYTICS_PLAN.md`, with AM.4) | Delivered by | Evidence |
|---|---|---|
| Check 10 on the real property from a local build (D21); production smoke after the merge | T2, T6 | `t2-live.md`, `t2-consent.md` (C4b), `t2-ga4-realtime*.png`, `t6-prod-smoke.md`, `t6-ga4-realtime-prod.png` |
| Check 9 (LCP) | T2 | `t2-lcp-compare.md` |
| GA4 property: custom dimensions, key events | T1 (T2 under AD3) | `t1-ga4-settings.md`, `t1-ga4-dimensions.png`, `t1-ga4-key-events.png` |
| `AGENTS.md`, `README.md`, `docs/HANDOFF.md` | T3 | the T3 docs commit |
| Hand-over note for MBG; steps in Admin → Settings (D23) | T3 | `docs/analytics/MBG-handover.md`, `t3-admin-help-compare.jpg` |
| Final PR; after the merge: ID on production, *Live* | T5, T6 | final PR body; `t6-prod-smoke.md`; docs PR |

## Open questions

- **For the owner, in this review:** none (AD6 answered 2026-12-08: "up to 2 years").
- **For the owner, at T6:** none beyond entering the ID (AD9).

## After approval (planning session, not the build)

On `feat/analytics-a3`, one commit `docs(analytics): A3 detailed plan [skip deploy]` with this file
(Status → "approved by the owner (<date>)"), `.mcp.json` and these `docs/ANALYTICS_PLAN.md` edits:

- **AM.0** `.mcp.json` → `mcpServers` gains `"chrome-devtools": { "command": "npx", "args": ["-y",
  "chrome-devtools-mcp@1.15.0", "--browserUrl", "http://127.0.0.1:9222"] }`.
- **AM.1** *Progress*: A2 row → `Merged (squash `c73b34c`)`; A3 row → plan link
  `[A3-ship.md](analytics/A3-ship.md)`, `In progress`, `#<n>`.
- **AM.2** *How to use this plan* step 7 → "**Live check (A3).** A3 checks the real test property
  from a local production build (D21) and production right after the final merge; there is no
  Coolify preview." Rules: the *Coolify preview* bullet → "**Coolify:** A3 does not change
  Coolify's branch (D21). `npm run deploy` refuses on a non-`main` branch (vault Trap)."
- **AM.3** *Decisions*: add D21–D23 (this file's table, "owner, 2026-12-08"); D15's row: append
  "(preview step replaced by D21, 2026-12-08)".
- **AM.4** *Milestones → A3*: item 1 → `- [ ] Verification check 10 on the owner's test property
  from a local production build (D21); production smoke check right after the final merge`; item 3
  stays; item 5 → `- [ ] Hand-over: GA4 set-up steps (custom dimensions, key events) in Admin →
  Settings, and docs/analytics/MBG-handover.md (D23)`; delete the *Note* paragraph about the preview.
- **AM.5** *Verification* 10 → "With the owner's test ID `G-TN5F4R95YQ` on a local production build
  (D21): GA4 Realtime shows the visit and every event; the cookies match the privacy dialog
  (AD6 in A3); the client-side page view of check 4 arrives. After the final merge, a smoke run on
  production." *Evidence* A3 → "LCP table (`*-lcp-compare.md`); GA4 Realtime screenshots; property
  set-up record and screenshots; admin help compare."

Then push, open a **draft** PR into `feat/analytics` (title `feat(analytics): A3 ship and
hand-over`, body linking this plan), put its number into AM.1 with a follow-up commit, and update
the vault Handoff ("Next: A3 T1 on Sonnet 5.5 · high; Brave with CDP on 9222", PR link).

## Appendix A — GA4 property (T1)

### A.1 Custom dimensions (scope *Event*)

| Dimension name | Event parameter | Description | Sent by |
|---|---|---|---|
| Booking destination | `destination` | Where Book Now led: external form or FAQ | `book_now_click` |
| Place number | `place_number` | Number of the map place selected | `map_place_select` |
| Place name | `place_name` | Name of the map place selected | `map_place_select` |
| Plant ID | `plant_id` | Database id of the plant | `plant_view`, `model_view`, `model_error` |
| Plant name | `plant_name` | Plant shown in the pop-up | `plant_view` |
| Plant view source | `source` | Page the plant was opened on: map or species | `plant_view` |
| Model surface | `surface` | Where the 3D model was shown: map preview or plant pop-up | `model_view`, `model_error` |
| Map 3D reason | `reason` | Why the 3D map could not show | `map_3d_unavailable` |
| Species area | `area` | Area filter chosen on Species | `species_filter` |
| Species sort | `sort` | Sort order chosen on Species | `species_sort` |
| FAQ question | `question` | FAQ question opened | `faq_open` |
| Contact method | `method` | Contact link clicked: phone, Facebook or email | `contact_click` |

Not registered: `search_term` (predefined *Search term*, AD1).

### A.2 Key events

`book_now_click`, `plant_view`, `contact_click`; counting method *Once per event*; no default value.

### A.3 Property settings

| Setting | Where | Target |
|---|---|---|
| Enhanced measurement | Data streams → the web stream | On |
| Page views from browser history events | Enhanced measurement → gear → Page views → advanced settings | On |
| Event data retention | Admin → Data collection and modification → Data retention | 14 months |
| Google signals data collection | Admin → Data collection and modification → Data collection | Off |

## Appendix B — code and copy (verbatim, T3)

### B.1 `app/admin/SettingsForm.jsx`

1. `:21` `// Analytics' help pages on 2026-12-07.` → `// Analytics' help pages on 2026-12-07; report set-up (A3) on 2026-12-08.`
2. After the step-5 `</li>` (the one ending `collection&rdquo; switched off.`) and before `</ol>`, insert:

```jsx
          <li>
            In the stream&rsquo;s <strong>Enhanced measurement</strong>, click the gear icon,
            open the advanced settings under <strong>Page views</strong> and leave page changes
            based on browser history events switched on. The map and species pages need it.
          </li>
```

3. Before `<h3>Moving to a new account</h3>`, insert:

```jsx
        <h3>Reports: custom dimensions and key events</h3>
        <p>
          The website sends details with its events, such as which plant or place was opened.
          Reports show them only after you register them once in each property. They appear in
          reports 24&ndash;48 hours later and only for data sent after you register them.
        </p>
        <ol>
          <li>
            In <strong>Admin</strong>, under <strong>Data display</strong>, click{" "}
            <strong>Custom definitions</strong> → <strong>Create custom dimension</strong>. For
            each line below, enter the dimension name, choose scope <strong>Event</strong>, type
            the event parameter exactly as written, and click <strong>Save</strong>.
          </li>
          <li>
            In <strong>Admin</strong>, under <strong>Data display</strong>, click{" "}
            <strong>Events</strong> → <strong>Create event</strong>. Enter{" "}
            <code>book_now_click</code>, switch on <strong>Mark as key event</strong>, choose{" "}
            <strong>Don&rsquo;t set a default key event value</strong>, choose{" "}
            <strong>Create with code</strong> and click <strong>Create</strong>. Repeat for <code>plant_view</code> and{" "}
            <code>contact_click</code>.
          </li>
        </ol>
        <ul>
          <li>Booking destination: <code>destination</code></li>
          <li>Place number: <code>place_number</code></li>
          <li>Place name: <code>place_name</code></li>
          <li>Plant ID: <code>plant_id</code></li>
          <li>Plant name: <code>plant_name</code></li>
          <li>Plant view source: <code>source</code></li>
          <li>Model surface: <code>surface</code></li>
          <li>Map 3D reason: <code>reason</code></li>
          <li>Species area: <code>area</code></li>
          <li>Species sort: <code>sort</code></li>
          <li>FAQ question: <code>question</code></li>
          <li>Contact method: <code>method</code></li>
        </ul>
```

   Under AD3's fallback, the second `<li>` reads instead: `Once the website has sent them, in
   <strong>Admin</strong>, under <strong>Data display</strong>, click <strong>Events</strong> and
   click the star next to <code>book_now_click</code>, <code>plant_view</code> and
   <code>contact_click</code>.` (same markup style). Under AD2, delete the `method` line.

4. In the *Moving* paragraph, after `create the property as above under that account,` insert ` repeat
   the report set-up above,` so it reads `…create the property as above under that account, repeat
   the report set-up above, replace the ID here and click Save.…`

### B.2 `app/pages.css:2611`

`.admin-help ol {` → `.admin-help ol,` newline `.admin-help ul {`, and add after the
`.admin-help ul {` block:

```css
.admin-help ul {
  margin-top: 8px;
}
```

### B.3 `docs/analytics/MBG-handover.md` (new)

```markdown
# Website analytics: hand-over to Makiling Botanic Gardens

Written for MBG staff who manage the website. Last updated: December 2026.

## What is in place

- The website measures visits with **Google Analytics 4 (GA4)**, only for visitors who click
  **Accept** on the cookie banner. Visitors who click Decline, or do nothing, are not tracked.
- The banner's **Privacy** button opens the privacy notice; **Cookie settings** (bottom left)
  lets a visitor change their choice.
- The GA4 **Measurement ID** is set in **Admin → Settings → Analytics**. Blank means off: no
  banner and no tracking.
- Until you swap it, the ID belongs to a **test property in the developer's Google account**.
  Data collected under it stays there and is not moved.

## Move analytics to MBG's own Google account

1. Sign in to the website admin and open **Settings**. Under *Analytics*, open **How to get
   this ID** and follow *Google Analytics* steps 1–6 with MBG's Google account (steps 5 and 6
   are required: the privacy notice promises 14 months of data retention).
2. Paste the new ID (it starts with `G-`) and click **Save**. The website switches at once.
3. Follow *Reports: custom dimensions and key events* in the same panel, in the new property.
4. Check: open the website in a private window, click Accept, and open **Reports → Realtime**
   in GA4. Your visit shows within a minute.

## What the reports measure

| Event | Sent when a visitor… | Key event |
|---|---|---|
| `page_view` | opens a page (GA4 sends it) | |
| `book_now_click` | clicks Book Now (`destination`: external form, or the FAQ while no booking form is set) | yes |
| `plant_view` | opens a plant in the map or species pop-up | yes |
| `contact_click` | clicks a phone, Facebook or email link in the footer or on the FAQ page | yes |
| `map_place_select` | selects a place on the map | |
| `model_view` / `model_error` | sees a 3D plant model load / fail | |
| `map_3d_unavailable` | cannot see the 3D map (old device or an error) | |
| `search`, `species_filter`, `species_sort` | searches, filters by area or sorts on Species | |
| `faq_open` | opens an FAQ question | |

## Keep in mind

- The numbers undercount: only visitors who accept are measured, and ad blockers stop GA4.
- Staff who browse the site and accept are counted too.
- `book_now_click` measures real booking interest only once a booking form URL is set in
  Settings.
- If MBG adds another tracking tool, the website's banner and privacy notice must change first;
  ask the website developer.
```

### B.4 Docs

- `AGENTS.md:55`: `` `/admin/settings` (contact/hours + the **booking form URL** that drives every "Book Now" CTA) `` →
  `` `/admin/settings` (contact/hours, the **booking form URL** that drives every "Book Now" CTA, and the **GA4 Measurement ID**) ``.
- `AGENTS.md`, after the *Booking (M2)* bullet (ends `See `docs/REBRAND_PLAN.md`.`), insert:

  ```markdown
  - **Analytics (GA4):** `docs/ANALYTICS_PLAN.md`, plans in `docs/analytics/`. The Measurement ID is
    the `ga_measurement_id` setting (blank = off), validated on save and again in
    `getAnalyticsConfig()` (`lib/content.js`). `<SiteAnalytics>` (`app/SiteAnalytics.jsx`) is mounted
    per public page, never in the root layout or `/admin`; it shows the opt-in banner
    (`ConsentBanner`), the privacy dialog (`PrivacyDialog`) and the Cookie settings pill, and loads
    gtag only after Accept (`lib/consent.js`, choice in `localStorage` `mbg_consent`). Events go
    through `track()` in `lib/analytics.js` (no-op without consent); add new events there and in
    the plan's *Events* table, and register their parameters in GA4 (Admin → Settings help).
    `/privacy` 308-redirects to `/`.
  ```
- `README.md:84-85` → `` - `/admin/settings` — contact/hours, the **booking form URL** that every "Book Now" CTA `` /
  `  opens (external, in a new tab), and the **GA4 Measurement ID** (blank = no analytics; set-up` /
  `  steps on the page; hand-over in `docs/analytics/MBG-handover.md`).`
- `docs/HANDOFF.md`, *Snapshot*, after the *Public surface* bullet:
  `- **Analytics:** GA4 with an opt-in banner and a privacy dialog (`docs/ANALYTICS_PLAN.md`); the Measurement ID is in Admin → Settings; MBG's hand-over: `docs/analytics/MBG-handover.md`.`
- `docs/HANDOFF.md`, *Completed milestones*, before `### RESULT redesign + C1 plant content`:

  ```markdown
  ### GA4 analytics (A1–A3, final PR pending)
  - Opt-in GA4 (no tracking before Accept), privacy dialog, Cookie settings pill, eleven events,
    Measurement ID in Admin → Settings. Built on `feat/analytics` (PRs #34, #35 and A3's).
  - Checked on the owner's test property (Realtime, history page views, LCP); MBG swaps in its own
    property with `docs/analytics/MBG-handover.md`.
  ```
  (T6 replaces "final PR pending" with "<date>, PR #<m>, merged `<hash>`".)
- `docs/HANDOFF.md`, *Known issues*, first bullet: `- **Analytics undercounts:** only visitors who
  accept the banner are measured, and ad blockers stop GA4.`

### B.5 `app/PrivacyDialog.jsx:69` (AD6)

`tell visitors and visits apart; 2 years.` → `tell visitors and visits apart; up to 2 years.`

## Appendix C — `live.mjs` (spec, T2)

Main writes `node_modules/.cache/a1/live.mjs`, reusing `consent.mjs`'s launch and recorder. Run
`a1.sh run live.mjs on` (local, ID `G-TN5F4R95YQ`) or `a1.sh prod live.mjs smoke`. Print
`PASS`/`FAIL`/`INFO <row> <what>`, a summary, exit 1 on `FAIL`. One new context, 1440×900, empty
storage, for all rows. **Collect(name, test)** = a request whose URL contains `/g/collect` and
`tid=G-TN5F4R95YQ`, where the URL **or the POST body** (one event per line) has `en=<name>` and
`test` holds for that event's `dl` (decoded); wait up to 10 s; record its response status.

Mode `on`:

| Row | Steps | Expect |
|---|---|---|
| L1 | `/`; click Accept | a request to `https://www.googletagmanager.com/gtag/js?id=G-TN5F4R95YQ` with status 200; Collect(`page_view`, path `/`) with status 2xx |
| L2 | Click the nav link `Explore Map` (client navigation) | Collect(`page_view`, path `/map`) |
| L3 | `/species` (full load); click `.species-card__open` of the first card; then press Escape and click the first area under the divider | Collect(`plant_view`) → else `FAIL`. Collect(`page_view`, `dl` contains `plant=`) → `PASS ?plant= is a page view`, else `INFO ?plant= is not a page view (AD7)`; the same for `area=` → print `area page view: yes\|no` |
| L4 | `context.cookies()` for the base URL's host; `localStorage.mbg_consent` | cookies named `_ga` and `_ga_TN5F4R95YQ` exist, each expiring more than 390 days from now (print days); no other cookie; `mbg_consent` `{v:1, choice:"accepted"}` |

Mode `smoke` (production): **S1** = L1; **S2** = L4 (cookies on the site's domain); **S3** click
`Cookie settings`, then `Decline`; wait for the reload; 3 s → no cookie matching `/^_ga/`, zero
tracking requests after the reload.

## Appendix D — `lcp.mjs` (spec, T2)

### D.1 Script

`a1.sh run lcp.mjs <off|banner|accepted>`. For `/` and `/map`, 3 runs each, every run in a **new
context** 1440×900 (cold cache). Per run: CDP session `Network.enable`;
`Network.emulateNetworkConditions {offline:false, latency:150, downloadThroughput:204800,
uploadThroughput:86400}`; `Emulation.setCPUThrottlingRate {rate:4}`. `accepted`: `addInitScript`
sets `mbg_consent` = `{v:1, choice:"accepted", at:<now ISO>}`. Always `addInitScript`: a buffered
`PerformanceObserver` for `largest-contentful-paint` that keeps the last entry in `window.__lcp`
(`startTime`, element tag and class, `url`). `goto` with `waitUntil: "load"`, wait 5 s, no input.
State check per run (else `FAIL`): `off` no `.consent-banner`; `banner` `.consent-banner` visible;
`accepted` a `gtag/js` request was made. Print `LCP <state> <page> run<k> <ms> <element>` and per page
`MEDIAN <state> <page> <ms>`.

### D.2 `t2-lcp-compare.md`

A method line (the D.1 conditions, the commit, the date), then:

| Page | Off (median; runs) | Banner (median; runs) | Accepted (median; runs) | Limit (off × 1.10 + 100) | LCP element (off / accepted) | Result |
|---|---|---|---|---|---|---|

### D.3 Rule

Per page: banner median ≤ limit **and** accepted median ≤ limit → `PASS`; otherwise `FAIL`: stop and
report to the owner (no fix in A3 without the owner's word).

## Appendix E — `a1.sh` edit (T2)

In the header comment, after the `run` line add
`#   prod <script.mjs> [args] node node_modules/.cache/a1/<script.mjs> https://makilingbotanicgardens.com [args]`;
change the usage line `sed -n 2,19p "$0"` to `sed -n 2,20p "$0"`; before `  ids)` add:

```bash
  prod)
    script=${1:?script}; shift
    node "$H/$script" https://makilingbotanicgardens.com "$@"
    ;;
```
