# R5 — FAQ (detailed plan)

Status: **built; [PR #25](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/25) open against `feat/redesign`** (approved 2026-12-06).

## Header

- **Delivers:** the FAQ page (`/faq`) rebuilt to the RESULT frame `550:774`, and the inquiry
  feature removed:
  1. curved title "Quick answers before you ask!" + subtitle, then the FAQ accordion (admin FAQs);
  2. curved title "Do's & Don'ts" + subtitle, then the Do / Don't cards;
  3. the "Contact MBG" card (admin site settings, Figma values as defaults, Facebook and email as
     links) beside the holiday poster; the footer's Facebook entry becomes a link too;
  4. the inquiry form, `POST /api/inquiries`, the admin inbox, the dashboard's inquiry counts
     and the `response_time` setting removed; migration `0008_faq_redesign` drops the
     `inquiries` table and replaces the old contact placeholders with the Figma values.
- **Dependencies:** R0 Foundation (nav, footer, `ForestBackdrop`, ITC Flora, the `/faq` route):
  **merged** as `62e6944` (PR #23). R4 About (the curved-title SVG pattern, `forest-full.webp`):
  **merged** as `ae5cf22` (PR #24); its Progress row is already *Merged* (`815be56`). Nothing
  else.
- **Branch:** `feat/faq-redesign`, cut from `origin/feat/redesign` at **`815be56`**.
  **PR target:** `feat/redesign`, never `main`.
- **Base commit for every `file:line` and every find text below:** `815be56`. Grunt inventoried
  the referenced files at that commit, and every line number was re-checked (2026-12-06).
- **Fact check and dry runs (2026-12-06):** grunt checked every `file:line`, find text, command
  and tooling claim in this file against `815be56` (121 OK; the 10 wrong ones were fixed). Then
  T1–T6 were run **as written** in a throwaway worktree at `815be56`: grunt ran every grunt prompt
  word for word, the main session made the edits by parsing the Find → Replace blocks out of this
  file, and every quoted output and **Done when** expectation below is what that run printed.
  Every find text and CSS anchor matched once; the build passed; at 1440 every `measure` row and
  the page height PASSed (3220 vs Figma 3221); no overflow at 1440, 1080 or 390; the 12 state
  checks, the admin flows, the redirects, the 404 and migration `0008` matched; the
  `figma-fidelity` audit prompt (T6 step 1) was run once: 23 MATCH, 10 ACCEPTED, and two findings
  that are now fixed in Appendix B: the poster was clipped at 1081–1370 wide (D12) and the
  contact rows were 480 wide instead of 422 (node map). The real audit should report neither.
- **Read first (build session):** `AGENTS.md`, the vault project note's Traps and Handoff,
  `docs/REDESIGN_PLAN.md` (Decisions, R5 checklist, Risks, Accepted deviations) and this file.

## How to follow this plan (build session rules)

1. **Do the tasks in order, T1 → T6.** Each task starts from the previous task's commit and
   ends when every box under its **Done when** is ticked.
2. **Code edits are exact.** There are three kinds, and nothing else:
   - **Whole files** (Appendices A and C): replace the file's content with the appendix, using
     the Write tool.
   - **Find → replace pairs** (T3.x, T4.x, T5.x, T6.x, T6P.x, A.x): use the Edit tool with
     `old_string` = the Find block and `new_string` = the Replace block. Every line of a block
     ends with a newline; an empty last line in a block is part of the text (T4.4 removes the
     blank line after the function). "Replace with: nothing" means `new_string` is empty.
   - **The CSS script** (Appendix D), run by grunt; it checks its own anchors.

   Line numbers ("line N at `815be56`") only help you find the text; the Find block is what
   counts. **If a Find block or a script anchor does not match exactly once, stop and report it
   to the owner. Do not improvise another edit.**
3. **Copy is exact.** All visible text is in this plan (Appendices A and C and the pairs). Do not
   retype it from Figma. Straight apostrophes (`'`) everywhere except the existing `FAQ’s`.
4. **Who does what.** Grunt (`.claude/agents/grunt.md`, Haiku) does the mechanical steps: image
   encoding, greps, the `r5.sh` commands (build, serve, measure, admin, routes,
   compare), `git status`/`git log` checks, `magick` montages and the release upload. Each task's
   **Grunt** block is the prompt to give it, word for word, after this fixed first line:
   *"R5 FAQ build (docs/redesign/R5-faq.md). The app under test runs on 127.0.0.1:3001 and the
   test database `r5-pg` on 127.0.0.1:5433, on purpose; the main session started the database.
   Run only what this prompt says, one command at a time in the order given (never in parallel),
   and return outputs unedited."* Grunt has no Figma MCP tools, and
   its own rules forbid Docker, `npm run db:migrate` and `npm run db:seed`, so those steps are
   marked **(main)** and run by the main session. The main session also makes every code edit,
   writes the evidence JSON and every `.md` file except `t1-assets-compare.md` and
   `t2-states.md` (command output, written by grunt), and judges screenshots and audit findings.
5. **Every test command goes through `r5.sh`** (Appendix G, see *Quick reference*). Each Bash
   call starts a new shell, so an `export` never reaches the next call; `r5.sh` sets
   `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` itself. Without it, `next build` and
   `next start` would load `.env.local`, which points at another database (vault trap).
6. **Never** run `npm run dev`, and never use port 3000 or Postgres port 5432 (another project's
   `kayna-postgres`). The app under test runs on `127.0.0.1:3001` (`r5.sh serve`); the test
   database is the `r5-pg` container on `127.0.0.1:5433`.
7. **Commits:** the subjects given in each task, Conventional Commits. **No `Co-Authored-By` or
   any other AI attribution line** (owner preference; it overrides tool defaults). Docs-only
   commits end with `[skip deploy]`. Stage only the files the task lists; check
   `git status --short` before every commit. Do not push before T6.
8. **After each task:** right after the code commit, write its short hash into this file's
   Progress row; then make the docs commit `docs(redesign): R5 T<k> done [skip deploy]` with the
   task's evidence files and this file (Progress row, the task's **Status** line with a one-line
   outcome). When a later step asks for "the T<k> code commit", read it from the Progress row, or
   run `git log -1 --format=%h --grep='<that task's commit subject>' --fixed-strings`.

## Quick reference

**Helper:** `bash node_modules/.cache/r5/r5.sh <command>` (Appendix G; created in T1 by "R5
helpers"). Run it from the repo root.

| Command | Who | What it does |
|---------|-----|--------------|
| `db-up` | **main** | Start `r5-pg` (127.0.0.1:5433), migrate, seed (admin `admin@example.test` / `r5-test-pass`), insert one test inquiry |
| `migrate` | **main** | `npm run db:migrate` against `r5-pg` (T5) |
| `sql "<statement>"` | **main** | `psql` against `r5-pg` |
| `db-down` | **main** | Stop `r5-pg` (T6, last step) |
| `serve` | grunt | Stop :3001, `npm run build` (prints the last 15 lines), start `next start` on 127.0.0.1:3001; ends with `serving <hash> on http://127.0.0.1:3001` (`<hash>` is HEAD, followed by ` + uncommitted changes` when the working tree has edits, which the build includes) |
| `stop` | grunt | Stop the :3001 server |
| `measure <width> [<png>\|-] [<path>]` | grunt | Layout check (Appendix E) of `<path>` (default `/faq`); `<png>` saves a full-page shot, `-` none |
| `admin <out-prefix>` | grunt | Sign in, print the landing path, admin nav, dashboard stats, settings fields; writes `<out-prefix>-admin-1440.png` and `<out-prefix>-settings-1440.png` |
| `routes` | grunt | Print the redirect, API and signed-out admin checks |
| `states` | grunt | Accordion, keyboard, focus-ring and poster checks on `/faq` at 1440 (Appendix J); one `PASS`/`FAIL` line each |
| `compare <old> <new> <dir> <task> [<figma-json>]` | grunt | `scripts/evidence/compare.sh` for `/faq` (servers on :3011/:3012) |

**Stop and report to the owner** when: a Find block or anchor matches 0 or 2+ times; `serve`
prints `STOP` or the build fails; a `measure` row prints `FAIL` at 1440 after T2 (fix only what the
plan's own rules explain, otherwise report); `routes` shows a status this plan does not list;
`git status --short` shows a file the task does not list.

## Progress

✅ done · 🟡 in progress · ⬜ not started. Evidence goes in `docs/evidence/r5/t<k>/`
(`AGENTS.md` → *Git workflow*); the pre-R5 shots go in `docs/evidence/r5/baseline/`. **Model** is
the recommended Claude model and effort for the build session.

| Task | Model | Status | Code commit | Outcome |
|------|-------|--------|-------------|---------|
| T1 Baseline shots + assets | Haiku · low | ✅ Done | 96318be | Assets and four baseline shots committed. Baseline measure: page height 3193 at 1440 (expected); sign-in lands on `/admin/inquiries` |
| T2 FAQ page (header, accordion, Do/Don't, contact + poster) | Opus · high | ✅ Done | 6376497 | 1440: 17/17 measure rows PASS, page 3220; no overflow at 1280/1080/390; 12/12 state checks PASS |
| T3 Contact defaults, settings form, footer Facebook link | Sonnet · medium | ✅ Done | 77600dc | No `response_time` left; Facebook link `target=_blank` in footer on FAQ and /about; `mbg_fresh` has the six expected rows; settings save toast OK |
| T4 Remove the inquiry form, API, inbox and dashboard counts | Sonnet · medium | ✅ Done | 9c8f101 | Routes and admin output match the plan (inbox 308 → /admin, API 404, sign-in lands on /admin); greps clean; /faq 17/17 PASS |
| T5 Migration `0008_faq_redesign` | Sonnet · low | ✅ Done | d27e37a | Inquiries table dropped, placeholders swapped, edited phone kept, re-run skips; measure 17 PASS at 1440 |
| T6 Docs, audit, evidence, PR | Opus · high | ✅ Done | 7fcdd5d | Audit clean (0 MISMATCH/PARTIAL); docs, accepted deviations and evidence committed; PR #25 ready |

## Decisions

| # | Decision | Reason | Source |
|---|----------|--------|--------|
| D1 | Milestone to plan: **R5 FAQ** | Next in the build order R0 → R4 → R5 → R3 → R2 → R1 | Owner, 2026-12-06 (`/plan-milestone R5`) |
| D2 | The Contact MBG card keeps reading the **admin site settings** (`contact_facebook`, `contact_email`, `contact_phone`, `office_hours`, `location`). The shipped defaults (`db/content-defaults.mjs`) and the admin placeholders become the Figma values. Migration `0008` replaces a value **only while it still equals its old shipped placeholder**; a value MBG has saved is kept | MBG can still edit contact details; new and untouched databases show the designed copy | Owner, 2026-12-06 (question: "Where should the card's values come from?"; answer: *Settings + Figma defaults*, the recommended option). Swapping untouched placeholders in existing databases: planner (flagged for review; it also changes "· Closed Mondays" to "· Including Holidays" where that default was never edited) |
| D3 | Facebook becomes a link to `https://web.facebook.com/makilingbotanicgardens` (new tab) **in the Contact MBG card and in the footer** ("Facebook: UPLB Makiling Botanic Gardens"). Closes R0 accepted deviation 3 | Figma `358:274` now carries the page URL | Owner, 2026-12-06 (first answer asked which footer; after the clarification: *Card + footer*, the recommended option) |
| D4 | The two curved headings ship as **Figma SVG exports** (glyphs outlined, texture filter included) inside `h1`/`h2` as `<img alt="…">`, like About (R4 D5). `app/CurvedTitle.jsx` stays unused (R3 decides for the Landing captions) | Pixel-exact, consistent with About | Owner, 2026-12-06 (answer: *Figma SVG exports*, the recommended option) |
| D5 | The header subtitle is **Figma's copy verbatim**: "Questions about visiting, rentals, or bookings? Send us a message and the MBG team will get back to you." although the page has no form any more | Owner's choice | Owner, 2026-12-06 (answer: *Keep Figma copy*; recommended was a reworded line) |
| D6 | The Do / Don't items are the **current six + six rules** (`app/faq/page.jsx:17`–`33` at base); Figma shows "[Insert text here]" in all twelve | Real text beats placeholders; MBG's own text is an open item | Planner |
| D7 | The holiday poster is Figma fill `e7069286b4dcc87316a9eca52d578c2ac20cae08` (1920×1080) as **`public/images/faq/holiday-poster.webp`** (WebP q80, ≈190 KB), shown 663×373 and wrapped in a link that opens the file in a new tab (zoom-in cursor, cream focus ring), as R4 D4 does for the org chart. No lazy loading (vault trap: lazy images come out blank in full-page shots; the file is small) | Its small print is hard to read at 663px and on phones | Planner |
| D8 | A contact value is rendered as a link only when it is a full `http(s)://` URL (new tab, `rel="noreferrer"`) or an email address (`mailto:`); anything else, including the phone ("09399845991- Viber calls only", not dialable as written), is plain text. Links underline on hover/focus and get a cream focus ring | Values are admin-edited free text | Planner |
| D9 | The **`response_time`** setting is removed: the "Response time" card, the default, the admin field, and (migration `0008`) its row | It only described replies to inquiries | Planner |
| D10 | Vertical positions follow the Figma frame, whose sections are absolutely placed: header 56px below the nav (`.faq-head` top padding 112 = 56 + 56); `.faq-rules` margin-top 5, `.faq-rules__grid` margin-top 27, `.faq-contact` margin-top 80 and, at ≥1081, margin-bottom 235 (footer band at y 2586). Content starts at x 80, not Figma's 76 (deviation 2) | Measured on the frame render and the node data (2026-12-06); dry run: every box within 2px, page 3220 vs 3221 | Planner |
| D11 | Line heights are pinned to Figma's "auto" for Inter (≈1.21 × size) in whole px: lede 22, question 22, mark 27, answer 18, rule 21, card title 44, contact title 31, label 15, value 19. The contact band gets `min-height: 458px` and `padding-block: 41px` only at ≥1081 (content 375 centred, as in Figma) | Without pinning the browser's rounding left each FAQ card 1px short and everything below 6–7px high (dry run) | Planner (measured) |
| D12 | Breakpoints: **1081–1439** the contact gap is 48 and the poster may shrink below 663 (`flex: 0 1 663px`), so it is never clipped; at ≥1440 it stays 663 with Figma's 11px overflow (found by the audit dry run: at 1081–1370 `.page { overflow: hidden }` cut it off). **≤1080** header top padding 72; contact card and poster stack (card without padding, poster full width up to 663); footer gap 120. **≤760** header top padding 48; FAQ list padding 48; questions 16px with 18/20 padding; Do/Don't one column, 28px card padding, 30px card titles | Figma has only 1440 frames | Planner (accepted deviation 5) |
| D13 | R5's migration is **`0008_faq_redesign`**; R1's planned `0008` becomes **`0009`**. `docs/REDESIGN_PLAN.md` is amended in the approval commit | `scripts/migrate.mjs:23`–`35` applies migrations in array order and records each `id`; R5 ships first in the build order | Planner (departs from REDESIGN_PLAN *Production deploys* and *Data (migration `0008`)*) |
| D14 | Admin after the removal: the dashboard shows only the species counts (Appendix C); sign-in lands on **`/admin`** (was `/admin/inquiries`); `/admin/inquiries` and `/admin/inquiries/:path*` **308 → `/admin`** (staff bookmarks); `POST /api/inquiries` answers 404 (route deleted) | No dead links or blank pages for MBG staff | Planner |
| D15 | Removed CSS: the public rules only the old FAQ page and the inquiry form used (Do's & Don'ts, checkbox row and `.acknowledge`, form card and fields, contact card, accordion, the whole `.inquiries-*` block) and the admin rules only the inbox used (filters, table, `.admin-mono`, status badges new/read/replied/closed, pager, detail, `.admin-dl`, message, meta). `.field__error` stays: the admin Settings, Species, Station and model-upload forms use it. `.btn--small` stays too: nothing uses it at `815be56`, but it is a generic button modifier, not FAQ or inbox CSS, so it falls under *Exclusions* like `.split*` | Grunt + planner grep: no `className` outside the deleted files and `app/faq/page.jsx` uses a removed class (2026-12-06) | Planner |
| D16 | `app/FaqAccordion.jsx` is **unchanged** (first item open, one open at a time, `aria-expanded`); its styles move into the new FAQ block | It already matches the Figma states (open `−`, closed `+`) | Planner |
| D17 | Existing inquiry rows are dropped **without export** | REDESIGN_PLAN Decision *Inquiries*; production is only touched at Ship, or after a `pg_dump` (Decision *Production deploys*) | REDESIGN_PLAN, 2026-12-05 |
| D18 | All test commands run through one helper, **`node_modules/.cache/r5/r5.sh`** (Appendix G), which sets `DATABASE_URL`, `PLAYWRIGHT_MODULE` and `CHROMIUM` on every call and starts/stops the :3001 server; the measuring script scrolls the page once before measuring (lazy footer images) | Each Bash call is a new shell, and `next build`/`next start` would otherwise read `.env.local`, which points at another database; one script keeps every step identical | Planner (second planning pass, 2026-12-06) |

**Departures from `docs/REDESIGN_PLAN.md`:** D13 (migration numbers) and three scope additions
to the R5 checklist (D2/D3 contact data and footer link, D9 `response_time`, D14 admin
redirects). The approval commit records them (see *After approval*).

## Scope

In scope: the three R5 checklist items plus the added item (see Traceability), D2–D16.

**Excluded:**

- Nav, footer layout and backdrop (R0), except the footer's Facebook link (D3).
- `app/CurvedTitle.jsx` (stays unused; R3 decides), `app/PageHeader.jsx` (still used by
  `/species`), and their CSS.
- Dead CSS not tied to the FAQ page or the inbox (for example `.split*`, `.section-head*`,
  `.section-eyebrow`, `.safety*`, `.step*`, `.admin-badge--confirmed/completed/cancelled`): R5
  deletes only the rules listed in D15; the rest waits for a separate clean-up.
- Admin FAQ editing (`/admin/faqs`, unchanged) and FAQ answers (MBG content).
- The `rentals`/`nearby`/`bookings` tables of earlier features (not R5).
- Every other public page; `README.md` and `AGENTS.md` change only where they describe
  inquiries (T6).

## Figma node map

File `rMr6PAgg6ZPWsDdQwbPGgk`, section `546:225` "RESULT", FAQ instance **`550:774`** (main
component `550:769`, named "INQUIRIES"), 1440×3221. Instance nodes are `I550:774;<component
node>`; component ids are listed. The component is not auto layout: frames sit at fixed y.

| Item | Node(s) | Spec |
|------|---------|------|
| Backdrop | `553:1296` | Built in R0/R4 (`ForestBackdrop shade={0.69} height={3221} src="/images/forest-full.webp"`); unchanged |
| Nav | `358:341` | R0; the instance still says "Inquiries" (the built nav says "FAQ’s", R0) |
| FAQ header | `355:799` at y 174 (56 below the nav) | Column, padding 56/80/48, gap 12; title group `606:1095` lays out 104 tall |
| FAQ title | `606:1096` (TEXT_PATH, node box 1118.51×32.26) | "QUICK ANSWERS BEFORE YOU ASK!" ITC Flora Bold 64, +0.01em, upper, `#E9E991`, texture. SVG export 974×81; text pixels at x 85, y 252 (966×67); export inset 3/9 → image at x 82, y 243 |
| FAQ subtitle | `355:802` | Inter Regular 18, `#C9CDB5`, width 760, two lines (text box from y ≈ 346). Copy: D5 |
| FAQ list | `355:772` at y 437 (x −4), padding 80, gap 40; list `355:776` gap 14 | Five items `355:777`, `355:782`, `355:786`, `355:790`, `355:794`. Measured: cards 517–615 (open), 630–700, 715–785, 800–870, 885–955 |
| FAQ item | `355:777` (open), `355:782` (closed) | Fill `#E9E991`, radius 16, padding 22/28, gap 10. Question Inter Semi Bold 18 `#21211C`; mark Inter Semi Bold 22 `#2C5A36` ("−" open `355:780`, "+" closed `355:785`); answer `355:781` Inter Regular 15 `#5B5B52`. Copy comes from the admin FAQs (seed = Figma's five questions) |
| Do's & Don'ts header | `355:705` at y 1042 (x −4), 1440×228, padding 56/80/48, gap 12 | Title `606:1101` (TEXT_PATH) "DO'S & DON'TS", same style; SVG export 427×59; text pixels at x 81, y 1115 → image at x 79, y 1114. Subtitle `355:708` "Simple rules that keep the plants, the wildlife, and every visitor safe." same style as `355:802`. The empty frame `606:1100` after the subtitle draws nothing: build nothing for it |
| Do / Don't | `355:709` at y 1297, padding 64/80/40; row `355:710` gap 32 | Cards 624×412 at y 1361 |
| Do card | `355:711` | Fill `#E9E991`, radius 24, padding 40, gap 22. Title row `355:712` gap 14: icon `355:713` 44×44 circle `#2C5A36` with "✓" Inter Semi Bold 20 white; "Do" `355:715` Inter Semi Bold 36 `#2C5A36`. Rules `355:716`–`355:739`: one row per rule, 22 apart (the card's gap); inside a row the dot and text are 14 apart, centred; dot 26×26 white circle with "✓" Inter Semi Bold 13 `#2C5A36`; text Inter Regular 17 `#21211C` ("[Insert text here]", D6) |
| Don't card | `355:740` | Fill `#FFE6CD`; icon `355:742` `#A8452B` with "✕"; "Don't" `355:744` `#A8452B`; dots `355:745`–`355:768` "✕" `#A8452B` |
| Contact band | `358:237` at y 1893 (x −4), 1440×458, padding 56/80, fill `rgba(32,46,19,.46)`, content centred | Row `358:238` gap 84: card column 543/544, poster column 663. Content 375 tall, centred in the band: card and poster top at y ≈ 1934. The row is 1291 wide in a 1280 content box, so it overflows 11px on the right, as in Figma |
| Contact card | `358:270` (no fill), padding 32, gap 18 | Title `358:271` "Contact MBG" Inter Semi Bold 26 `#FFFFEF`. Rows `358:272`, `358:275`, `358:278`, `358:281`, `358:284`, 422 wide (`.faq-contact__list` max-width 422), gap 4: label Inter Semi Bold 12, +0.04em, `#69F587` ("FACEBOOK MESSENGER", "EMAIL", "PHONE", "OFFICE HOURS", "LOCATION"); value Inter Regular 16 `#FFFFEF`: "https://web.facebook.com/makilingbotanicgardens" (hyperlink in Figma), "mcme.uplb@up.edu.ph", "09399845991- Viber calls only", "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays", "Makiling Botanic Garden, UPLB, Los Baños, Laguna" |
| Holiday poster | `529:362` (image fill `e7069286…`, FIT, radius 10) | 663 wide; image 1920×1080 → 663×373 |
| Footer | `662:7011` at y 2586 (band `662:7012` 263 + New Footer `662:7015` 372) | R0; only the Facebook entry changes (D3) |

**Intended deviations** (recorded as accepted deviations in `docs/REDESIGN_PLAN.md` in T6):

1. **Curved headings are SVG images** with the heading text as `alt` (D4): not selectable; a
   font swap must re-export them (`public/images/faq/titles/*.svg`).
2. **Content x is 80, not 76:** the Figma FAQ, Do's & Don'ts header and contact frames sit at
   x −4; the build uses the 80px shell gutter everywhere, as the Do / Don't cards in Figma do.
3. **Do / Don't rule texts** are the pre-R5 rules instead of "[Insert text here]" (D6).
4. **Links and states Figma does not draw:** the poster opens full size in a new tab (D7);
   Facebook and email values are links with hover underline and a cream focus ring (D8); the
   FAQ question gets a green focus ring.
5. **Responsive layout** below 1440 (D11, D12): Figma has only 1440 frames.
6. **Contact values come from the admin settings** (D2): a value MBG has saved can differ from
   the Figma copy.
7. **Alt texts** for the title images and the poster are new copy (Figma has none).

## Routes and redirects

| Path | Old path | Status | Access | Task |
|------|----------|--------|--------|------|
| `/faq` (content rebuilt) | — | 200, dynamic (unchanged) | public | T2 |
| `/images/faq/holiday-poster.webp` (new static file, link target) | — | 200 | public | T1, T2 |
| `/admin/inquiries` → `/admin` | inbox | **308** (`permanent: true`, `next.config.mjs`) | admin (proxy gates `/admin` after the redirect) | T4 |
| `/admin/inquiries/:path*` → `/admin` | inquiry detail | **308** | admin | T4 |
| `POST /api/inquiries` | inquiry API | **404** (route deleted) | public | T4 |
| Sign-in landing | `/admin/inquiries` | `/admin` (`loginAction`) | admin | T4 |
| `/inquiries`, `/dos-and-donts` → `/faq` | — | 308, unchanged (R0) | public | — |

## Data, migrations and seed

| Change | Where | Task |
|--------|-------|------|
| `DEFAULT_SETTINGS`: `contact_facebook` = "https://web.facebook.com/makilingbotanicgardens", `contact_email` = "mcme.uplb@up.edu.ph", `contact_phone` = "09399845991- Viber calls only", `office_hours` = "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays"; `location` unchanged; `response_time` removed. `SETTING_KEYS` (`lib/content.js:4`) follows, so the admin save stops writing `response_time` | `db/content-defaults.mjs:260`–`265` | T3 |
| Seed: no code change. `scripts/seed.mjs:34`–`38` inserts each default `on conflict (key) do nothing`, so it seeds the new values only into empty databases | — | — |
| Migration **`0008_faq_redesign`** (appended after `0007_station_models_removed`): `drop table if exists inquiries` (its two indexes go with it); `delete from site_settings where key = 'response_time'`; four `update site_settings … where key = … and value = '<old placeholder>'` (D2) | `db/migrations.mjs:269` | T5 |
| `site_settings` keys: `response_time` **removed**; no key added | — | T3, T5 |

## New dependencies and assets

- **npm packages:** none.
- **Local tools (not shipped):** ImageMagick (`magick`), the Figma MCP server, Docker (throwaway
  Postgres), Playwright from the npx cache (as `scripts/evidence/compare.sh:44`–`49` finds it)
  with `/usr/bin/chromium-browser`.
- **Assets (new),** from the owner's Figma file:

  | File | Source | Size |
  |------|--------|------|
  | `public/images/faq/titles/faq.svg` | node `606:1096` | 974×81, ≈17 KB |
  | `public/images/faq/titles/rules.svg` | node `606:1101` | 427×59, ≈7 KB |
  | `public/images/faq/holiday-poster.webp` | fill `e7069286b4dcc87316a9eca52d578c2ac20cae08` on node `529:362` | 1920×1080, ≈190 KB (q80) |
- **Services:** none.
- **Approval:** the title SVGs follow the owner's answer on D4 (2026-12-06); the poster is the
  REDESIGN_PLAN Decision *Holiday poster: fixed image in code* (owner, 2026-12-05). All three are
  the owner's Figma content; no third-party dependency is added.

## Files

New: the three assets above; `docs/evidence/r5/baseline/*`; `docs/evidence/r5/t<k>/*` as each
task lists (including `t2/figma-src/r5-figma-faq.jpg`, `t2/t2-figma.json`, `t6/t6-figma.json`).

Changed: `app/faq/page.jsx` (T2, Appendix A), `app/pages.css` (T2, T4), `db/content-defaults.mjs`,
`app/admin/SettingsForm.jsx`, `app/SiteFooter.jsx` (T3), `app/admin/AdminShell.jsx`,
`app/admin/page.jsx` (Appendix C), `app/admin/actions.js`, `next.config.mjs` (T4),
`db/migrations.mjs` (T5), `AGENTS.md`, `README.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, `docs/REDESIGN_PLAN.md`, this file (T6).

Deleted (T4): `app/InquiryForm.jsx`, `app/api/inquiries/route.js` (the folder goes with it),
`lib/inquiries.js`, `lib/validation.js` (inquiry-only: header comment and both exports;
grunt: used only by `app/api/inquiries/route.js:1`), `app/admin/inquiries/page.jsx`,
`app/admin/inquiries/[id]/page.jsx`, `app/admin/InquiryUpdateForm.jsx`.

Local helpers (git-ignored under `node_modules/`, never committed): in `node_modules/.cache/r5/`
`faq-block.css` (Appendix B), `r5_css.py` (Appendix D), `measure.mjs` (Appendix E),
`admin-shot.mjs` (Appendix F), `r5.sh` (Appendix G), `states.mjs` (Appendix J), the logs `build.log`/`serve.log`, and the PR
body `pr-body.md`; the Figma downloads in `node_modules/.cache/figma-r5/` (vault trap: the Figma
MCP only writes inside the repo).

## Facts the edits rely on (at `815be56`)

- `app/faq/page.jsx` (162 lines) imports `FaqAccordion`, `ForestBackdrop`, `InquiryForm`,
  `PageHeader`, `SiteFooter`, `SiteNav`, and `getFaqs`/`getSiteSettings` (`lib/content.js:9`,
  `:21`). `PageHeader` is also used by `app/species/page.jsx:2`, so it stays. `FaqAccordion` and
  `InquiryForm` are used only by `/faq`.
- `app/FaqAccordion.jsx:9`–`35`: `<ul class="faq">` of `<li class="faq__item">` with a
  `<button class="faq__question" aria-expanded>` holding the question and
  `<span class="faq__mark">` (`−`/`+`), then `<p class="faq__answer">` when open; `useState(0)`
  opens the first item; a fallback list is used when the database has none.
- No global reset for `h1`–`h3`, `p`, `ul`, `dl`, `dd` (`app/globals.css` sets only `body`,
  `a`, `img { display: block; max-width: 100% }`), so every new rule sets `margin` and the
  colours itself; `body` has no `line-height` (normal) and is Inter.
- `.shell` = `max-width: 1440px; padding-inline: var(--pad-x)` (`globals.css:82`–`87`);
  `--pad-x` is 80, 40 at ≤1080 (`globals.css:1224`–`1229`), 20 at ≤760 (`:1296`–`1301`).
  Variables used: `--cream #e9e991`, `--peach #ffe6cd`, `--sage #c9cdb5`, `--white`,
  `--green-deep #202e13`, `--paper`.
- `.nav` is in flow (`globals.css:278`–`285`), 118 tall at 1440. The footer band spills 27px
  above the footer box (`globals.css:944`–`948`, R0 T4), so `.footer` measures from y 2559 for
  Figma's band at 2586.
- `app/pages.css` (2648 lines): FAQ-page/inquiry rules at 882–971, 995–1087, 1098–1501, and
  inside `@media (max-width: 760px)` (1550–1606) at 1561–1563 and 1602–1605; admin inbox rules
  at 1872–1893, 1977–2019, 2030–2049, 2065–2127 and 2166–2169. `.field__error` (1088–1091) and
  `.btn--small` (1093–1096) stay.
- `scripts/migrate.mjs:23`–`35` runs `migrations` in array order, skipping recorded ids, each in
  a transaction. `0001_init` (`db/migrations.mjs:28`–`44`) creates `inquiries` and its two
  indexes; nothing else references the table (no FK).
- `scripts/seed.mjs:22`–`32` seeds the five default FAQs only into an empty `faqs` table;
  `:34`–`38` inserts settings `on conflict do nothing`; `:173`–`188` creates the admin from
  `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
- `proxy.js:25` matches `/admin/:path*`; `next.config.mjs` redirects run before it (dry run:
  `/admin/inquiries` → 308 `/admin`, then the proxy sends a signed-out visitor to the login).
- `app/admin/AdminToast.jsx` has no inquiry notice; `updateInquiryAction`'s "Inquiry updated."
  went through `SaveToast`, which stays for the other forms.

## Test environment (set up once, in T1)

**(main) Database.** `bash node_modules/.cache/r5/r5.sh db-up` needs `r5.sh` to exist, so it runs
after "R5 helpers" (T1 step 1). It must run **before T5**: the database then holds migrations
0001–0007, the old contact placeholders and one inquiry row, which is what T5 tests. Expected
last lines: `site settings ensured`, `created admin account admin@example.test` (or `admin
account … already exists` on a re-run), `INSERT 0 1`. If `r5-pg` already runs (a resumed
session), skip `db-up`; never run it after T5.

**Grunt prompt — "R5 helpers":**

> In `/home/eydamson/projects/Makiling Botanic Garden Website`: create the folder
> `node_modules/.cache/r5/` and write these files there, each copied verbatim from the code block
> of the named appendix in `docs/redesign/R5-faq.md`. Each appendix has exactly one fenced block:
> the file is every line after the opening fence line (```` ```css ````, ```` ```python ````, ```` ```js ```` or
> ```` ```bash ````) up to the closing ```` ``` ```` line, with one newline at the end: `faq-block.css` (Appendix B), `r5_css.py` (Appendix D), `measure.mjs`
> (Appendix E), `admin-shot.mjs` (Appendix F), `r5.sh` (Appendix G), `states.mjs` (Appendix J).
> Then report:
> `wc -l node_modules/.cache/r5/*` (expect faq-block.css 382, r5_css.py 72,
> measure.mjs 93, admin-shot.mjs 64, r5.sh 101, states.mjs 46 lines);
> `ss -ltn 'sport = :3001'` (only the header line expected; if a server listens there, stop
> and report); `bash node_modules/.cache/r5/r5.sh` with no command (prints the 19 usage lines starting
> `# R5 test helper` and exits with status 2).

**Reading the measure output.** Before T2 every new selector prints `MISSING` and the old page
prints `FAIL` on `.faq__item` and `.footer` (the baseline at `815be56`: page height 3193); both
are expected. From T2 on, at
1440 every row must print `PASS`, the page-height line must print `PASS` (3221 ± 12; the dry run
gave 3220), and
every image line must end `ok=true`. The rows assume the five seeded FAQs with the first one
open, as `db-up` leaves them. At 1080 and 390 the rows only print boxes; what counts there is
`overflow past the viewport: none`.

## Tasks

### T1 — Baseline shots and assets

**Model:** Haiku 5.5, low effort (grunt), plus one **(main)** step.

**Status: ✅ Done (`96318be`).** Assets and baseline shots committed; the poster shows the holiday schedule; the baseline dashboard shows 1 test inquiry.

**Files:** new `public/images/faq/titles/faq.svg`, `public/images/faq/titles/rules.svg`,
`public/images/faq/holiday-poster.webp`, `docs/evidence/r5/baseline/before-faq-1440.png`,
`before-faq-390.png`, `before-admin-1440.png`, `before-settings-1440.png`,
`docs/evidence/r5/t1/t1-assets-compare.md`. Also created now but committed in T2:
`docs/evidence/r5/t2/figma-src/r5-figma-faq.jpg`.

**Steps:**

1. Grunt: "R5 helpers" (*Test environment*).
2. **(main)** `bash node_modules/.cache/r5/r5.sh db-up`.
3. **Grunt prompt — "R5 T1 baseline":**
   > Repo `/home/eydamson/projects/Makiling Botanic Garden Website`, branch `feat/faq-redesign`.
   > First report `git log --oneline -3` (HEAD must be the plan commit
   > `docs(redesign): R5 FAQ plan [skip deploy]` on top of `815be56`) and `git status --short`
   > (expect nothing). Then run, from the repo root, and return each output unedited:
   > `bash node_modules/.cache/r5/r5.sh serve`;
   > `bash node_modules/.cache/r5/r5.sh measure 1440 docs/evidence/r5/baseline/before-faq-1440.png`;
   > `bash node_modules/.cache/r5/r5.sh measure 390 docs/evidence/r5/baseline/before-faq-390.png`;
   > `bash node_modules/.cache/r5/r5.sh admin docs/evidence/r5/baseline/before`.
   > (`admin` should print `after sign-in: /admin/inquiries` and the stats
   > `Total inquiries | New | Read | Replied | Closed | Total species | Published | Hidden`; the
   > flow lines after `/admin/inquiries lands on:` are checked from T3 on.)
4. **(main)** Figma downloads (grunt has no MCP tools). Two calls of the Figma MCP tool
   `download_figma_images`, fileKey `rMr6PAgg6ZPWsDdQwbPGgk` (the tool creates missing folders;
   it writes only inside the repo):
   - localPath `public/images/faq/titles`, nodes `{nodeId: "606:1096", fileName: "faq.svg"}` and
     `{nodeId: "606:1101", fileName: "rules.svg"}`;
   - localPath `node_modules/.cache/figma-r5`, `pngScale: 1`, nodes
     `{nodeId: "529:362", imageRef: "e7069286b4dcc87316a9eca52d578c2ac20cae08", fileName: "poster.png"}`
     and `{nodeId: "550:774", fileName: "faq-frame.png"}`.
5. **Grunt prompt — "R5 T1 assets":**
   > From the repo root `/home/eydamson/projects/Makiling Botanic Garden Website`, run and return
   > each output unedited:
   > 1. `head -c 120 public/images/faq/titles/faq.svg; echo; head -c 120 public/images/faq/titles/rules.svg; echo`
   >    (expect `width="974" height="81"` and `width="427" height="59"`) and
   >    `grep -c feTurbulence public/images/faq/titles/faq.svg public/images/faq/titles/rules.svg`
   >    (expect `:1` for each).
   > 2. `mkdir -p docs/evidence/r5/t1 docs/evidence/r5/t2/figma-src`, then
   >    `magick node_modules/.cache/figma-r5/poster.png -quality 80 public/images/faq/holiday-poster.webp`,
   >    `magick node_modules/.cache/figma-r5/faq-frame.png -quality 85 docs/evidence/r5/t2/figma-src/r5-figma-faq.jpg`,
   >    `identify public/images/faq/holiday-poster.webp docs/evidence/r5/t2/figma-src/r5-figma-faq.jpg`
   >    (expect 1920x1080 and 1440x3221) and `ls -l public/images/faq public/images/faq/titles`.
   > 3. Write the evidence file with this exact command (one line):
   >    ````bash
   >    { printf '# R5 T1 — assets\n\n## Before\n\n`git ls-tree -r 815be56 --name-only public/images/faq` prints nothing: the folder did not exist.\n\n## After\n\n```text\n'; ls -l public/images/faq public/images/faq/titles; identify public/images/faq/holiday-poster.webp; head -1 public/images/faq/titles/faq.svg public/images/faq/titles/rules.svg; printf '\n```\n\nNo layout change: nothing references these files yet.\n'; } > docs/evidence/r5/t1/t1-assets-compare.md
   >    ````
   >    and return `cat docs/evidence/r5/t1/t1-assets-compare.md`.
   > 4. `git add public/images/faq docs/evidence/r5/baseline docs/evidence/r5/t1`, then report
   >    `git status --short` (expect `A` for the three image files, the four baseline PNGs and
   >    `t1-assets-compare.md`, and `?? docs/evidence/r5/t2/`).
6. **(main)** Open `public/images/faq/holiday-poster.webp` with the Read tool: it shows
   "MAKILING BOTANIC GARDENS HOLIDAY SCHEDULE" with OPEN / CLOSED dates. Look at
   `before-admin-1440.png`: the dashboard with inquiry counts. Then commit (subject below).

**Done when:**
- [x] The two SVGs are 974×81 and 427×59 with one `feTurbulence` each; the poster is 1920×1080
      and between 150 and 230 KB.
- [x] Four baseline PNGs exist; `git status --short` matches step 5.4.

**Evidence:** `t1-assets-compare.md` (nothing changes on screen) and the four baseline shots.

**Commit:** `chore(faq): RESULT FAQ assets (curved titles, holiday poster)`

### T2 — FAQ page

**Model:** Opus 5.5, high effort. Whole-page rebuild checked against the frame.

**Status: ✅ Done (`6376497`).** Every find/anchor matched; 1440 all PASS (page 3220), states 12/12 PASS, compare regions line up with Figma.

**Files:** `app/faq/page.jsx` (whole file: Appendix A), `app/pages.css` (CSS script); evidence:
`docs/evidence/r5/t2/figma-src/r5-figma-faq.jpg` (from T1), `t2-figma.json`, `t2-faq-figma.jpg`,
`t2-after-faq-1080.png`, `t2-after-faq-390.png`, `t2-states.md`.

**Steps:**

1. **(main)** Write Appendix A into `app/faq/page.jsx` (whole file). It drops the
   `InquiryForm` and `PageHeader` imports, the eyebrows, the "Response time" card and every
   `inquiries-*` class.
2. **Grunt prompt — "R5 T2 CSS":**
   > In the repo root run `python3 -I node_modules/.cache/r5/r5_css.py t2 app/pages.css node_modules/.cache/r5/faq-block.css`
   > and return its output unedited. Expected, line for line:
   > ```
   > replaced '  .about-intro__media img {'…
   > replaced '  .grid--4,'…
   > cut '/* --- Contact card --- */' .. '/* --- Responsive --- */': 405 lines out, 383 in
   > cut '.checkbox-row {' .. '.field__error {': 93 lines out, 0 in
   > cut "/* --- Do's & Don'ts --- */" .. '.safety {': 91 lines out, 0 in
   > replaced "/* Styles for the public pages (about, species, do's & don'ts, inquiries)"…
   > wrote app/pages.css: 2438 lines
   > ```
   > If any line starts with `STOP`, stop and report; do not edit by hand. Then run
   > `grep -cE '\.rules|\.contact-card|\.form-card|\.checkbox-row|\.field-row|\.inquiries-|^\.field \{|\.field__label|\.field__input' app/pages.css`
   > (expect `0`) and `grep -c '^\.faq-' app/pages.css` (expect 39).
3. **Grunt prompt — "R5 T2 check":**
   > Run, from the repo root, and return each output unedited:
   > `bash node_modules/.cache/r5/r5.sh serve`;
   > `bash node_modules/.cache/r5/r5.sh measure 1440 -`;
   > `bash node_modules/.cache/r5/r5.sh measure 1280 -` (the poster shrinks here: expect
   > `overflow past the viewport: none`);
   > `bash node_modules/.cache/r5/r5.sh measure 1080 docs/evidence/r5/t2/t2-after-faq-1080.png`;
   > `bash node_modules/.cache/r5/r5.sh measure 390 docs/evidence/r5/t2/t2-after-faq-390.png`;
   > `grep -rlE 'faq-(head|list|lede|heading-img|rules|contact)|inquiries-' app` (expect exactly
   > `app/faq/page.jsx` and `app/pages.css`).
4. **(main)** Check the 1080 and 390 shots: contact card above the poster at both; Do / Don't
   side by side at 1080 and stacked at 390; no clipped text.
5. **Grunt prompt — "R5 T2 states":**
   > From the repo root run this exact command, then return
   > `cat docs/evidence/r5/t2/t2-states.md`:
   >    ````bash
   >    { printf '# R5 T2 — interaction states (/faq, 1440)\n\n```text\n'; bash node_modules/.cache/r5/r5.sh states; printf '```\n'; } > docs/evidence/r5/t2/t2-states.md
   >    ````
   > Expect 12 check lines, every one starting `PASS` (accordion clicks, Tab and Enter, the
   > focus ring `solid 2px rgb(44, 90, 54)`, the poster link, cursor and new tab). If a line
   > starts `FAIL`, stop and report it.
6. Commit the code (`app/faq/page.jsx`, `app/pages.css`) with the subject below and write its
   hash into the Progress row.
7. **(main)** Write `docs/evidence/r5/t2/t2-figma.json` from Appendix H: replace `<T1>` with the
   T1 code commit and `<T2>` with the T2 code commit (both short hashes).
8. **Grunt prompt — "R5 T2 evidence":**
   > From the repo root: `bash node_modules/.cache/r5/r5.sh compare <T1 hash> <T2 hash> docs/evidence/r5/t2 t2 docs/evidence/r5/t2/t2-figma.json`
   > (the main session gives you the two hashes). It builds both commits, so it takes a few
   > minutes. Report its last 10 lines and `ls -l docs/evidence/r5/t2` (expect `t2-faq-figma.jpg`).
9. **(main)** Open `t2-faq-figma.jpg` and check the four boxed regions line up.

**Done when:**
- [x] 1440: every measure row `PASS`; page height 3221 ± 12; headings exactly
      `H1: Quick answers before you ask!`, `H2: Do's & Don'ts`, `H3: ✓Do`, `H3: ✕Don't`,
      `H2: Contact MBG` (the icon glyph is `aria-hidden`, so the accessible names are "Do" and
      "Don't"); every image line ends `ok=true`.
- [x] 1080 and 390: `overflow past the viewport: none`; step 4 checks pass.
- [x] Contact card on this database (old placeholders until T5): the "contact links" lines show
      no link for "[Official MBG page]" or "[official email address]" (D8: neither is a URL or
      an address); the poster link and the footer's Viber/Email links are listed.
- [x] Step 5 states all pass.
- [x] Regression: `bash node_modules/.cache/r5/r5.sh measure 1440 - /about` and `… - /species`
      print `overflow past the viewport: none` (their rows print `MISSING`; that is expected).

**Evidence:** `t2-faq-figma.jpg` (Old | New | Figma), the 1080/390 shots, `t2-states.md`.

**Commit:** `feat(faq): FAQ page to the RESULT design`

### T3 — Contact defaults, settings form, footer Facebook link

**Model:** Sonnet 5.5, medium effort.

**Status: ✅ Done — 77600dc. All five edits applied; every Done-when check passed.**

**Files:** `db/content-defaults.mjs`, `app/admin/SettingsForm.jsx`, `app/SiteFooter.jsx`;
evidence `docs/evidence/r5/t3/t3-contact-compare.md`, `t3-settings-compare.jpg`.

**Steps:**

1. **(main)** Make the five edits below.
2. **Grunt prompt — "R5 T3 check":**
   > From the repo root, return each output unedited:
   > `grep -rn response_time app lib db scripts` (expect no output);
   > `bash node_modules/.cache/r5/r5.sh serve`;
   > `bash node_modules/.cache/r5/r5.sh measure 1440 -` (keep the "contact links" lines);
   > `bash node_modules/.cache/r5/r5.sh measure 390 - /about` (the footer on another page: its
   > `.faq-*` rows print `MISSING`, which is expected; keep its "contact links" lines);
   > `bash node_modules/.cache/r5/r5.sh admin docs/evidence/r5/t3/t3`;
   > then, as one command, `magick docs/evidence/r5/baseline/before-settings-1440.png docs/evidence/r5/t3/t3-settings-1440.png +append -resize 50% docs/evidence/r5/t3/t3-settings-compare.jpg && rm docs/evidence/r5/t3/t3-settings-1440.png docs/evidence/r5/t3/t3-admin-1440.png`.
3. **(main)** Fresh-database defaults (this does not touch `r5-pg`'s `mbg` database):
   `bash node_modules/.cache/r5/r5.sh sql "create database mbg_fresh"`, then
   `DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg_fresh npm run -s db:migrate`,
   `DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg_fresh npm run -s db:seed`,
   `docker exec r5-pg psql -U mbg -d mbg_fresh -c "select key, value from site_settings order by key"`,
   and `bash node_modules/.cache/r5/r5.sh sql "drop database mbg_fresh"`.
4. **(main)** Write `t3-contact-compare.md`: the "contact links" lines from T2's 1440 measure
   (before) and from step 2 (after), and the `mbg_fresh` settings table from step 3.

**Edits** (Find → Replace, exact):

**T3.1 `db/content-defaults.mjs`** (line 260–265 at `815be56`). Find:

````text
export const DEFAULT_SETTINGS = {  contact_facebook: "[Official MBG page]",
  contact_email: "[official email address]",
  contact_phone: "[contact number]",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  response_time: "[__] business days",
````

Replace with:

````text
// Contact values from the RESULT FAQ frame (Figma 358:270, R5 D2). MBG edits them in
// /admin/settings; migration 0008 swaps the old placeholders for them.
export const DEFAULT_SETTINGS = {
  contact_facebook: "https://web.facebook.com/makilingbotanicgardens",
  contact_email: "mcme.uplb@up.edu.ph",
  contact_phone: "09399845991- Viber calls only",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
````

**T3.2 `app/admin/SettingsForm.jsx`** (line 8–13 at `815be56`). Find:

````text
  { key: "contact_facebook", label: "Facebook Messenger", placeholder: "[Official MBG page]" },
  { key: "contact_email", label: "Email", placeholder: "[official email address]" },
  { key: "contact_phone", label: "Phone", placeholder: "[contact number]" },
  { key: "office_hours", label: "Office hours", placeholder: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays" },
  { key: "location", label: "Location", placeholder: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
  { key: "response_time", label: "Response time", placeholder: "[__] business days" },
````

Replace with:

````text
  { key: "contact_facebook", label: "Facebook Messenger", placeholder: "https://web.facebook.com/makilingbotanicgardens" },
  { key: "contact_email", label: "Email", placeholder: "mcme.uplb@up.edu.ph" },
  { key: "contact_phone", label: "Phone", placeholder: "09399845991- Viber calls only" },
  { key: "office_hours", label: "Office hours", placeholder: "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays" },
  { key: "location", label: "Location", placeholder: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
````

**T3.3 `app/admin/SettingsForm.jsx`** (line 28 at `815be56`). Find:

````text
        Contact &amp; hours appear on the public FAQ page. The booking form URL
````

Replace with:

````text
        Contact &amp; hours appear on the public FAQ page, where a full https://
        address and an email address become links. The booking form URL
````

**T3.4 `app/SiteFooter.jsx`** (line 15–16 at `815be56`). Find:

````text
  // No page URL in the design yet (open item for MBG), so plain text.
  { label: "Facebook: UPLB Makiling Botanic Gardens" },
````

Replace with:

````text
  // URL from the RESULT FAQ contact card (Figma 358:274), R5 D3.
  {
    label: "Facebook: UPLB Makiling Botanic Gardens",
    href: "https://web.facebook.com/makilingbotanicgardens",
    external: true,
  },
````

**T3.5 `app/SiteFooter.jsx`** (line 68 at `815be56`). Find:

````text
                    {c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
````

Replace with:

````text
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {c.label}
                      </a>
                    ) : (
                      <span>{c.label}</span>
                    )}
````


**Done when:**
- [ ] `grep` for `response_time` prints nothing.
- [ ] Both measures list `Facebook: UPLB Makiling Botanic Gardens -> https://web.facebook.com/makilingbotanicgardens target=_blank`
      among the contact links; Viber and Email are unchanged.
- [ ] `admin` prints `settings fields: Facebook Messenger | Email | Phone | Office hours | Location | Booking form URL`.
- [ ] `mbg_fresh` has exactly these six rows (dry run):
      ```
       booking_url      |
       contact_email    | mcme.uplb@up.edu.ph
       contact_facebook | https://web.facebook.com/makilingbotanicgardens
       contact_phone    | 09399845991- Viber calls only
       location         | Makiling Botanic Garden, UPLB, Los Baños, Laguna
       office_hours     | Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays
      ```
- [ ] `admin` prints `settings save toast: Settings saved.` (it saves the form unchanged).

**Evidence:** `t3-contact-compare.md`, `t3-settings-compare.jpg` (before | after; admin pages have
no Figma frame). The footer link does not change any pixel, so it has no image.

**Commit:** `feat(faq): Figma contact defaults; Facebook links in the card and footer`

### T4 — Remove the inquiry form, API, inbox and dashboard counts

**Model:** Sonnet 5.5, medium effort.

**Status: ✅ Done** — inquiry form, API, inbox and dashboard counts removed; every expected output matched.

**Files:** deleted `app/InquiryForm.jsx`, `app/api/inquiries/route.js`, `lib/inquiries.js`,
`lib/validation.js`, `app/admin/inquiries/page.jsx`, `app/admin/inquiries/[id]/page.jsx`,
`app/admin/InquiryUpdateForm.jsx`; changed `app/admin/page.jsx` (whole file: Appendix C),
`app/admin/AdminShell.jsx`, `app/admin/actions.js`, `next.config.mjs`, `app/pages.css`;
evidence `docs/evidence/r5/t4/t4-admin-compare.jpg`, `t4-routes-compare.md`.

**Steps:**

1. **Grunt prompt — "R5 T4 before":**
   > From the repo root (HEAD is the T3 docs commit; make no edits):
   > `bash node_modules/.cache/r5/r5.sh serve` and `bash node_modules/.cache/r5/r5.sh routes`.
   > Return both outputs unedited.
2. **(main)** `git rm app/InquiryForm.jsx app/api/inquiries/route.js lib/inquiries.js lib/validation.js app/admin/inquiries/page.jsx 'app/admin/inquiries/[id]/page.jsx' app/admin/InquiryUpdateForm.jsx`
3. **(main)** Write Appendix C into `app/admin/page.jsx` (whole file).
4. **(main)** Make the six edits below (T4.1–T4.6).
5. **Grunt prompt — "R5 T4 CSS and checks":**
   > From the repo root, return each output unedited:
   > `python3 -I node_modules/.cache/r5/r5_css.py t4 app/pages.css` — expected, line for line:
   > ```
   > replaced '@media (max-width: 860px) {'…
   > cut '.admin-pager {' .. '.admin-panel {': 63 lines out, 0 in
   > cut '.admin-badge--new {' .. '.admin-badge--confirmed {': 20 lines out, 0 in
   > cut '.admin-tablewrap {' .. '.admin-badge {': 43 lines out, 0 in
   > cut '.admin-filters {' .. '.admin-field {': 22 lines out, 0 in
   > wrote app/pages.css: 2286 lines
   > ```
   > (any `STOP` line: stop and report); then
   > `grep -rni inquir app lib proxy.js` (expect no output);
   > `grep -n inquir next.config.mjs` (expect exactly lines 21, 43, 44 and 45);
   > `grep -rnE 'admin-(filters|tablewrap|table|pager|detail|message|meta|mono|dl)\b' app` (expect no output);
   > `bash node_modules/.cache/r5/r5.sh serve`; `bash node_modules/.cache/r5/r5.sh routes`;
   > `bash node_modules/.cache/r5/r5.sh admin docs/evidence/r5/t4/t4`;
   > `bash node_modules/.cache/r5/r5.sh measure 1440 -`;
   > then, as one command, `magick docs/evidence/r5/baseline/before-admin-1440.png docs/evidence/r5/t4/t4-admin-1440.png +append -resize 50% docs/evidence/r5/t4/t4-admin-compare.jpg && rm docs/evidence/r5/t4/t4-admin-1440.png docs/evidence/r5/t4/t4-settings-1440.png`.
   > The expected `routes` and `admin` lines are in this task's **Done when**.
6. **(main)** Write `t4-routes-compare.md`: step 1 output (before), step 5 `routes` and `admin`
   output and the three grep results (after).

**Edits** (Find → Replace, exact):

**T4.1 `app/admin/AdminShell.jsx`** (line 7 at `815be56`). Find:

````text
  { key: "inquiries", label: "Inquiries", href: "/admin/inquiries" },
````

Replace with: nothing (delete the text, its final newline included).

**T4.2 `app/admin/actions.js`** (line 11 at `815be56`). Find:

````text
import { STATUSES, updateInquiry } from "../../lib/inquiries";
````

Replace with: nothing (delete the text, its final newline included).

**T4.3 `app/admin/actions.js`** (line 60–61 at `815be56`). Find:

````text
  await createSession(user.id);
  redirect("/admin/inquiries");
````

Replace with:

````text
  await createSession(user.id);
  redirect("/admin");
````

**T4.4 `app/admin/actions.js`** (line 69–89 at `815be56`). Find:

````text
export async function updateInquiryAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "");
  const note = String(formData.get("note") || "").trim();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That inquiry no longer exists." };
  }
  if (!STATUSES.includes(status)) {
    return { ok: false, message: "Pick a valid status." };
  }

  await updateInquiry(id, { status, note: note || null });

  revalidatePath(`/admin/inquiries/${id}`);
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  return { ok: true, message: "Inquiry updated." };
}

````

Replace with: nothing (delete the text, its final newline included).

**T4.5 `next.config.mjs`** (line 38–43 at `815be56`). Find:

````text
      {
        source: "/admin/map2-stations/:path*",
        destination: "/admin/map/stations/:path*",
        permanent: true,
      },
    ];
````

Replace with:

````text
      {
        source: "/admin/map2-stations/:path*",
        destination: "/admin/map/stations/:path*",
        permanent: true,
      },
      // R5 (docs/redesign/R5-faq.md): the inquiries inbox was removed.
      { source: "/admin/inquiries", destination: "/admin", permanent: true },
      { source: "/admin/inquiries/:path*", destination: "/admin", permanent: true },
    ];
````

**T4.6 `app/pages.css`** (line 2366 at `815be56`). Find:

````text
/* About uses a 64px side gutter in the frame; Species and Inquiries keep the
````

Replace with:

````text
/* About uses a 64px side gutter in the frame; Species and FAQ keep the
````


**Done when:**
- [ ] Before (step 1), exactly (dry run; `422` is the API's answer to an empty body):
      ```
      /admin/inquiries: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin%2Finquiries
      /admin/inquiries/3: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin%2Finquiries%2F3
      /inquiries: 308 http://127.0.0.1:3001/faq
      /dos-and-donts: 308 http://127.0.0.1:3001/faq
      POST /api/inquiries: 422
      GET /admin signed out: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin
      ```
      After (step 5), exactly:
      ```
      /admin/inquiries: 308 http://127.0.0.1:3001/admin
      /admin/inquiries/3: 308 http://127.0.0.1:3001/admin
      /inquiries: 308 http://127.0.0.1:3001/faq
      /dos-and-donts: 308 http://127.0.0.1:3001/faq
      POST /api/inquiries: 404
      GET /admin signed out: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin
      ```
- [ ] `admin` prints exactly (the flows add and delete a test FAQ, save the settings unchanged and
      check the plant and station lists still render with styled badges):
      ```
      after sign-in: /admin
      admin nav: Dashboard | Map & Plants | Contact & hours | FAQs | View site ↗
      dashboard stats: Total species | Published | Hidden
      settings fields: Facebook Messenger | Email | Phone | Office hours | Location | Booking form URL
      /admin/inquiries lands on: /admin
      settings save toast: Settings saved.
      faq add toast: FAQ added.
      /faq after add: 6 items, last "R5 test?"
      faq delete toast: FAQ deleted.
      /faq after delete: 5 items, last "Is the garden suitable for kids and seniors?"
      /admin/map/plants: 9 cards, first badge admin-badge admin-badge--tag bg rgb(230, 238, 246) color rgb(42, 77, 110)
      /admin/map/stations: 5 cards, first badge admin-badge admin-badge--tag bg rgb(230, 238, 246) color rgb(42, 77, 110)
      ```
- [ ] The greps print what step 5 expects; `/faq` at 1440 still `PASS` on every row.

**Evidence:** `t4-admin-compare.jpg` (before | after dashboard), `t4-routes-compare.md`.

**Commit:** `feat(admin): remove the inquiry form, API and inbox`

### T5 — Migration `0008_faq_redesign`

**Model:** Sonnet 5.5, low effort. Mostly **(main)** (Docker and `db:migrate`).

**Status: ✅ Done.** Migration applied and idempotent; measure 17 PASS.

**Files:** `db/migrations.mjs`; evidence `docs/evidence/r5/t5/t5-migration-compare.md`.

**Steps** (all **(main)** except step 7):

1. Make the edit T5.1 below.
2. Before: `bash node_modules/.cache/r5/r5.sh sql "select count(*) as inquiries from inquiries"` (expect 1)
   and `bash node_modules/.cache/r5/r5.sh sql "select key, value from site_settings order by key"`
   (expect seven rows: the old placeholders, `office_hours` "… · Closed Mondays", and
   `response_time`).
3. Simulate a value MBG edited:
   `bash node_modules/.cache/r5/r5.sh sql "update site_settings set value = '0917 000 0000 (edited)' where key = 'contact_phone'"`.
4. `bash node_modules/.cache/r5/r5.sh migrate` → ends `applied 0008_faq_redesign`; run it again →
   ends `skip 0008_faq_redesign (already applied)`.
5. After: `bash node_modules/.cache/r5/r5.sh sql "select to_regclass('inquiries') as inquiries_table"`
   (expect an empty value; do not query `count(*)`, the table is gone) and the settings query of
   step 2.
6. Restore the phone for the evidence pages:
   `bash node_modules/.cache/r5/r5.sh sql "update site_settings set value = '09399845991- Viber calls only' where key = 'contact_phone'"`.
7. **Grunt prompt — "R5 T5 check":**
   > From the repo root: `bash node_modules/.cache/r5/r5.sh serve` and
   > `bash node_modules/.cache/r5/r5.sh measure 1440 -`. Return both outputs unedited.
8. Write `t5-migration-compare.md`: the outputs of steps 2–5 in order, under "Before",
   "Migrate (twice)" and "After".

**Edit** (Find → Replace, exact):

**T5.1 `db/migrations.mjs`** (line 267–270 at `815be56`). Find:

````text
      `delete from map2_hotspots where station_id is not null`,
    ],
  },
];
````

Replace with:

````text
      `delete from map2_hotspots where station_id is not null`,
    ],
  },
  {
    id: "0008_faq_redesign",
    statements: [
      // R5 (docs/redesign/R5-faq.md): the inquiry form, its API and the admin inbox are
      // gone; the table is dropped without export (REDESIGN_PLAN *Inquiries*).
      `drop table if exists inquiries`,
      // "Response time" only described replies to inquiries.
      `delete from site_settings where key = 'response_time'`,
      // Contact values still at their old shipped placeholders take the Figma values
      // (R5 D2); a value MBG has edited is left alone.
      `update site_settings set value = 'https://web.facebook.com/makilingbotanicgardens', updated_at = now()
        where key = 'contact_facebook' and value = '[Official MBG page]'`,
      `update site_settings set value = 'mcme.uplb@up.edu.ph', updated_at = now()
        where key = 'contact_email' and value = '[official email address]'`,
      `update site_settings set value = '09399845991- Viber calls only', updated_at = now()
        where key = 'contact_phone' and value = '[contact number]'`,
      `update site_settings set value = 'Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays', updated_at = now()
        where key = 'office_hours' and value = 'Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays'`,
    ],
  },
];
````


**Done when:**
- [ ] Step 5 settings, exactly (dry run): the edited phone is kept, the untouched placeholders
      are swapped, `response_time` is gone:
      ```
       booking_url      |
       contact_email    | mcme.uplb@up.edu.ph
       contact_facebook | https://web.facebook.com/makilingbotanicgardens
       contact_phone    | 0917 000 0000 (edited)
       location         | Makiling Botanic Garden, UPLB, Los Baños, Laguna
       office_hours     | Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays
      ```
- [ ] The second `migrate` skips 0008.
- [ ] Step 7: every row `PASS`; the contact links include
      `https://web.facebook.com/makilingbotanicgardens -> https://web.facebook.com/makilingbotanicgardens target=_blank`
      and `mcme.uplb@up.edu.ph -> mailto:mcme.uplb@up.edu.ph target=null`.

**Evidence:** `t5-migration-compare.md` (no new pixels beyond T3's values). Production: the
table is dropped when `feat/redesign` reaches `main`, or on a preview deploy only after a
`pg_dump` (REDESIGN_PLAN *Production deploys*).

**Commit:** `feat(db): migration 0008 drops inquiries and fills contact placeholders`

### T6 — Docs, audit, evidence, PR

**Model:** Opus 5.5, high effort for the audit and its fixes; grunt runs the evidence, build and
upload.

**Status: ✅ Done ([PR #25](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/25)).** figma-fidelity audit: 0 MISMATCH, 0 PARTIAL, ~55 MATCH, 16 ACCEPTED (deviations 1–7, D2–D16), 1 UNKNOWN (baked-in title SVG styling, not inspectable by the auditor). No fix commits needed. Docs updated; 1440 17 PASS, no overflow at 1440/1280.

**Files:** `AGENTS.md`, `README.md`, `.claude/agents/figma-fidelity.md`,
`.opencode/agents/figma-fidelity.md`, `docs/REDESIGN_PLAN.md`, this file; evidence
`docs/evidence/r5/t6/t6-figma.json`, `t6-faq-figma.jpg`, `t6-after-faq-1080.png`,
`t6-after-faq-390.png`; `app/faq/page.jsx` and `app/pages.css` only if the audit finds a
mismatch to fix.

**Steps:**

1. **(main) Audit.** Run the `figma-fidelity` agent with this prompt:
   > Audit `/faq` (code: `app/faq/page.jsx`, `app/FaqAccordion.jsx`, the block starting
   > `/* --- FAQ page (RESULT 550:774` in `app/pages.css`, and the Contact column of
   > `app/SiteFooter.jsx`) against the RESULT FAQ frame `550:774` (file `rMr6PAgg6ZPWsDdQwbPGgk`).
   > Scope: everything between the nav and the footer, plus the footer's Facebook link. The
   > milestone plan is `docs/redesign/R5-faq.md`: its node map is the spec, and its *Intended
   > deviations* 1–7 and Decisions D2–D16 are accepted, not mismatches. Report MATCH / MISMATCH /
   > PARTIAL / ACCEPTED as one table per section, one row per item, with file:line.
2. **(main)** For each `MISMATCH` or `PARTIAL`: fix it (then grunt runs `r5.sh serve` and
   `r5.sh measure 1440 -`; every row must still `PASS`) and commit `fix(faq): <what> (R5 audit)`;
   or, when fixing would contradict a decision in this plan, add it as intended deviation 8, 9, …
   in the node map with its reason. Record the audit summary (counts and each finding's outcome)
   in this task's **Status** line.
3. **(main)** Make the ten doc edits T6.1–T6.10 below, then grunt runs
   `grep -rni inquir AGENTS.md README.md` (expect exactly seven lines: `AGENTS.md` 55, 56, 57, 58
   and 60, `README.md` 74 and 89: the `/inquiries` redirects and the new removal notes). Commit those four files:
   `docs(r5): docs no longer describe the inquiry form [skip deploy]`.
4. **(main)** `docs/REDESIGN_PLAN.md`: make the five edits T6P.1–T6P.5 below (their line numbers
   are at `815be56`; the approval commit added one line after line 234, so lines below it are one
   higher now). Then:
   - tick the four R5 checklist boxes under `### R5 — FAQ` (`- [ ]` → `- [x]`);
   - set the R5 Progress row from
     `| R5 | FAQ | \`feat/faq-redesign\` | [R5-faq.md](redesign/R5-faq.md) | In progress | |` to
     `| R5 | FAQ | \`feat/faq-redesign\` | [R5-faq.md](redesign/R5-faq.md) | In PR #<n> | [#<n>](https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/<n>) |`,
     where `<n>` is the number of the draft PR opened at approval
     (`gh pr list --head feat/faq-redesign --json number`);
   - in *Accepted deviations*, before the line that starts `R4 D15 replaces R0 D7`, add the line
     `**R5** ([R5-faq.md](redesign/R5-faq.md), *Figma node map* → *Intended deviations*):`, a blank
     line, deviations 1–7 (plus any from step 2) as a numbered list copied from this file's node
     map, and a blank line.
5. **(main)** Write `docs/evidence/r5/t6/t6-figma.json` from Appendix I: replace `<LAST>` with the
   last code commit (T5's, or the last `fix(faq)` commit from step 2).
6. **Grunt prompt — "R5 T6 evidence":**
   > From the repo root:
   > `bash node_modules/.cache/r5/r5.sh compare 815be56 <LAST hash> docs/evidence/r5/t6 t6 docs/evidence/r5/t6/t6-figma.json`
   > (report its last 10 lines); then `bash node_modules/.cache/r5/r5.sh serve`,
   > `bash node_modules/.cache/r5/r5.sh measure 1440 -`,
   > `bash node_modules/.cache/r5/r5.sh measure 1280 -`,
   > `bash node_modules/.cache/r5/r5.sh measure 1080 docs/evidence/r5/t6/t6-after-faq-1080.png`,
   > `bash node_modules/.cache/r5/r5.sh measure 390 docs/evidence/r5/t6/t6-after-faq-390.png`
   > (return the outputs unedited); then `ls -l docs/evidence/r5/*/`.
7. **(main)** Commit `docs/REDESIGN_PLAN.md`, this file and `docs/evidence/r5/t6/`:
   `docs(redesign): R5 docs, accepted deviations and evidence [skip deploy]`.
8. **Grunt prompt — "R5 T6 publish"** (the main session fills `<n>` and writes the body file
   `node_modules/.cache/r5/pr-body.md` first, with the image URLs
   `https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/releases/download/pr-<n>-evidence/<file name>`):
   > From the repo root, return each output:
   > `git push -u origin feat/faq-redesign`;
   > `gh release create pr-<n>-evidence docs/evidence/r5/*/*.png docs/evidence/r5/*/*.jpg --prerelease --target feat/faq-redesign --title "PR #<n> evidence (R5)" --notes "Screenshots for PR #<n>."`;
   > `gh pr edit <n> --title "feat(r5): FAQ page to the RESULT design; inquiries removed" --body-file node_modules/.cache/r5/pr-body.md`;
   > `gh pr ready <n>`; `gh pr view <n> --json isDraft,baseRefName,title`.
   PR body sections (same shape as PR #24): `## What and why` (the four deliverables; D2–D5 and
   D13 in one line each), `## Test steps` (the milestone test plan below as numbered steps on
   `npm run build && npm start` with a migrated database), `## Test evidence` with
   `**Automated / command output**` (build tail, the final 1440 measure, the `routes` output, the
   migration output, the audit summary), then `### Old | New | Figma` (`t6-faq-figma.jpg`
   inline; `t2-faq-figma.jpg` inside `<details>`), the 1080/390 shots, `t3-settings-compare.jpg`
   and `t4-admin-compare.jpg`; and a `## Production` note: the migration drops `inquiries`
   without export when this reaches `main`. **No AI attribution line.** Do not merge.
9. **(main)** Fill in this file's Progress rows and every **Status** line with the PR link;
   commit `docs(redesign): R5 PR open [skip deploy]`; grunt runs `git push`.
10. **(main)** `bash node_modules/.cache/r5/r5.sh stop`, `bash node_modules/.cache/r5/r5.sh db-down`;
    update the vault Handoff (PR link; next: R3 Landing, `/plan-milestone R3`; R1's migration is
    now `0009`).

**Edits for step 3** (Find → Replace, exact):

**T6.1 `AGENTS.md`** (line 13 at `815be56`). Find:

````text
Server-rendered Next.js 16 (App Router) site with a **Postgres-backed admin** (inquiries),
````

Replace with:

````text
Server-rendered Next.js 16 (App Router) site with a **Postgres-backed admin** (plants, map, FAQs, contact settings),
````

**T6.2 `AGENTS.md`** (line 46–48 at `815be56`). Find:

````text
- **Admin UI:** `/admin` (dashboard), `/admin/inquiries` (inbox with filter/search/paging),
  `/admin/inquiries/[id]` (detail, status `new→read→replied→closed`, internal note, reply),
  `/admin/map` — the merged **Map & Plants** section with `Stations` and `Plants` tabs:
````

Replace with:

````text
- **Admin UI:** `/admin` (dashboard with plant counts),
  `/admin/map` — the merged **Map & Plants** section with `Stations` and `Plants` tabs:
````

**T6.3 `AGENTS.md`** (line 55–56 at `815be56`). Find:

````text
  row unmounts first and the toast would never appear. Old `/admin/species*` and
  `/admin/map2-stations*` URLs 308-redirect to the new section.
````

Replace with:

````text
  row unmounts first and the toast would never appear. Old `/admin/species*` and
  `/admin/map2-stations*` URLs 308-redirect to the new section. `/admin/inquiries*`
  308-redirects to `/admin` (the inquiry inbox was removed in R5).
````

**T6.4 `AGENTS.md`** (line 57 at `815be56`). Find:

````text
- **Public API:** `POST /api/inquiries` (server-validated; `lib/validation.js`). The public
````

Replace with:

````text
- **Public pages:** there is no public write API (R5 removed the inquiry form,
  `POST /api/inquiries` and, in migration `0008_faq_redesign`, the `inquiries` table). The public
````

**T6.5 `AGENTS.md`** (line 210 at `815be56`). Find:

````text
- **Inquiries** submit to the backend and are handled in `/admin`. **Booking** is an external
````

Replace with:

````text
- There is **no contact form**: `/faq` lists MBG's contact details (`site_settings`). **Booking** is an external
````

**T6.6 `README.md`** (line 4 at `815be56`). Find:

````text
map and includes a Postgres-backed admin for inquiries, species &amp; plants, FAQs and site
````

Replace with:

````text
map and includes a Postgres-backed admin for species &amp; plants, FAQs and site
````

**T6.7 `README.md`** (line 74–77 at `815be56`). Find:

````text
- `/admin` — dashboard (inquiry and species counts).
- `/admin/inquiries` — inbox: filter by status/topic, search, paginate.
- `/admin/inquiries/[id]` — view a message, set status (`new → read → replied → closed`),
  add an internal note, reply by email.
````

Replace with:

````text
- `/admin` — dashboard (species counts). `/admin/inquiries*` redirects here: the inquiry
  inbox was removed in R5.
````

**T6.8 `README.md`** (line 91–92 at `815be56`). Find:

````text
`/dos-and-donts` and `/inquiries` 308-redirect to `/faq` (R0, `next.config.mjs`); the
rules and the inquiry form live there until the FAQ redesign (R5).
````

Replace with:

````text
`/dos-and-donts` and `/inquiries` 308-redirect to `/faq` (R0, `next.config.mjs`), which holds
the FAQ, the Do's & Don'ts and the Contact MBG card (R5).
````

**T6.9 `.claude/agents/figma-fidelity.md`** (line 41–42 at `815be56`). Find:

````text
otherwise. Until R1 the maps keep their pre-redesign content; until R3/R4/R5 the Landing, About
and FAQ bodies do too. Only their nav, footer and backdrop follow RESULT.
````

Replace with:

````text
otherwise. Until R1 the maps keep their pre-redesign content, and until R3 the Landing body does
too. Only their nav, footer and backdrop follow RESULT.
````

**T6.10 `.opencode/agents/figma-fidelity.md`** (line 47–48 at `815be56`). Find:

````text
otherwise. Until R1 the maps keep their pre-redesign content; until R3/R4/R5 the Landing, About
and FAQ bodies do too. Only their nav, footer and backdrop follow RESULT.
````

Replace with:

````text
otherwise. Until R1 the maps keep their pre-redesign content, and until R3 the Landing body does
too. Only their nav, footer and backdrop follow RESULT.
````


**Edits for step 4** (Find → Replace, exact):

**T6P.1 `docs/REDESIGN_PLAN.md`** (line 42 at `815be56`). Find:

````text
| Heading font | **ITC Flora (Flora Std Bold / Medium)**, self-hosted from the supplied woff2 files. Replaces the Inter fallback. **Not licensed for web use; kept for now** (owner, 2026-12-05). Defined once (`next/font/local` + one CSS variable) so it can be swapped in one change. The four About curved headings are Figma SVG exports with the glyphs outlined (R4 D5); a swap re-exports `public/images/about/titles/*.svg`. |
````

Replace with:

````text
| Heading font | **ITC Flora (Flora Std Bold / Medium)**, self-hosted from the supplied woff2 files. Replaces the Inter fallback. **Not licensed for web use; kept for now** (owner, 2026-12-05). Defined once (`next/font/local` + one CSS variable) so it can be swapped in one change. The four About and two FAQ curved headings are Figma SVG exports with the glyphs outlined (R4 D5, R5 D4); a swap re-exports `public/images/about/titles/*.svg` and `public/images/faq/titles/*.svg`. |
````

**T6P.2 `docs/REDESIGN_PLAN.md`** (line 241 at `815be56`). Find:

````text
- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About title SVGs, R4 D5)
````

Replace with:

````text
- [ ] ITC Flora license decision revisited (license or swap; a swap re-exports the About and FAQ title SVGs, R4 D5, R5 D4)
````

**T6P.3 `docs/REDESIGN_PLAN.md`** (line 256–257 at `815be56`). Find:

````text
3. **Contact links:** Viber is `tel:`, Email is `mailto:`, and Facebook is plain text until MBG
   sends the page URL.
````

Replace with:

````text
3. **Contact links:** Viber is `tel:`, Email is `mailto:`, and Facebook is plain text until MBG
   sends the page URL. *Closed by R5 (D3): Facebook links to the MBG page.*
````

**T6P.4 `docs/REDESIGN_PLAN.md`** (line 260 at `815be56`). Find:

````text
5. **`/faq` content:** the page keeps the old Inquiries sections until R5 (interim; R0 D6).
````

Replace with:

````text
5. **`/faq` content:** the page keeps the old Inquiries sections until R5 (interim; R0 D6). *Ended by R5.*
````

**T6P.5 `docs/REDESIGN_PLAN.md`** (line 300 at `815be56`). Find:

````text
- Timeline archive photos (six placeholders on `/about`); originals of the team photo and org chart (Figma copies ship since R4); org chart typos to confirm ("GENETAL ADMINISTRATIVE", "BOTANIC GARDESNS"); Do/Don't text; FAQ answers.
````

Replace with:

````text
- Timeline archive photos (six placeholders on `/about`); originals of the team photo and org chart (Figma copies ship since R4); org chart typos to confirm ("GENETAL ADMINISTRATIVE", "BOTANIC GARDESNS"); Do/Don't text; FAQ answers; the next FAQ holiday poster (the current one covers December–January 1).
````


**Done when:**
- [ ] Every audit finding is fixed or recorded (step 2).
- [ ] `docs/REDESIGN_PLAN.md` diff: four ticks, the R5 row, the two Flora notes, the two closed
      R0 deviations, the updated open item, the R5 deviations.
- [ ] `gh pr view` shows `isDraft: false`, base `feat/redesign`; every image renders inline on
      the PR page.

## Test plan (milestone)

1. Every task's test plan, in order, on the production server (*Test environment*).
2. `/faq` at 1440: every measure row PASS, page height 3221 ± 12.
3. `/faq` at 1080 and 390: stacking per D12, `overflow past the viewport: none`, no clipped
   text (screenshots checked by the main session).
4. Accessibility: headings `H1` "Quick answers before you ask!", `H2` "Do's & Don'ts", `H3`
   "Do", `H3` "Don't", `H2` "Contact MBG"; every image has the alt from Appendix A; the FAQ
   questions, contact links and poster are reachable with Tab, with visible focus rings;
   `aria-expanded` flips on each question.
5. States: accordion open/close (T2); poster zoom-in cursor and new tab; contact links underline
   on hover; Book Now still uses `booking_url` (set it in `/admin/settings`, reload `/faq`: the
   button opens it in a new tab; clear it: the button goes to `/faq`).
6. Admin: sign-in lands on `/admin`; the dashboard shows species counts only; no Inquiries tab;
   `/admin/inquiries*` 308 → `/admin`; FAQ add/edit/delete and settings save still work.
7. Data: migration `0008_faq_redesign` drops `inquiries`, removes `response_time`, replaces only
   untouched placeholders, and is skipped on a second run (T5).
8. Regression: `/`, `/about`, `/species`, `/map`, `/map2` at 1440 look as before (the only
   shared change is the footer's Facebook link).
9. **Evidence:** `npm run build` output (pass), the figma-fidelity audit with every finding fixed
   or recorded, and the Old | New | Figma images plus the 1080/390 shots inline in the PR.

## Risks

| Risk | Source | Mitigation | Task/test |
|------|--------|------------|-----------|
| Dropping `inquiries` deletes MBG's messages for good | REDESIGN_PLAN *Inquiries* (accepted) and *Production deploys* | Only on Ship or after a `pg_dump` (deploy rule); PR body carries a Production note | T5, T6 step 7 |
| Migration number clash with R1 | New (D13) | R5 takes `0008`; REDESIGN_PLAN renumbers R1 to `0009` in the approval commit | Approval commit, T6 step 4 |
| Swapping placeholders overwrites something MBG meant | New (D2) | Only values equal to the exact old placeholder change; edited values stay (tested) | T5 steps 2–4 |
| Production shows old/placeholder contact text MBG saved | New (D2) | Intended: admin values win; deviation 6; MBG edits `/admin/settings` | T6 PR note |
| ITC Flora unlicensed for web use | REDESIGN_PLAN Risks (accepted) | Live text unchanged; the two title SVGs carry outlined glyphs, so a swap re-exports them (Ship item updated) | T6 step 4 |
| Text-in-image headings are not selectable | New (D4, owner-chosen) | `alt` gives each heading its name; the measure lists headings | T2 headings check |
| Holiday poster goes stale after the season | New (D7) | Open item for MBG; replacing the file at the same path is the whole change | Open questions |
| Subtitle promises "Send us a message" with no form | New (D5, owner-chosen) | Owner decision; recorded so the audit does not flag it | — |
| Line-height rounding shifts sections below | New (found in the dry run) | Pinned line heights (D11); measure rows down to the footer | T2 measure |
| Deleting CSS breaks another page or admin view | New (D15) | Anchor-checked script; greps for removed classes; regression shots and admin flows | T2 steps 2–3, T4 steps 5–6, milestone 8 |
| Removed admin pages leave dead links/bookmarks | New | 308 redirects to `/admin`; sign-in target changed; grep for `inquir` | T4 |
| A width between the tested breakpoints breaks the layout | New (the dry-run audit found the poster clipped at 1081–1370) | D12's 1081–1439 rule; `measure 1280` in T2 and T6 must print `overflow past the viewport: none` | T2, T6 measures |
| A find text no longer matches | New | Tasks run in order; finds are unique (dry run); the plan says stop and report | every task |
| A stray dev server or another project's DB answers the tests | Vault trap | Only `next start` on 127.0.0.1:3001 and `r5-pg` on 5433; 5432 untouched | Test environment |
| Lazy images blank in full-page shots | Vault trap | Poster is not lazy (D7); footer logos are excluded from the image check | T2 |
| Re-placing places / 3D map performance | REDESIGN_PLAN Risks | Not touched by R5 (R1) | — |

## Traceability

| R5 checklist item (`docs/REDESIGN_PLAN.md` *Progress*) | Delivered by | Evidence |
|---|---|---|
| `/faq` page: FAQ accordion, Do / Don't cards, Contact MBG card + holiday poster | T1, T2 | `t2-faq-figma.jpg`, `t6-faq-figma.jpg`; measure PASS on every row; 1080/390 shots; audit findings resolved; build pass |
| Inquiry form, `POST /api/inquiries`, admin inbox and dashboard counts removed | T2 (form off the page), T4 | `t4-routes-compare.md` (308s, 404, sign-in landing, empty greps); `t4-admin-compare.jpg`; build pass |
| Migration drops the `inquiries` table | T5 | `t5-migration-compare.md` (table gone, idempotent re-run) |
| *(added at approval)* Contact MBG card from site settings with the Figma defaults; Facebook linked in the card and the footer | T3, T5 | `t3-contact-compare.md`, `t3-settings-compare.jpg`, `t5-migration-compare.md` (placeholders swapped, edited value kept) |

## Open questions

- **For MBG (not blocking):** the Do / Don't texts; the FAQ answers (seeded placeholders);
  the next holiday poster (the current one covers December–January 1); whether the phone
  should read "09399845991 – Viber calls only" (Figma has "09399845991- Viber…", editable in
  `/admin/settings`).
- **For the owner:** none beyond plan approval. Answers are in D2–D5 (2026-12-06). Worth a second
  look: D2's placeholder swap in existing databases, D13's migration renumbering, D5's subtitle.

## After approval (planning session, not the build)

On `feat/faq-redesign`, one commit `docs(redesign): R5 FAQ plan [skip deploy]` with this file
(Status line → "approved by the owner (<date>)") and these `docs/REDESIGN_PLAN.md` edits:

**A.1 `docs/REDESIGN_PLAN.md`** (line 170 at `815be56`). Find:

````text
| R5 | FAQ | `feat/faq-redesign` | | Not started | |
````

Replace with:

````text
| R5 | FAQ | `feat/faq-redesign` | [R5-faq.md](redesign/R5-faq.md) | In progress | |
````

**A.2 `docs/REDESIGN_PLAN.md`** (line 49 at `815be56`). Find:

````text
| Production deploys | **Nothing goes to production until `feat/redesign` is complete** and shipped via `main`. On the owner's request, a feature branch may be deployed to production for MBG to preview; production is then redeployed from `main` (owner, 2026-12-05). A branch with a migration (R1 `0008`, R5's `inquiries` drop) changes the production database permanently: preview it only after a `pg_dump` backup that is restored afterwards, or on a separate preview app with its own database. |
````

Replace with:

````text
| Production deploys | **Nothing goes to production until `feat/redesign` is complete** and shipped via `main`. On the owner's request, a feature branch may be deployed to production for MBG to preview; production is then redeployed from `main` (owner, 2026-12-05). A branch with a migration (R1 `0009`, R5's `0008` `inquiries` drop; R5 D13) changes the production database permanently: preview it only after a `pg_dump` backup that is restored afterwards, or on a separate preview app with its own database. |
````

**A.3 `docs/REDESIGN_PLAN.md`** (line 105 at `815be56`). Find:

````text
**Data (migration `0008`)**
````

Replace with:

````text
**Data (migration `0009`; R5 took `0008`, R5 D13)**
````

**A.4 `docs/REDESIGN_PLAN.md`** (line 112 at `815be56`). Find:

````text
- `drop table inquiries` (in the FAQ milestone).
````

Replace with:

````text
- `drop table inquiries`: R5's migration `0008_faq_redesign`.
````

**A.5 `docs/REDESIGN_PLAN.md`** (line 195 at `815be56`). Find:

````text
- [ ] Migration `0008`: `map2_stations.number`; 30 legend places seeded, replacing the 5 stations
````

Replace with:

````text
- [ ] Migration `0009`: `map2_stations.number`; 30 legend places seeded, replacing the 5 stations
````

**A.6 `docs/REDESIGN_PLAN.md`** (line 234 at `815be56`). Find:

````text
- [ ] Migration drops the `inquiries` table
````

Replace with:

````text
- [ ] Migration drops the `inquiries` table
- [ ] Contact MBG card from site settings with the Figma defaults; Facebook linked in the card and the footer; `response_time` setting removed; `/admin/inquiries*` redirects to `/admin` (R5 D2, D3, D9, D14)
````


Then push, open a **draft** PR into `feat/redesign` (body linking this plan, no AI attribution),
and update the vault Handoff ("Next: R5 T1", PR link).

## Appendix A — `app/faq/page.jsx` after T2

```jsx
import FaqAccordion from "../FaqAccordion";
import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getFaqs, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQ’s — Makiling Botanic Gardens",
  description:
    "Quick answers about visiting Makiling Botanic Gardens, the garden's do's and don'ts, and how to reach the MBG team.",
};

// Figma shows "[Insert text here]" in every rule; these are the pre-R5 rules until MBG
// sends its own (R5 D6).
const DOS = [
  "Stay on marked trails and walkways",
  "Carry your trash out with you",
  "Keep a respectful distance from wildlife",
  "Follow staff and guide instructions",
  "Bring water and wear comfortable shoes",
  "Take only photos, leave only footprints",
];

const DONTS = [
  "Pick, uproot, or collect plants and seeds",
  "Feed or chase animals",
  "Litter, smoke, or start fires",
  "Play loud music or make loud noise",
  "Enter closed or restricted zones",
  "Touch labeled specimens or signage",
];

// A contact value (admin-edited) is a link only when it is a full URL or an email
// address; anything else is plain text (R5 D8).
function contactLink(value) {
  if (/^https?:\/\/\S+$/i.test(value)) return { href: value, external: true };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { href: `mailto:${value}`, external: false };
  return null;
}

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()]);

  const contact = [
    { label: "FACEBOOK MESSENGER", value: settings.contact_facebook },
    { label: "EMAIL", value: settings.contact_email },
    { label: "PHONE", value: settings.contact_phone },
    { label: "OFFICE HOURS", value: settings.office_hours },
    { label: "LOCATION", value: settings.location },
  ];

  return (
    <div className="page faq-page page--forest">
      <ForestBackdrop shade={0.69} height={3221} src="/images/forest-full.webp" />
      <SiteNav active="/faq" bookingUrl={settings.booking_url} />

      <section className="faq-head" aria-labelledby="faq-title">
        <div className="shell faq-head__inner">
          <h1 className="faq-head__title" id="faq-title">
            {/* Figma 606:1096 exported as SVG (outlined ITC Flora + texture), R5 D4. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="faq-heading-img faq-heading-img--faq"
              src="/images/faq/titles/faq.svg"
              alt="Quick answers before you ask!"
              width={974}
              height={81}
            />
          </h1>
          <p className="faq-lede">
            Questions about visiting, rentals, or bookings? Send us a message and the
            MBG team will get back to you.
          </p>
        </div>
      </section>

      <section className="faq-list" aria-label="Frequently asked questions">
        <div className="shell">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="faq-rules" aria-labelledby="rules-title">
        <div className="shell faq-rules__head">
          <h2 className="faq-rules__title" id="rules-title">
            {/* Figma 606:1101 exported as SVG, R5 D4. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="faq-heading-img faq-heading-img--rules"
              src="/images/faq/titles/rules.svg"
              alt="Do's & Don'ts"
              width={427}
              height={59}
            />
          </h2>
          <p className="faq-lede">
            Simple rules that keep the plants, the wildlife, and every visitor safe.
          </p>
        </div>
        <div className="shell faq-rules__grid">
          <div className="faq-rules__card faq-rules__card--do">
            <h3 className="faq-rules__card-title">
              <span className="faq-rules__icon" aria-hidden="true">
                ✓
              </span>
              Do
            </h3>
            <ul className="faq-rules__list">
              {DOS.map((rule) => (
                <li className="faq-rules__item" key={rule}>
                  <span className="faq-rules__dot" aria-hidden="true">
                    ✓
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="faq-rules__card faq-rules__card--dont">
            <h3 className="faq-rules__card-title">
              <span className="faq-rules__icon" aria-hidden="true">
                ✕
              </span>
              Don&apos;t
            </h3>
            <ul className="faq-rules__list">
              {DONTS.map((rule) => (
                <li className="faq-rules__item" key={rule}>
                  <span className="faq-rules__dot" aria-hidden="true">
                    ✕
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="faq-contact" aria-labelledby="contact-title">
        <div className="shell faq-contact__inner">
          <div className="faq-contact__card">
            <h2 className="faq-contact__title" id="contact-title">
              Contact MBG
            </h2>
            <dl className="faq-contact__list">
              {contact.map((row) => {
                const link = contactLink(row.value);
                return (
                  <div className="faq-contact__item" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>
                      {link ? (
                        <a
                          href={link.href}
                          {...(link.external
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
          {/* Holiday poster: fixed image in code (REDESIGN_PLAN); opens full size (R5 D7). */}
          <a
            className="faq-contact__poster"
            href="/images/faq/holiday-poster.webp"
            target="_blank"
            rel="noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/faq/holiday-poster.webp"
              alt="Makiling Botanic Gardens holiday schedule: open December 1–23 and December 26–30; closed December 24–25, December 31 and January 1."
              width={663}
              height={373}
            />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
```

## Appendix B — FAQ CSS block (`node_modules/.cache/r5/faq-block.css`)

T2's script puts this block in `app/pages.css` where the contact-card, accordion and
`.inquiries-*` rules were (before `/* --- Responsive --- */`).

```css
/* --- FAQ page (RESULT 550:774, docs/redesign/R5-faq.md) --- */
.faq-page {
  /* The forest photo is the shared ForestBackdrop (app/ForestBackdrop.jsx). */
  background-color: var(--green-deep);
  color: var(--paper);
}

/* Figma 355:799 sits 56px below the nav, with 56/48 padding (R5 D10). */
.faq-head {
  padding: 112px 0 48px;
}

.faq-head__inner,
.faq-rules__head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-head__title,
.faq-rules__title {
  margin: 0;
}

/* Curved headings are Figma SVG exports inside the heading element (R5 D4). The
   padding gives each image Figma's auto-layout box (title 104 / 90 tall), as R4 T6
   found for About's curved titles. */
.faq-heading-img {
  display: block;
  max-width: 100%;
  height: auto;
}

.faq-heading-img--faq {
  padding: 13px 0 10px;
}

.faq-heading-img--rules {
  padding: 16px 0 15px;
}

.faq-lede {
  max-width: 760px;
  margin: 0;
  color: var(--sage);
  font-size: 18px;
  line-height: 22px;
}

/* FAQ accordion (app/FaqAccordion.jsx), Figma 355:776. */
.faq-list {
  padding-block: 80px;
}

.faq {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.faq__item {
  overflow: hidden;
  border-radius: 16px;
  background: var(--cream);
}

.faq__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 22px 28px;
  border: 0;
  background: transparent;
  color: #21211c;
  font: inherit;
  font-size: 18px;
  font-weight: 600;
  line-height: 22px;
  text-align: left;
  cursor: pointer;
}

.faq__question:focus-visible {
  outline: 2px solid #2c5a36;
  outline-offset: -4px;
  border-radius: 16px;
}

.faq__mark {
  flex: none;
  color: #2c5a36;
  font-size: 22px;
  font-weight: 600;
  line-height: 27px;
}

/* Line heights are Figma's "auto" (Inter ≈1.21) rounded to whole px, so the
   boxes add up to the frame (R5 D11). Figma: 10px between the question row and
   the answer, 22px below it. */
.faq__answer {
  margin: -12px 0 0;
  padding: 0 28px 22px;
  color: #5b5b52;
  font-size: 15px;
  line-height: 18px;
}

/* Do's & Don'ts, Figma 355:705 (head) and 355:709 (cards). */
.faq-rules {
  margin-top: 5px;
}

.faq-rules__head {
  padding-block: 56px 48px;
}

.faq-rules__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  margin-top: 27px;
  padding-block: 64px 40px;
}

.faq-rules__card {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 40px;
  border-radius: 24px;
}

.faq-rules__card--do {
  background: var(--cream);
}

.faq-rules__card--dont {
  background: var(--peach);
}

.faq-rules__card-title {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  line-height: 44px;
}

.faq-rules__card--do .faq-rules__card-title {
  color: #2c5a36;
}

.faq-rules__card--dont .faq-rules__card-title {
  color: #a8452b;
}

.faq-rules__icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #2c5a36;
  color: var(--white);
  font-size: 20px;
  font-weight: 600;
}

.faq-rules__card--dont .faq-rules__icon {
  background: #a8452b;
}

.faq-rules__list {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.faq-rules__item {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #21211c;
  font-size: 17px;
  line-height: 21px;
}

.faq-rules__dot {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--white);
  color: #2c5a36;
  font-size: 13px;
  font-weight: 600;
}

.faq-rules__card--dont .faq-rules__dot {
  color: #a8452b;
}

/* Contact MBG + holiday poster, Figma 358:237. */
.faq-contact {
  margin-top: 80px;
  margin-bottom: 120px;
  padding-block: 56px;
  background: rgba(32, 46, 19, 0.46);
}

.faq-contact__inner {
  display: flex;
  align-items: center;
  gap: 84px;
}

.faq-contact__card {
  display: flex;
  flex: 0 0 544px;
  flex-direction: column;
  gap: 18px;
  padding: 32px;
}

.faq-contact__title {
  margin: 0;
  color: #ffffef;
  font-size: 26px;
  font-weight: 600;
  line-height: 31px;
}

.faq-contact__list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 422px;
  margin: 0;
}

.faq-contact__item dt {
  color: #69f587;
  font-size: 12px;
  font-weight: 600;
  line-height: 15px;
  letter-spacing: 0.04em;
}

.faq-contact__item dd {
  margin: 4px 0 0;
  color: #ffffef;
  font-size: 16px;
  line-height: 19px;
  overflow-wrap: anywhere;
}

.faq-contact__item a:hover,
.faq-contact__item a:focus-visible {
  text-decoration: underline;
}

.faq-contact__item a:focus-visible,
.faq-contact__poster:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 3px;
}

.faq-contact__poster {
  display: block;
  flex: 0 0 663px;
  overflow: hidden;
  border-radius: 10px;
  cursor: zoom-in;
}

.faq-contact__poster img {
  width: 100%;
  height: auto;
}

/* Figma frame heights at 1440 (R5 D11): the contact band is 458 tall with its
   content centred, and the footer starts 235px below it. */
@media (min-width: 1081px) {
  .faq-contact {
    display: flex;
    align-items: center;
    min-height: 458px;
    margin-bottom: 235px;
    padding-block: 41px;
  }
}

/* Between the stacked layout and the 1440 frame the poster shrinks instead of being clipped
   (R5 D12; the audit dry run found it cut off at 1081-1370). At 1440 it keeps Figma's 663. */
@media (min-width: 1081px) and (max-width: 1439px) {
  .faq-contact__inner {
    gap: 48px;
  }

  .faq-contact__poster {
    flex: 0 1 663px;
    min-width: 0;
  }
}

@media (max-width: 1080px) {
  .faq-head {
    padding-top: 72px;
  }

  .faq-contact__inner {
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
  }

  .faq-contact__card {
    flex: none;
    max-width: 544px;
    padding: 0;
  }

  .faq-contact__poster {
    flex: none;
    width: 100%;
    max-width: 663px;
  }
}

@media (max-width: 760px) {
  .faq-head {
    padding-top: 48px;
  }

  .faq-list {
    padding-block: 48px;
  }

  .faq__question {
    padding: 18px 20px;
    font-size: 16px;
  }

  .faq__answer {
    margin-top: -8px;
    padding: 0 20px 18px;
  }

  .faq-rules__head {
    padding-block: 40px 0;
  }

  .faq-rules__grid {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 24px;
    padding-block: 0 40px;
  }

  .faq-rules__card {
    padding: 28px;
  }

  .faq-rules__card-title {
    font-size: 30px;
  }
}
```

## Appendix C — `app/admin/page.jsx` after T4

```jsx
import Link from "next/link";
import { requireUser } from "../../lib/auth";
import { getSpeciesCounts } from "../../lib/species";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const user = await requireUser();

  let species = { total: 0, published: 0, hidden: 0 };
  let dbError = false;
  try {
    species = await getSpeciesCounts();
  } catch (error) {
    console.error("dashboard counts failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="dashboard">
      <h1 className="admin-title">Dashboard</h1>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <h2 className="admin-subtitle">Species &amp; Plants</h2>
      <section className="admin-cards" aria-label="Species counts">
        <Link className="admin-stat admin-stat--link" href="/admin/map/plants">
          <span className="admin-stat__value">{species.total}</span>
          <span className="admin-stat__label">Total species</span>
        </Link>
        <div className="admin-stat">
          <span className="admin-stat__value">{species.published}</span>
          <span className="admin-stat__label">Published</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__value">{species.hidden}</span>
          <span className="admin-stat__label">Hidden</span>
        </div>
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--secondary" href="/admin/map">
          Manage map &amp; plants
        </Link>
      </p>
    </AdminShell>
  );
}
```

## Appendix D — `node_modules/.cache/r5/r5_css.py`

```python
# R5 CSS edits for app/pages.css (docs/redesign/R5-faq.md). Not committed.
# python3 -I r5_css.py t2 app/pages.css <faq-block.css>   (T2: public FAQ/inquiry rules)
# python3 -I r5_css.py t4 app/pages.css                   (T4: admin inbox rules)
# Each cut deletes the lines from the start anchor up to (not including) the end anchor,
# then keeps exactly one blank line before the end anchor. Every anchor must match
# exactly one whole line, or the script stops without writing.
import sys

mode, path = sys.argv[1], sys.argv[2]
lines = open(path, encoding="utf-8").read().split("\n")


def find(text):
    hits = [i for i, line in enumerate(lines) if line == text]
    if len(hits) != 1:
        sys.exit(f"STOP: anchor {text!r} matches {len(hits)} lines (want 1); nothing written")
    return hits[0]


def cut(start, end, insert=()):
    s, e = find(start), find(end)
    if e <= s:
        sys.exit(f"STOP: {end!r} is not after {start!r}; nothing written")
    removed = e - s
    new = list(insert)
    if new and new[-1] != "":
        new.append("")
    lines[s:e] = new
    # one blank line between the previous content and what follows
    if s > 0 and lines[s - 1] != "" and (not new or new[0] != ""):
        lines.insert(s, "")
    print(f"cut {start!r} .. {end!r}: {removed} lines out, {len(new)} in")


def replace(old, new):
    text = "\n".join(lines)
    if text.count(old) != 1:
        sys.exit(f"STOP: {old!r} occurs {text.count(old)} times (want 1); nothing written")
    lines[:] = text.replace(old, new).split("\n")
    print(f"replaced {old.splitlines()[0]!r}…")


if mode == "t2":
    block = open(sys.argv[3], encoding="utf-8").read().rstrip("\n").split("\n")
    # bottom-up, so earlier anchors are untouched by later cuts
    replace(
        "  .about-intro__media img {\n    height: auto;\n    aspect-ratio: 4096 / 2731;\n  }\n\n"
        "  .rules__card {\n    padding: 28px;\n  }\n}",
        "  .about-intro__media img {\n    height: auto;\n    aspect-ratio: 4096 / 2731;\n  }\n}",
    )
    replace("  .grid--4,\n  .rules,\n  .field-row {", "  .grid--4 {")
    cut("/* --- Contact card --- */", "/* --- Responsive --- */", block)
    cut(".checkbox-row {", ".field__error {")
    cut("/* --- Do's & Don'ts --- */", ".safety {")
    replace(
        "/* Styles for the public pages (about, species, do's & don'ts, inquiries)",
        "/* Styles for the public pages (about, species, FAQ)",
    )
elif mode == "t4":
    replace(
        "@media (max-width: 860px) {\n  .admin-detail {\n    grid-template-columns: 1fr;\n  }\n\n  .admin-topbar__inner {",
        "@media (max-width: 860px) {\n  .admin-topbar__inner {",
    )
    cut(".admin-pager {", ".admin-panel {")
    cut(".admin-badge--new {", ".admin-badge--confirmed {")
    cut(".admin-tablewrap {", ".admin-badge {")
    cut(".admin-filters {", ".admin-field {")
else:
    sys.exit("usage: r5_css.py t2|t4 <pages.css> [<block.css>]")

open(path, "w", encoding="utf-8").write("\n".join(lines))
print(f"wrote {path}: {len(lines)} lines")
```

## Appendix E — `node_modules/.cache/r5/measure.mjs`

```js
// R5 layout check for /faq. Not committed (lives in node_modules/.cache/r5/).
// Run it through r5.sh (Appendix G): bash node_modules/.cache/r5/r5.sh measure <width> [<png>|-] [<path>]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url, widthArg = "1440", shot] = process.argv.slice(2);
const width = Number(widthArg);

// Expected boxes at 1440 (Figma frame 550:774): [selector, x, y, w, h, tolerance].
// null = not checked. x is 80 where Figma has 76 (frames at x -4; R5 deviation 2).
const EXPECT = [
  [".nav", 0, 0, 1440, 118, 2],
  [".faq-head", 0, 118, 1440, 320, 6],
  [".faq-head .faq-heading-img", 80, 230, 974, 104, 6],
  [".faq-head .faq-lede", 80, 346, 760, 44, 6],
  [".faq-list", 0, 438, 1440, 597, 8],
  [".faq__item", 80, 517, 1280, 99, 4],
  [".faq__item:nth-child(2)", 80, 630, 1280, 71, 4],
  [".faq__item:nth-child(5)", 80, 885, 1280, 71, 6],
  [".faq-rules__head", 0, 1042, 1440, 228, 8],
  [".faq-rules__head .faq-heading-img", 80, 1098, 427, 90, 8],
  [".faq-rules__grid", 0, 1297, 1440, 516, 8],
  [".faq-rules__card--do", 80, 1361, 624, 412, 8],
  [".faq-rules__card--dont", 736, 1361, 624, 412, 8],
  [".faq-contact", 0, 1893, 1440, 458, 8],
  [".faq-contact__card", 80, null, 544, null, 4],
  [".faq-contact__poster", 708, 1934, 663, 373, 8],
  // The footer box starts 27px above Figma's band box (2586): the band export spills over (R0 T4).
  [".footer", 0, 2559, 1440, 662, 8],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
// Load lazy images (the footer logo) before checks and shots (vault trap): make every image
// eager and wait until each one has loaded or failed.
await page.evaluate(() =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; });
    }),
  ),
);
await page.waitForLoadState("networkidle");
const data = await page.evaluate((sels) => {
  const box = (el) => {
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height) };
  };
  const boxes = {};
  for (const s of sels) {
    const el = document.querySelector(s);
    boxes[s] = el ? box(el) : null;
  }
  const overflow = [...document.querySelectorAll(".page *")]
    .filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && el.getClientRects().length)
    .filter((el) => !el.closest(".forest-backdrop, .footer__band"))
    .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`)
    .slice(0, 20);
  const headings = [...document.querySelectorAll("h1, h2, h3")].map((h) => {
    const img = h.querySelector("img");
    return `${h.tagName}: ${(h.textContent.trim() || (img && img.alt) || "").replace(/\s+/g, " ")}`;
  });
  const images = [...document.querySelectorAll(".page img")]
    .filter((i) => !i.closest(".forest-backdrop"))
    .map((i) => `${i.getAttribute("src")} alt="${i.alt}" ok=${i.complete && i.naturalWidth > 0}`);
  const links = [...document.querySelectorAll(".faq-contact a, .footer__col--contact a")].map(
    (a) => `${a.textContent.trim() || `[image: ${a.querySelector("img")?.alt.slice(0, 40)}…]`} -> ${a.getAttribute("href")} target=${a.getAttribute("target")}`,
  );
  return { pageHeight: document.documentElement.scrollHeight, boxes, overflow, headings, images, links };
}, EXPECT.map((e) => e[0]));

const heightOk = Math.abs(data.pageHeight - 3221) <= 12;
console.log(`width ${width}, page height ${data.pageHeight}` + (width === 1440 && url.endsWith("/faq") ? ` ${heightOk ? "PASS" : "FAIL"} (Figma 3221 ±12)` : ""));
let passed = 0;
for (const [sel, x, y, w, h, tol] of EXPECT) {
  const b = data.boxes[sel];
  if (!b) { console.log(`MISSING ${sel}`); continue; }
  if (width !== 1440) { console.log(`  ${sel} ${JSON.stringify(b)}`); continue; }
  const bad = [["x", x], ["y", y], ["w", w], ["h", h]]
    .filter(([k, v]) => v !== null && Math.abs(b[k] - v) > tol)
    .map(([k, v]) => `${k}=${b[k]} (want ${v}±${tol})`);
  if (!bad.length) passed += 1;
  console.log(`${bad.length ? "FAIL" : "PASS"} ${sel} ${JSON.stringify(b)} ${bad.join(" ")}`);
}
if (width === 1440) console.log(`rows: ${passed} PASS, ${EXPECT.length - passed} FAIL or MISSING`);
console.log(`overflow past the viewport: ${data.overflow.length ? data.overflow.join(", ") : "none"}`);
console.log("headings:\n  " + data.headings.join("\n  "));
console.log("images:\n  " + data.images.join("\n  "));
console.log("contact links:\n  " + data.links.join("\n  "));
if (shot) { await page.screenshot({ path: shot, fullPage: true }); console.log(`screenshot ${shot}`); }
await browser.close();
```

## Appendix F — `node_modules/.cache/r5/admin-shot.mjs`

```js
// R5 admin check: sign in, report where the sign-in lands, the admin nav, the dashboard
// stats and the settings fields, and screenshot the dashboard and settings pages.
// Not committed (lives in node_modules/.cache/r5/). Run it through r5.sh (Appendix G):
//   bash node_modules/.cache/r5/r5.sh admin <out-prefix>
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [base, email, password, out] = process.argv.slice(2);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${base}/admin/login`, { waitUntil: "networkidle" });
await page.fill('input[name="email"]', email);
await page.fill('input[name="password"]', password);
await Promise.all([page.waitForURL((u) => !u.pathname.startsWith("/admin/login")), page.click('button[type="submit"]')]);
console.log(`after sign-in: ${new URL(page.url()).pathname}`);
await page.goto(`${base}/admin`, { waitUntil: "networkidle" });
const nav = await page.$$eval(".admin-nav__link", (as) => as.map((a) => a.textContent.trim()));
console.log(`admin nav: ${nav.join(" | ")}`);
const stats = await page.$$eval(".admin-stat__label", (s) => s.map((e) => e.textContent.trim()));
console.log(`dashboard stats: ${stats.join(" | ")}`);
await page.screenshot({ path: `${out}-admin-1440.png`, fullPage: true });
await page.goto(`${base}/admin/settings`, { waitUntil: "networkidle" });
const fields = await page.$$eval(".admin-field__label", (s) => s.map((e) => e.textContent.trim()));
console.log(`settings fields: ${fields.join(" | ")}`);
await page.screenshot({ path: `${out}-settings-1440.png`, fullPage: true });
await page.goto(`${base}/admin/inquiries`, { waitUntil: "networkidle" });
console.log(`/admin/inquiries lands on: ${new URL(page.url()).pathname}`);

// Flows: each prints the toast text it waited for (AdminToast: p.admin-toast__text).
const toast = async () => (await page.locator(".admin-toast__text").first().waitFor({ timeout: 10000 }).then(
  () => page.locator(".admin-toast__text").first().textContent(), () => "(no toast)")).trim();
const publicFaqs = async () => {
  await page.goto(`${base}/faq`, { waitUntil: "networkidle" });
  const qs = await page.$$eval(".faq__question > span:first-child", (s) => s.map((e) => e.textContent.trim()));
  return `${qs.length} items, last "${qs[qs.length - 1]}"`;
};
// 1. Save the settings form unchanged.
await page.goto(`${base}/admin/settings`, { waitUntil: "networkidle" });
await page.click('form.admin-panel button[type="submit"]');
console.log(`settings save toast: ${await toast()}`);
// 2. Add a FAQ, see it last on /faq, delete it, see /faq back to its old count.
await page.goto(`${base}/admin/faqs`, { waitUntil: "networkidle" });
await page.fill('.admin-faq-add input[name="question"]', "R5 test?");
await page.fill('.admin-faq-add textarea[name="answer"]', "Yes.");
await page.click('.admin-faq-add button[type="submit"]');
console.log(`faq add toast: ${await toast()}`);
console.log(`/faq after add: ${await publicFaqs()}`);
await page.goto(`${base}/admin/faqs`, { waitUntil: "networkidle" });
const row = page.locator("li.admin-faq").filter({ has: page.locator('input[name="question"][value="R5 test?"]') });
await Promise.all([page.waitForURL(/notice=faq-deleted/), row.getByRole("button", { name: "Delete" }).click()]);
console.log(`faq delete toast: ${await toast()}`);
console.log(`/faq after delete: ${await publicFaqs()}`);
// 3. The plant and station lists render and their badges keep their colours.
for (const path of ["/admin/map/plants", "/admin/map/stations"]) {
  await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
  const cards = await page.locator("li.admin-card").count();
  const badge = await page.locator(".admin-badge").first().evaluate((b) => {
    const s = getComputedStyle(b);
    return `${b.className} bg ${s.backgroundColor} color ${s.color}`;
  });
  console.log(`${path}: ${cards} cards, first badge ${badge}`);
}
await browser.close();
```

## Appendix G — `node_modules/.cache/r5/r5.sh`

```bash
#!/usr/bin/env bash
# R5 test helper (docs/redesign/R5-faq.md, Appendix G). Not committed: it lives in
# node_modules/.cache/r5/. Every Bash tool call starts a new shell, so this script sets the
# whole environment itself; never rely on an `export` from an earlier call.
#
#   bash node_modules/.cache/r5/r5.sh <command> [args]
#
# Anyone (grunt or main):
#   serve                      stop :3001, npm run build, start next on 127.0.0.1:3001
#   stop                       stop the :3001 server
#   measure <width> [<png>|-] [<path>]   layout check (default path /faq); <png> = full-page shot
#   admin <out-prefix>         sign in, report landing/nav/stats/fields, shoot admin + settings
#   routes                     redirect / API / sign-in checks
#   states                     /faq accordion, keyboard, focus ring and poster checks (PASS/FAIL)
#   compare <old> <new> <task-dir> <task> [<figma-json>]   scripts/evidence/compare.sh for /faq
# Main session only (grunt's rules forbid Docker and db:migrate/db:seed):
#   db-up                      start r5-pg on 127.0.0.1:5433, migrate, seed, add a test inquiry
#   migrate                    npm run db:migrate against r5-pg
#   sql "<statement>"          psql against r5-pg
#   db-down                    stop r5-pg (it was started with --rm, so it is deleted)
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
H=node_modules/.cache/r5
DB=postgres://mbg:mbgpass@127.0.0.1:5433/mbg
BASE=http://127.0.0.1:3001
export DATABASE_URL=$DB          # overrides .env.local (Next never replaces a set variable)
export CHROMIUM=/usr/bin/chromium-browser
PLAYWRIGHT_MODULE=$(dirname "$(find ~/.npm/_npx -path '*/node_modules/playwright/package.json' 2>/dev/null | head -1)")
if [ ! -f "$PLAYWRIGHT_MODULE/package.json" ]; then
  echo "STOP: no Playwright in ~/.npm/_npx; run 'npx -y playwright --version' once, then retry"; exit 1
fi
export PLAYWRIGHT_MODULE

cmd=${1:-}
shift || true
case "$cmd" in
  stop)
    pkill -f '[n]ext start -p 3001' || true
    ;;
  serve)
    pkill -f '[n]ext start -p 3001' || true
    if ! npm run build >"$H/build.log" 2>&1; then tail -40 "$H/build.log"; exit 1; fi
    echo "--- build OK; last 15 lines of $H/build.log ---"; tail -15 "$H/build.log"; echo "---"
    setsid npx next start -p 3001 -H 127.0.0.1 >"$H/serve.log" 2>&1 </dev/null &
    for _ in $(seq 60); do
      if curl -sf -o /dev/null "$BASE/faq"; then echo "serving $(git rev-parse --short HEAD)$(git diff --quiet HEAD || echo ' + uncommitted changes') on $BASE"; exit 0; fi
      sleep 1
    done
    echo "STOP: the server did not answer on $BASE/faq"; tail -20 "$H/serve.log"; exit 1
    ;;
  measure)
    shot=${2:-}; [ "$shot" = "-" ] && shot=""
    node "$H/measure.mjs" "$BASE${3:-/faq}" "${1:?width}" $shot
    ;;
  admin)
    node "$H/admin-shot.mjs" "$BASE" admin@example.test r5-test-pass "${1:?out-prefix}"
    ;;
  states)
    node "$H/states.mjs" "$BASE/faq"
    ;;
  routes)
    for p in /admin/inquiries /admin/inquiries/3 /inquiries /dos-and-donts; do
      echo "$p: $(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$BASE$p")"
    done
    echo "POST /api/inquiries: $(curl -s -o /dev/null -w '%{http_code}' -X POST -H 'content-type: application/json' -d '{}' "$BASE/api/inquiries")"
    echo "GET /admin signed out: $(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$BASE/admin")"
    ;;
  compare)
    old=${1:?old ref} new=${2:?new ref} dir=${3:?task dir} task=${4:?task}
    pkill -f '[n]ext start -p 3001' || true
    if [ -n "${5:-}" ]; then
      FIGMA_CONFIG=$5 scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" faq=/faq
    else
      scripts/evidence/compare.sh "$old" "$new" "$dir" "$task" faq=/faq
    fi
    ;;
  db-up)
    if ! docker ps --format '{{.Names}}' | grep -qx r5-pg; then
      docker run -d --rm --name r5-pg -e POSTGRES_USER=mbg -e POSTGRES_PASSWORD=mbgpass \
        -e POSTGRES_DB=mbg -p 127.0.0.1:5433:5432 postgres:17-alpine >/dev/null
    fi
    timeout 60 bash -c 'until docker exec r5-pg pg_isready -U mbg -q; do sleep 1; done'
    npm run -s db:migrate
    ADMIN_EMAIL=admin@example.test ADMIN_PASSWORD=r5-test-pass ADMIN_NAME="R5 test" npm run -s db:seed
    docker exec r5-pg psql -U mbg -d mbg -c \
      "insert into inquiries (name, email, message) values ('R5 test', 'r5@example.test', 'baseline row')"
    ;;
  migrate)
    npm run -s db:migrate
    ;;
  sql)
    docker exec r5-pg psql -U mbg -d mbg -c "${1:?statement}"
    ;;
  db-down)
    docker stop r5-pg
    ;;
  *)
    sed -n 2,20p "$0"; exit 2
    ;;
esac
```

## Appendix H — `docs/evidence/r5/t2/t2-figma.json` (T2 step 7)

Replace `<T1>` and `<T2>` with the two code-commit hashes; nothing else changes.

```json
{
  "task": "t2",
  "title": "R5 FAQ page",
  "oldRef": "<T1>",
  "newRef": "<T2>",
  "pages": [
    {
      "name": "faq",
      "old": "/faq",
      "new": "/faq",
      "label": "/faq",
      "figma": "figma-src/r5-figma-faq.jpg",
      "figmaNode": "FAQ 550:774",
      "regions": [
        {
          "title": "Header",
          "old": {
            "sel": ".page-header"
          },
          "new": {
            "sel": ".faq-head"
          },
          "figma": {
            "rect": [
              0,
              118,
              1440,
              320
            ]
          },
          "oldText": "\"FAQ’s\" h1 with an eyebrow and a short lede.",
          "newText": "Figma SVG title (D4) and Figma subtitle (D5); 112px top padding.",
          "figmaText": "355:799 + 606:1096 TEXT_PATH, Flora Bold 64, #E9E991, texture."
        },
        {
          "title": "FAQ accordion",
          "old": {
            "sel": ".inquiries-faq"
          },
          "new": {
            "sel": ".faq-list"
          },
          "figma": {
            "rect": [
              0,
              437,
              1440,
              598
            ]
          },
          "oldText": "Eyebrow + \"Quick answers before you ask\" heading above cream cards.",
          "newText": "Cards only (the title is above): 99 open / 71 closed, gap 14.",
          "figmaText": "355:772: five #E9E991 cards, radius 16, padding 22/28."
        },
        {
          "title": "Do's & Don'ts",
          "old": {
            "sel": ".inquiries-rules"
          },
          "new": {
            "sel": ".faq-rules"
          },
          "figma": {
            "rect": [
              0,
              1042,
              1440,
              771
            ]
          },
          "oldText": "Eyebrow + Flora heading, 112px gap before the cards.",
          "newText": "SVG title, subtitle, cards 624x412 at y 1361 (pre-R5 rule texts, D6).",
          "figmaText": "355:705 + 355:709: cream Do / peach Don't cards, 6 rules each."
        },
        {
          "title": "Contact + poster",
          "old": {
            "sel": ".inquiries-form-section"
          },
          "new": {
            "sel": ".faq-contact"
          },
          "figma": {
            "rect": [
              0,
              1893,
              1440,
              458
            ]
          },
          "oldText": "Inquiry form, contact card and response-time card.",
          "newText": "Contact MBG from site settings (old placeholders until T5: plain text); holiday poster 663x373 opening full size.",
          "figmaText": "358:237: Contact MBG card + holiday poster (529:362), band rgba(32,46,19,.46)."
        }
      ]
    }
  ]
}
```

## Appendix I — `docs/evidence/r5/t6/t6-figma.json` (T6 step 5)

Replace `<LAST>` with the last code-commit hash; nothing else changes.

```json
{
  "task": "t6",
  "title": "R5 FAQ, whole milestone",
  "oldRef": "815be56",
  "newRef": "<LAST>",
  "pages": [
    {
      "name": "faq",
      "old": "/faq",
      "new": "/faq",
      "label": "/faq",
      "figma": "../t2/figma-src/r5-figma-faq.jpg",
      "figmaNode": "FAQ 550:774",
      "regions": [
        {
          "title": "Header",
          "old": {
            "sel": ".page-header"
          },
          "new": {
            "sel": ".faq-head"
          },
          "figma": {
            "rect": [
              0,
              118,
              1440,
              320
            ]
          },
          "oldText": "\"FAQ’s\" h1 with an eyebrow and a short lede.",
          "newText": "Figma SVG title (D4) and Figma subtitle (D5); 112px top padding.",
          "figmaText": "355:799 + 606:1096 TEXT_PATH, Flora Bold 64, #E9E991, texture."
        },
        {
          "title": "FAQ accordion",
          "old": {
            "sel": ".inquiries-faq"
          },
          "new": {
            "sel": ".faq-list"
          },
          "figma": {
            "rect": [
              0,
              437,
              1440,
              598
            ]
          },
          "oldText": "Eyebrow + \"Quick answers before you ask\" heading above cream cards.",
          "newText": "Cards only (the title is above): 99 open / 71 closed, gap 14.",
          "figmaText": "355:772: five #E9E991 cards, radius 16, padding 22/28."
        },
        {
          "title": "Do's & Don'ts",
          "old": {
            "sel": ".inquiries-rules"
          },
          "new": {
            "sel": ".faq-rules"
          },
          "figma": {
            "rect": [
              0,
              1042,
              1440,
              771
            ]
          },
          "oldText": "Eyebrow + Flora heading, 112px gap before the cards.",
          "newText": "SVG title, subtitle, cards 624x412 at y 1361 (pre-R5 rule texts, D6).",
          "figmaText": "355:705 + 355:709: cream Do / peach Don't cards, 6 rules each."
        },
        {
          "title": "Contact + poster",
          "old": {
            "sel": ".inquiries-form-section"
          },
          "new": {
            "sel": ".faq-contact"
          },
          "figma": {
            "rect": [
              0,
              1893,
              1440,
              458
            ]
          },
          "oldText": "Inquiry form, contact card and response-time card.",
          "newText": "Contact MBG from site settings (Figma values after migration 0008), Facebook and email as links; holiday poster 663x373 opening full size.",
          "figmaText": "358:237: Contact MBG card + holiday poster (529:362), band rgba(32,46,19,.46)."
        }
      ]
    }
  ]
}
```

## Appendix J — `node_modules/.cache/r5/states.mjs`

```js
// R5 interaction states for /faq at 1440: accordion clicks, keyboard, focus ring, poster link.
// Not committed (lives in node_modules/.cache/r5/). Run it through r5.sh (Appendix G):
//   bash node_modules/.cache/r5/r5.sh states
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const [url] = process.argv.slice(2);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
const q = page.locator(".faq__question");
const state = async () =>
  (await q.evaluateAll((bs) => bs.map((b) => `${b.getAttribute("aria-expanded") === "true" ? "open" : "closed"}${b.querySelector(".faq__mark").textContent}`))).join(" ");
const check = (name, got, want) => console.log(`${got === want ? "PASS" : "FAIL"} ${name}: ${got}${got === want ? "" : ` (want ${want})`}`);

check("on load", await state(), "open− closed+ closed+ closed+ closed+");
await q.nth(1).click();
check("click question 2", await state(), "closed+ open− closed+ closed+ closed+");
await q.nth(1).click();
check("click question 2 again", await state(), "closed+ closed+ closed+ closed+ closed+");

// Keyboard: Tab from the top of the page until question 1 has focus, then Enter.
let tabs = 0;
while (tabs < 80 && !(await q.nth(0).evaluate((b) => b === document.activeElement))) {
  await page.keyboard.press("Tab");
  tabs += 1;
}
check("Tab reaches question 1", tabs < 80 ? "yes" : "no", "yes");
const ring = await q.nth(0).evaluate((b) => { const s = getComputedStyle(b); return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`; });
check("focus ring on question 1", ring, "solid 2px rgb(44, 90, 54)");
await page.keyboard.press("Enter");
check("Enter opens question 1", await state(), "open− closed+ closed+ closed+ closed+");
await page.keyboard.press("Tab");
check("Tab moves to question 2", String(await q.nth(1).evaluate((b) => b === document.activeElement)), "true");
await page.keyboard.press("Enter");
check("Enter opens question 2", await state(), "closed+ open− closed+ closed+ closed+");

const poster = page.locator(".faq-contact__poster");
check("poster href", await poster.getAttribute("href"), "/images/faq/holiday-poster.webp");
check("poster target", await poster.getAttribute("target"), "_blank");
check("poster cursor", await poster.evaluate((a) => getComputedStyle(a).cursor), "zoom-in");
const [tab] = await Promise.all([page.context().waitForEvent("page"), poster.click()]);
await tab.waitForLoadState();
check("poster click opens", new URL(tab.url()).pathname, "/images/faq/holiday-poster.webp");
await browser.close();
```
