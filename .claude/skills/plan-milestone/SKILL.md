---
name: plan-milestone
description: Plan one milestone of a master plan (e.g. docs/ANALYTICS_PLAN.md A1, or a RESULT redesign milestone R<n>) and deliver the complete draft detailed plan file for the owner's approval. Use when the owner types /plan-milestone <master-plan> <milestone> or asks to start the planning stage of a milestone.
disable-model-invocation: true
argument-hint: "<master plan path> <milestone>, e.g. docs/ANALYTICS_PLAN.md A1"
---

# Plan a milestone

Target: **$ARGUMENTS**

If the target above is empty, ask the owner which master plan and milestone to plan, and stop. Do not
guess it from the Handoff. If only a milestone id is given, find the master plan in `docs/*_PLAN.md`
whose *Progress* table lists it (`R<n>` is in `docs/REDESIGN_PLAN.md`); if none or several match, ask.

## What the master plan provides

Read these from the master plan, never assume them. Below, "the master plan" means that file.

| Needed | Where in the master plan |
|---|---|
| Workflow rules, branch names, PR target, merge style | *How to use this plan* / *Workflow* and its rules |
| Milestone row: branch, detailed-plan path, default model, status | *Progress* table |
| Scope and checklist of the milestone | *Milestones* (or the checklist under *Progress*) |
| Decisions, risks, open items | *Decisions*, *Risks*, *Open items* / *Open questions* |
| Detailed-plan folder and format example | the workflow rules (e.g. `docs/analytics/`, R2 format) |
| Evidence folder | the workflow rules (e.g. `docs/evidence/a<n>/t<k>/`) |

If one of these is missing, ask the owner and add it to the master plan with the date, instead of
inventing it.

Use the grunt agent (`.claude/agents/grunt.md`) for every mechanical step: searches, inventories, reading
configs and scripts, running commands. Keep the design decisions and the plan itself for yourself. Change
nothing in the repo before approval except the draft plan file (and master-plan amendments it needs) in
the working tree.

## 1. Read

AGENTS.md; the master plan (all of the parts above); the vault note for this project (Traps, Handoff;
find it via `Projects/Projects.md`); every earlier detailed plan of this master plan the target depends
on, and the format example the master plan names. `git fetch --prune`; if the previous milestone's PR is
merged, note that its row must be set to *Merged*. Then create the milestone branch (name from the
*Progress* table) from the latest origin of the branch the master plan says milestones start from
(`origin/main`, or an integration branch such as `origin/feat/redesign`).

## 2. Inventory the design and the code before designing

- **Figma** (only when the milestone changes a page or shared component that has a Figma design): the
  node ids in the Figma source `AGENTS.md` → *Design fidelity* names, with copy, colors, type
  sizes/weights, spacing and states. Use the Figma MCP server; download only the images the build needs.
  Parts with no Figma design: say so and name the theme rules they must follow instead.
- **Code:** collect, through grunt, the `file:line` facts each step will need: hook points, existing
  components and helpers to reuse, routes and redirects, migrations and `lib/` data functions, admin pages,
  seeded defaults (`db/content-defaults.mjs`, `scripts/seed.mjs`), nginx and Dockerfile entries, assets.
- **Outside services** (third-party consoles, packages, APIs): check current facts (install snippets,
  setting names, package versions) instead of relying on memory, and note the date checked.

If a step would need a fact you do not have, run another inventory. Never write a vaguer step instead, and
never leave a lookup that decides behaviour to the build session.

## 3. Ask the owner first

