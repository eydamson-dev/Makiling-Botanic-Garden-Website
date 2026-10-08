# Handoff — Makiling Botanic Garden Website

- **Purpose:** the single live tracker of what is done, in progress, blocked, and next.
- **Update this after every milestone** (see "How to update" below).
- **Companion documents:** `docs/PAGES_SPEC.md` (design/spec for the additional pages);
  `README.md` and `AGENTS.md` (build, static-export constraints, deployment).

## How to update

1. Update **Snapshot** (`Last updated`, `Current focus`).
2. Add/close entries in **In progress**, **Next up**, and **Deferred / future**; keep the
   **Decisions** list current.
3. Add a dated entry under **Completed milestones** (1–3 bullets, outcome-focused).
4. Record any new design decision in `docs/PAGES_SPEC.md` and, if architectural, in `AGENTS.md`.
5. Note any new limitation under **Known issues**.
6. Keep it short and current; do not paste transcripts.

## Git workflow (required)

- **Never commit or push automatically.**
- A milestone is complete only when it is implemented, self-tested, self-verified (via
  `npm run build`), and the user has manually verified it.
- When a milestone is complete, report it as finished and verified, ask the user to verify it
  manually, and wait.
- Only after the user confirms verification, ask for explicit permission before committing and
  pushing.

## Snapshot

- **Last updated:** 2026-10-08
- **Branch:** `feat/additional-pages`
- **Current focus:** W3 implemented — the 7 additional HI-FRAME pages are built, `npm run build`
  passes, and browser tests pass. Open PR awaiting review + manual verification.
- **PR:** https://github.com/eydamson-dev/Makiling-Botanic-Garden-Website/pull/1 (test evidence
  in the description and `docs/evidence/`).
- **Live:** <https://makilingbotanicgardens.com> (Coolify + Cloudflare Tunnel; see `AGENTS.md`).
- **Figma source:** "INITIAL \"MBG\" WEBSITE" (`rMr6PAgg6ZPWsDdQwbPGgk`), canvas "HI-FRAME"
  (`85:2`).
- **Stack:** Next.js 16 App Router, static export (`output: "export"`), React 19.
- **Verification:** `npm run build` (static export to `out/`) — no lint/test/typecheck script.

## Milestones

| # | Milestone | Status |
|---|-----------|--------|
| W0 | Initial static site embedding the Unity WebGL map | done |
| W1 | HI-FRAME home redesign; interactive `/map` page | done |
| W2 | Docs for the 7 additional HI-FRAME pages (`PAGES_SPEC.md` + this handoff) | **done (decisions resolved 2026-10-08)** |
| W3 | Build 7 pages: `/about`, `/species`, `/rentals`, `/dos-and-donts`, `/nearby`, `/inquiries`, `/book` | **done (self-verified — PR open)** |
| W4 | Optional: `07 — Getting Here` page | deferred |
| W5 | Optional: `03 — Species Detail` + per-species Unity Web builds | deferred |

## Completed milestones

### W0 — Initial static site (2026-10-04 → 2026-10-07)
- Static Next.js export embedding the Unity WebGL map at `/map` (same-origin iframe).
- Docker/nginx deployment, Git LFS for the Unity build, live on Coolify + Cloudflare Tunnel.
- `npm run deploy` script.

### W1 — Home redesign + map page (2026-10-07)
- Rebuilt `/` to the HI-FRAME design (hero, map teaser, featured plant, plan grid).
- Added `SiteNav` (with mobile hamburger) and `SiteFooter`; `/map` with sidebar zone card.
- Established the shared design tokens/classes in `app/globals.css`.

### W2 — Additional-pages spec (2026-10-08)
- Pulled all HI-FRAME page frames and their content from Figma.
- Wrote `docs/PAGES_SPEC.md` (per-page sections, copy, routes, placeholders, decisions) and
  this handoff doc.

### W3 — Additional pages implemented (2026-10-08)
- Built `/about`, `/species`, `/rentals`, `/dos-and-donts`, `/nearby`, `/inquiries`, `/book`
  plus shared `PageHeader` and interactive components (species search/filter, rental & place
  filters, guide acknowledge bar, inquiry form, FAQ accordion, booking stepper).
- Expanded the site nav to the 9-link set on every page; wired the Home quick-links and the
  `Book a Visit` CTA to the new routes.
- `npm run build` passes (11 static routes); browser tests pass with no console errors.
  Evidence in `docs/evidence/`.

## In progress

- PR for `feat/additional-pages` open — awaiting review and the user's manual verification.

## Decisions (resolved 2026-10-08)

Full detail in `docs/PAGES_SPEC.md` → "Decisions". Summary:

1. **Docs first**, then implement (after review).
2. **Expanded 9-link nav on every page**; `Getting Here` link stays inert `#` (no page yet).
3. **`07 — Getting Here` deferred.**
4. Forms are **static UI for now**; a **backend server will be built later** and the forms
   wired to it then.
5. **Bookings** = functional client-side stepper/calendar/summary/confirmation (no payments,
   no persistence).
6. **Keep visible placeholders** for all TBD content.
7. **Species cards non-navigating** until per-species **Unity Web** builds exist.
8. Use the **proposed routes**.
9. **Pixel-match Figma** using existing tokens/components.

## Next up

- Implement the 7 pages in the order listed in `docs/PAGES_SPEC.md` ("Suggested build order");
  start with the shared nav expansion + `PageHeader`/`Chip`/`Card`/`FormField` components.

## Deferred / future

- `07 — Getting Here` page.
- `03 — Species Detail` + per-species Unity Web builds.
- Backend server (real form submission, availability, admin, and further functionality).

## Known issues

- **No plant 3D assets yet.** The Species cards and site copy reference rotating 3D models,
  but the map repo is sprite-based and per-species Unity Web builds don't exist yet — so
  species cards are intentionally non-navigating.
- **No backend yet.** Static export means the inquiry/booking forms can't submit; they are
  UI-only until the planned server exists.
- **Placeholder content** throughout the Figma design (rates, policies, FAQ answers, contact
  details, most card images).
- Build requires outbound network (`next/font/google`).
