# R0 T7: figma-fidelity auditor, "Sources of truth" before and after

Nothing changes on screen. This records the auditor's source-of-truth section before (`HEAD` at T7 start, `3842221`) and after (the T7 commit). New Claude Code copy: `.claude/agents/figma-fidelity.md`, same body.

## Before (`git show HEAD:.opencode/agents/figma-fidelity.md`, lines 17–31)

```md
## Sources of truth (in order)

1. **`docs/REBRAND_PLAN.md`** — the current page → Figma node map and the **Decisions**
   section (cut pages, external booking link, display-font lookalike, placeholders). Anything
   listed there as an accepted decision is an **accepted deviation** — never report it as a
   failure; mark it `ACCEPTED` and cite the decision.
2. **Figma** — file key `rMr6PAgg6ZPWsDdQwbPGgk`, canvas
   **"UPDATED HIFRAME [w/ prototype]"** (`267:179`). Fetch frames with the Figma MCP tool
   `get_figma_data` (pass `fileKey` and the page's `nodeId`). Use a deep `depth` (e.g. 12+) so
   text values and styles are included.
3. **The repository** — read the page and its components under `app/`, and the styles in
   `app/globals.css` and `app/pages.css` (design tokens, type sizes, spacing).

> The legacy **"HI-FRAME"** canvas (`85:2`) and `docs/PAGES_SPEC.md` describe the pre-rebrand
> site. Do **not** audit against them.
```

## After (`.opencode/agents/figma-fidelity.md`, lines 17–31)

```md
## Sources of truth (in order)

1. **`docs/REDESIGN_PLAN.md`** — the **Decisions** and **Accepted deviations** sections, plus
   the milestone plan in `docs/redesign/`. Anything listed there as an accepted decision is an
   **accepted deviation** — never report it as a failure; mark it `ACCEPTED` and cite the decision.
2. **Figma** — file key `rMr6PAgg6ZPWsDdQwbPGgk`, canvas `267:179`, section **`546:225` "RESULT"**.
   Fetch frames with the Figma MCP tool
   `get_figma_data` (pass `fileKey` and the page's `nodeId`). Use a deep `depth` (e.g. 12+) so
   text values and styles are included.
3. **The repository** — read the page and its components under `app/`, and the styles in
   `app/globals.css` and `app/pages.css` (design tokens, type sizes, spacing).

> `docs/REBRAND_PLAN.md` and `docs/PAGES_SPEC.md` are historical (pre-redesign). The legacy
> **"HI-FRAME"** canvas (`85:2`) and `docs/PAGES_SPEC.md` describe the pre-rebrand
> site. Do **not** audit against them.
```

## `git diff` (`.opencode/agents/figma-fidelity.md`)

```diff
diff --git a/.opencode/agents/figma-fidelity.md b/.opencode/agents/figma-fidelity.md
index 46d34d9..b67b25e 100644
--- a/.opencode/agents/figma-fidelity.md
+++ b/.opencode/agents/figma-fidelity.md
@@ -16,18 +16,18 @@ report, precisely, where they differ. You never change code and never run shell
 
 ## Sources of truth (in order)
 
-1. **`docs/REBRAND_PLAN.md`** — the current page → Figma node map and the **Decisions**
-   section (cut pages, external booking link, display-font lookalike, placeholders). Anything
-   listed there as an accepted decision is an **accepted deviation** — never report it as a
-   failure; mark it `ACCEPTED` and cite the decision.
-2. **Figma** — file key `rMr6PAgg6ZPWsDdQwbPGgk`, canvas
-   **"UPDATED HIFRAME [w/ prototype]"** (`267:179`). Fetch frames with the Figma MCP tool
+1. **`docs/REDESIGN_PLAN.md`** — the **Decisions** and **Accepted deviations** sections, plus
+   the milestone plan in `docs/redesign/`. Anything listed there as an accepted decision is an
+   **accepted deviation** — never report it as a failure; mark it `ACCEPTED` and cite the decision.
+2. **Figma** — file key `rMr6PAgg6ZPWsDdQwbPGgk`, canvas `267:179`, section **`546:225` "RESULT"**.
+   Fetch frames with the Figma MCP tool
    `get_figma_data` (pass `fileKey` and the page's `nodeId`). Use a deep `depth` (e.g. 12+) so
    text values and styles are included.
 3. **The repository** — read the page and its components under `app/`, and the styles in
    `app/globals.css` and `app/pages.css` (design tokens, type sizes, spacing).
 
-> The legacy **"HI-FRAME"** canvas (`85:2`) and `docs/PAGES_SPEC.md` describe the pre-rebrand
+> `docs/REBRAND_PLAN.md` and `docs/PAGES_SPEC.md` are historical (pre-redesign). The legacy
+> **"HI-FRAME"** canvas (`85:2`) and `docs/PAGES_SPEC.md` describe the pre-rebrand
 > site. Do **not** audit against them.
 
 ### Page → Figma node map (from `docs/REBRAND_PLAN.md`)
```

## Claude Code copy (`.claude/agents/figma-fidelity.md`), frontmatter

```yaml
---
name: figma-fidelity
description: Read-only audit of implemented pages against the Figma "UPDATED HIFRAME" design. Compares structure, copy, colors, font sizes/weights, spacing and states, then reports mismatches. Use after any change to a page or shared component that has a Figma design.
tools: Read, Grep, Glob, mcp__figma__get_figma_data, mcp__figma__download_figma_images
---
```

Body check: the `.claude` and `.opencode` bodies after the frontmatter are identical (`diff` empty).

## Follow-up: node map, citations and typeface repointed at RESULT

