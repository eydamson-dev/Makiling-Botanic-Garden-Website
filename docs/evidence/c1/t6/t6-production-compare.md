# C1 T6 — production rollout (2026-12-07)

Authorized by the owner in the session ("permission to all"); PR #29 merged into `feat/redesign`
(`490bfe4`) first, because the deploy builds that branch.

## Steps as run

1. Read-only snapshot: `before-state.txt` (migrations `0001`–`0007`, settings).
2. Wipe (Appendix C SQL **without `species_photos`**, which does not exist before migration `0009`),
   one transaction through `psql` in the DB container.
3. `coolify app update h8nc00illlc0twufjfgve7cn --git-branch feat/redesign`, then
   `coolify deploy uuid h8nc00illlc0twufjfgve7cn` (`npm run deploy` refuses on any branch but `main`:
   its unpushed-commits check compares with `origin/main`). Deployment `s9mjjdo3a37wqjyudjix1o39`
   finished in about 2 minutes.

## Counts

| | Before | Wiped | After deploy |
|---|---|---|---|
| species / published | 10 / — | 0 | 53 / 48 |
| species_photos | (no table) | — | 84 |
| map2_stations (places) | 5 | 0 | 30 |
| map2_station_species | 6 | 0 | 48 (30 featured) |
| faqs | 13 | 0 | 5 |
| users / sessions | 1 / 21 | 1 / 21 | 1 / 21 |
| site_settings | 8 | 8 | 7 |

Migrations after: `0008_faq_redesign`, `0009_species_profile`, `0010_places` applied at the deploy.
`site_settings`: `booking_url`, contact email/phone/Facebook, location, hours and
`closed_weekdays` unchanged; only `response_time` is gone (removed by `0008`, R5 D9).

## HTTP checks (https://makilingbotanicgardens.com)

`/`, `/about`, `/map`, `/species`, `/faq`, `/admin/login` 200; `/images/plants/narra-1.webp` 200.
Screenshots at 1440: `t6-species-1440.jpg`, `t6-map-1440.jpg` (hover card of place 13).
Admin login with real credentials was not exercised (the session had none); the existing
user and sessions are untouched and the login page renders.

Production now runs `feat/redesign`; Ship sets Coolify's `git_branch` back to `main`.
