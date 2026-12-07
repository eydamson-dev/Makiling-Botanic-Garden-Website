---
name: plan-milestone
description: Plan a RESULT redesign milestone (R0–R5 or Ship) and deliver the complete draft plan file (docs/redesign/R<n>-<name>.md) for the owner's approval. Use when the owner types /plan-milestone <R#> or asks to start the planning stage of a redesign milestone.
disable-model-invocation: true
argument-hint: "<milestone, e.g. R1> or a short description of the requirement change"
---

# Plan a milestone

Target: **$ARGUMENTS**

If the target above is empty, ask the owner which milestone or requirement change to plan, and stop. Do
not guess it from the Handoff.

Follow `docs/REDESIGN_PLAN.md` → "Workflow — one planning session, then one session per task", steps 1–4. Use the grunt agent
(`.claude/agents/grunt.md`) for every mechanical step: searches, inventories, reading configs and scripts,
running commands. Keep the design decisions and the plan itself for yourself. Change nothing in the repo
before approval except the draft plan file in the working tree (step 4).

## 1. Read

AGENTS.md; `docs/REDESIGN_PLAN.md` (Decisions, Dependencies, the target's checklist under *Progress*,
Risks, Open items); the vault note for this project (Traps, Handoff; find it via `Projects/Projects.md`);
every earlier milestone plan in `docs/redesign/` the target depends on, and the latest one as the format
to follow. `git fetch --prune`; if the previous milestone's PR is merged, note that its row must be set to
*Merged*. Then create the milestone branch (name from the *Progress* table) from the latest
`origin/feat/redesign`.

## 2. Inventory the design and the code before designing

- **Figma:** for every page or component in scope, the node ids on the "UPDATED HIFRAME [w/ prototype]"
  canvas (`267:179`, file `rMr6PAgg6ZPWsDdQwbPGgk`) with copy, colors, type sizes/weights, spacing and
  states. Use the Figma MCP server; download only the images the build needs.
- **Code:** collect, through grunt, the `file:line` facts each step will need: hook points, existing
  components and helpers to reuse, routes and redirects, migrations and `lib/` data functions, admin pages,
  seeded defaults (`db/content-defaults.mjs`, `scripts/seed.mjs`), nginx and Dockerfile entries, assets.

If a step would need a fact you do not have, run another inventory. Never write a vaguer step instead, and
never leave a lookup that decides behaviour to the build session.

## 3. Ask the owner first

Ask the open questions (real trade-offs, scope, anything the plan lists as open, anything the code or the
Figma contradicts, any departure from `docs/REDESIGN_PLAN.md` Decisions) before writing the plan, with a
recommended option for each (AskUserQuestion, at most 4 per call). Record each answer with its date.

## 4. Write the complete draft plan file

Write `docs/redesign/R<n>-<name>.md` to the working tree with the parts the Workflow requires (scope, Figma
node map, files to change, data/migration changes, step-by-step tasks, test plan, open questions) **plus**:

- **Risks**: every risk in `docs/REDESIGN_PLAN.md` that touches this milestone, plus the new ones, each with
  a mitigation tied to a task or a test.
- **Traceability**: a table with one row per checklist item of the target under *Progress*: the task that
  delivers it and the evidence (`npm run build` output, figma-fidelity finding resolved, screenshot).
- **Per-task sessions** (Workflow step 3; `docs/redesign/R2-species.md` is the example): a rule "one
  session per task" first in the build rules; each task's **Model** line (main session model and effort:
  Opus · high for new components, data or admin code; Sonnet for setup, docs and the PR task; Haiku only
  when every main step is mechanical; grunt supports every task) and **Read:** line (exactly the sections,
  appendices and outside docs the task needs); a *Progress* table with a `[ ]`/`[x]` Done column, the model
  per task and a copy-paste start prompt per task. Grunt prompts batch steps; a single quick command runs
  inline in the main session. A test script written from a spec belongs to the task that builds what it
  tests.

Write it on the milestone branch. No commit and no push until the owner approves. Do not present a chat summary instead of the file.

## 5. Quality gate: check the draft before showing it

Go through every item below against the file you wrote. Fix every gap, then re-check. Do not show the
plan to the owner until every item holds. Judge the file as a self-contained document: a fresh build
session sees only AGENTS.md, the vault Traps and Handoff, this file's rules, *Quick reference* and
*Progress*, and its own task's **Read:** line, so that line must name everything the task needs.

- [ ] **Header:** what the milestone delivers; dependencies and their status; the branch (from the
      *Progress* table, cut from `origin/feat/redesign`) and the PR target (`feat/redesign`); the base
      commit the `file:line` references were taken at.
- [ ] **Figma node map:** every page, section and state in scope maps to a node id; every intended
      deviation is listed with its reason (it becomes an accepted deviation in `docs/REDESIGN_PLAN.md`).
- [ ] **Every task** has: a "Grunt" line naming concrete delegations; an exact file list (new files marked,
      no "files where needed"); numbered steps; a test plan with concrete checks (pages, breakpoints,
      states, admin flows, redirects); an **old-vs-new evidence** line (the `scripts/evidence/compare.sh`
      call with its pages, into `docs/evidence/r<n>/t<k>/`, or the command output to record when nothing
      changes on screen; see `AGENTS.md` → *Git workflow*); a commit message.
- [ ] **Hook points are written in the steps:** each one as `file:line` at the base commit with the
      function or component name, and grunt checked during planning that every path and line exists. A
      step may delegate a lookup only when the result does not change behaviour.
- [ ] **Nothing is left to choose:** every route, redirect, column, migration number, `site_settings` key,
      component name, file name and asset path is defined. Every conditional names its observable trigger
      and both outcomes. Words like "if needed", "as appropriate", "similar", "optionally", "etc." appear
      only with such a rule.
- [ ] **Routes and data:** one table with every new or changed route or redirect (path, old path, status,
      admin-only or public) and one with every migration or seed change; "none" when there are none.
- [ ] **Agreement with `docs/REDESIGN_PLAN.md`:** every departure from its Decisions or checklist is a
      decision in this file with its reason and a step that amends `docs/REDESIGN_PLAN.md`.
- [ ] **Decisions:** every decision has its reason; every question asked in step 3 appears with the
      owner's answer and date (a blanket "approved" date does not replace them).
- [ ] **Risks and Traceability** parts are complete (step 4); exclusions are listed; new dependencies
      (npm packages, assets, services) are listed (or "none") with the owner's dated approval.
- [ ] **Sessions:** every task has a Model line and a Read: line; the *Progress* table has the Done
      column, the models and the start prompts; no grunt prompt is a single command; spec-written test
      scripts are written in the task that builds what they test.
- [ ] **Evidence:** the test plan ends with `npm run build`, the figma-fidelity audit and inline PR
      screenshots, as the *Progress* section requires.

## 6. Present

Reply with: the file path and line count; a short summary of the decisions; the questions still open; the
two or three decisions most worth a second look; and the gate result (each item ticked, with any item you
could only partly meet and why). Then stop and wait for approval.

## 7. After approval

On the milestone branch, commit the plan file together with the `docs/REDESIGN_PLAN.md` updates (link the plan in the Progress table, set the row to
*In progress*, set a merged previous row to *Merged*, fold approved scope changes into the checklist),
push, and open a draft PR into `feat/redesign` (body linking the plan, no AI attribution). Update the vault
Handoff ("Next: <first task> on <model>", PR link). Then stop.