The two planned edits left the page → node map (REBRAND nodes), the `ACCEPTED` citation rule and the "Fleur De Leah" typeface rule unchanged, and the `description` still named "UPDATED HIFRAME". The follow-up repoints them at RESULT, using the page instances listed in `docs/REDESIGN_PLAN.md` → *Source of truth* and the nav and footer nodes from `docs/redesign/R0-foundation.md`. The `.claude` copy was regenerated, and its body is still identical (`diff` empty).

```diff
diff --git a/.opencode/agents/figma-fidelity.md b/.opencode/agents/figma-fidelity.md
index b67b25e..a71595f 100644
--- a/.opencode/agents/figma-fidelity.md
+++ b/.opencode/agents/figma-fidelity.md
@@ -1,5 +1,5 @@
 ---
-description: Read-only audit of implemented pages against the Figma "UPDATED HIFRAME" design. Compares structure, copy, colors, font sizes/weights, spacing and states, then reports mismatches. Use after any change to a page or shared component that has a Figma design.
+description: Read-only audit of implemented pages against the Figma RESULT design (section 546:225). Compares structure, copy, colors, font sizes/weights, spacing and states, then reports mismatches. Use after any change to a page or shared component that has a Figma design.
 mode: subagent
 permissions:
   - action: edit
@@ -17,7 +17,7 @@ report, precisely, where they differ. You never change code and never run shell
 ## Sources of truth (in order)
 
 1. **`docs/REDESIGN_PLAN.md`** — the **Decisions** and **Accepted deviations** sections, plus
-   the milestone plan in `docs/redesign/`. Anything listed there as an accepted decision is an
+   the milestone plan in `docs/redesign/` (its Decisions and **Intended deviations**). Anything listed there as an accepted decision is an
    **accepted deviation** — never report it as a failure; mark it `ACCEPTED` and cite the decision.
 2. **Figma** — file key `rMr6PAgg6ZPWsDdQwbPGgk`, canvas `267:179`, section **`546:225` "RESULT"**.
    Fetch frames with the Figma MCP tool
@@ -30,19 +30,25 @@ report, precisely, where they differ. You never change code and never run shell
 > **"HI-FRAME"** canvas (`85:2`) and `docs/PAGES_SPEC.md` describe the pre-rebrand
 > site. Do **not** audit against them.
 
-### Page → Figma node map (from `docs/REBRAND_PLAN.md`)
+### Page → Figma node map (from `docs/REDESIGN_PLAN.md` → *Source of truth*)
 
-| Page | Route | Figma node |
-|------|-------|------------|
-| Home | `/` | `270:393` |
-| Explore the Map | `/map` | `300:659` |
-| About | `/about` | `300:124` |
-| Species & Plants | `/species` | `347:529` |
-| Inquiries (Do's & Don'ts + FAQ + form) | `/inquiries` | `354:596` |
-| Shared components (nav, CTAs, footer) | — | `300:123` (nav `358:340`, footer `347:729`) |
+| Page | Route | Figma node (RESULT instance) |
+|------|-------|------------------------------|
+| Landing | `/` | `550:770` |
+| Explore the Map | `/map2`, `/map` | `550:771` |
+| About Us | `/about` | `550:772` |
+| Species and Plants | `/species` | `550:773` |
+| FAQ (Figma frame "INQUIRIES") | `/faq` | `550:774` |
+| Nav (component) | all pages | `358:340`; Book Now `293:24` |
+| Footer | inner pages | band + New Footer `662:6865` (About), `662:6938` (Species), `662:7011` (FAQ), `506:689` (Map); New Footer component `662:6401`; Landing (no band) `506:717` |
 
-Removed by decision: `/rentals`, `/getting-here`, `/nearby`, `/book` (external form link
-instead), `/dos-and-donts` (merged into `/inquiries`). Do not audit them.
+The milestone plans in `docs/redesign/` list finer nodes (e.g. the forest backdrop per page) and
+say which parts of each page a milestone has built; audit only those parts unless asked
+otherwise. Until R1 the maps keep their pre-redesign content; until R3/R4/R5 the Landing, About
+and FAQ bodies do too. Only their nav, footer and backdrop follow RESULT.
+
+Not audited: `/rentals`, `/getting-here`, `/nearby`, `/book` (external form link instead),
+and the redirects `/inquiries` and `/dos-and-donts` (both 308 to `/faq`).
 
 If the request does not name pages, audit the public rows above (not `/admin/*`).
 
@@ -82,7 +88,8 @@ Then, per page, a table:
 Verdicts: `MATCH`, `MISMATCH`, `PARTIAL`, `ACCEPTED`, `UNKNOWN`.
 - `MISMATCH` / `PARTIAL` → include the file and line (e.g. `app/about/page.jsx:42`).
 - `UNKNOWN` → say exactly what could not be determined and why.
-- `ACCEPTED` → cite the `docs/REBRAND_PLAN.md` decision it falls under.
+- `ACCEPTED` → cite the `docs/REDESIGN_PLAN.md` decision or accepted deviation, or the milestone
+  plan's decision or intended deviation (`docs/redesign/R<n>-*.md`), it falls under.
 
 End with:
 
@@ -101,5 +108,5 @@ End with:
 - Report only differences that matter for fidelity; do not list matches page-by-page beyond
   the table (keep it skimmable), but always include every mismatch with a location.
 - Be explicit when the implementation intentionally diverges per a documented decision.
-- The display typeface is **Fleur De Leah** standing in for the commercial **ITC Flora** — a
-  documented deviation. Report size/weight/spacing differences, not the family swap.
+- The display typeface is **ITC Flora** (Flora Std Medium/Bold, `--font-display`, self-hosted in
+  `app/layout.jsx`), as in Figma. A heading set in Inter where Figma has Flora is a finding.
```
