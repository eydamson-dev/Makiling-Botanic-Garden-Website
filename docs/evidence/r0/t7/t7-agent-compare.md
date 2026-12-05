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