Ask the open questions (real trade-offs, scope, anything the master plan lists as open, anything the code
or the Figma contradicts, any departure from the master plan's Decisions) before writing the plan, with a
recommended option for each (AskUserQuestion, at most 4 per call). Record each answer with its date.

## 4. Write the complete draft plan file

Write the detailed plan at the path the *Progress* row or the workflow rules give, with: scope, design
source (Figma node map or theme rules), files to change, data/migration changes, step-by-step tasks, test
plan, open questions, **plus**:

- **Risks**: every risk in the master plan that touches this milestone, plus the new ones, each with a
  mitigation tied to a task or a test.
- **Traceability**: a table with one row per checklist item of the milestone: the task that delivers it
  and the evidence (`npm run build` output, figma-fidelity finding resolved, screenshot, request log).
- **Per-task sessions** (`docs/redesign/R2-species.md` is the format example unless the master plan
  names another): a rule "one session per task" first in the build rules; each task's **Model** line
  (main session model and effort, starting from the milestone's default model: Opus · high for new
  components, data or admin code; Sonnet for setup, docs and the PR task; Haiku only when every main step
  is mechanical; grunt supports every task) and **Read:** line (exactly the sections, appendices and
  outside docs the task needs); a *Progress* table with a `[ ]`/`[x]` Done column, the model per task and
  a copy-paste start prompt per task. Grunt prompts batch steps; a single quick command runs inline in the
  main session. A test script written from a spec belongs to the task that builds what it tests.
- **Length:** as short as completeness allows; respect a size target in the master plan.

Write it on the milestone branch. No commit and no push until the owner approves. Do not present a chat
summary instead of the file.

## 5. Quality gate: check the draft before showing it

Go through every item below against the file you wrote. Fix every gap, then re-check. Do not show the
plan to the owner until every item holds. Judge the file as a self-contained document: a fresh build
session sees only AGENTS.md, the vault Traps and Handoff, this file's rules, *Quick reference* and
*Progress*, and its own task's **Read:** line, so that line must name everything the task needs.

- [ ] **Header:** what the milestone delivers; dependencies and their status; the branch and the PR
      target (both from the master plan); the base commit the `file:line` references were taken at.
- [ ] **Design source:** every page, section and state in scope maps to a Figma node id, or is listed as
      having no design with the theme rules it follows; every intended deviation is listed with its reason
      (it becomes an accepted deviation in the master plan).
- [ ] **Every task** has: a "Grunt" line naming concrete delegations; an exact file list (new files marked,
      no "files where needed"); numbered steps; a test plan with concrete checks (pages, breakpoints,
      states, admin flows, redirects); an **old-vs-new evidence** line (the `scripts/evidence/compare.sh`
      call with its pages, into the master plan's evidence folder, or the command output to record when
      nothing changes on screen; see `AGENTS.md` → *Git workflow*); a commit message.
- [ ] **Hook points are written in the steps:** each one as `file:line` at the base commit with the
      function or component name, and grunt checked during planning that every path and line exists. A
      step may delegate a lookup only when the result does not change behaviour.
- [ ] **Nothing is left to choose:** every route, redirect, column, migration number, `site_settings` key,
      component name, file name, asset path and user-facing text is defined. Every conditional names its
      observable trigger and both outcomes. Words like "if needed", "as appropriate", "similar",
      "optionally", "etc." appear only with such a rule.
- [ ] **Routes and data:** one table with every new or changed route or redirect (path, old path, status,
      admin-only or public) and one with every migration or seed change; "none" when there are none.
- [ ] **Agreement with the master plan:** every departure from its Decisions or checklist is a decision in
      this file with its reason and a step that amends the master plan.
- [ ] **Decisions:** every decision has its reason; every question asked in step 3 appears with the
      owner's answer and date (a blanket "approved" date does not replace them).
- [ ] **Risks and Traceability** parts are complete (step 4); exclusions are listed; new dependencies
      (npm packages, assets, services) are listed (or "none") with the owner's dated approval.
- [ ] **Sessions:** every task has a Model line and a Read: line; the *Progress* table has the Done
      column, the models and the start prompts; no grunt prompt is a single command; spec-written test
      scripts are written in the task that builds what they test.
- [ ] **Evidence:** the test plan ends with `npm run build`, the figma-fidelity audit when a Figma-designed
      page or component changed, and inline PR screenshots, as `AGENTS.md` → *Git workflow* requires.

## 6. Present

Reply with: the file path and line count; a short summary of the decisions; the questions still open; the
two or three decisions most worth a second look; and the gate result (each item ticked, with any item you
could only partly meet and why). Then stop and wait for approval.

## 7. After approval

On the milestone branch, commit the plan file together with the master plan updates (link the detailed
plan in the *Progress* table, set the row to *In progress*, set a merged previous row to *Merged*, fold
approved scope changes and amendments into it), push, and open a **draft** PR into the PR target the
master plan names (body linking the plan, no AI attribution). Update the vault Handoff ("Next: <first
task> on <model>", PR link). Then stop.
