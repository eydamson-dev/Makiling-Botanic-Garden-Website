# A1 T1 — test setup

Nothing changes on screen: T1 sets up the test environment and records the pre-A1 baseline. No
app code changed (base `edf60cf`).

## Step 1 — helpers (`node_modules/.cache/a1/`, not committed)

```
$ wc -l node_modules/.cache/a1/*
 103 node_modules/.cache/a1/a1.sh
  19 node_modules/.cache/a1/admin-shot.mjs
  28 node_modules/.cache/a1/requests.mjs
 150 total

$ ss -ltn 'sport = :3001'
State Recv-Q Send-Q Local Address:Port Peer Address:Port

$ ss -ltn 'sport = :5433'
State Recv-Q Send-Q Local Address:Port Peer Address:Port

$ bash node_modules/.cache/a1/a1.sh; echo "exit $?"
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
#   ids <ga|->               set ga_measurement_id in a1-pg ('-' = blank)
#   compare <old> <new> <dir> <task> <name>=<route> ...
#                            scripts/evidence/compare.sh; FIGMA_CONFIG=<json> in front for figma
#   db-down                  stop a1-pg (started with --rm, so it is deleted)
exit 2
```

Line counts match the Appendix C/D code blocks (103 / 28 / 19).

## Step 2 — test database `a1-pg` (127.0.0.1:5433)

```
$ bash node_modules/.cache/a1/a1.sh db-up
applied 0001_init
applied 0002_species
applied 0003_rentals
applied 0004_nearby
applied 0005_bookings
applied 0006_map2
applied 0007_station_models_removed
applied 0008_faq_redesign
applied 0009_species_profile
applied 0010_places
seeded 5 FAQs
site settings ensured
seeded 53 plants, 88 photos
seeded 30 places
created admin account admin@example.test

$ bash node_modules/.cache/a1/a1.sh ids G-TEST12345
ga_measurement_id=G-TEST12345
```

## Baseline

- Tracking requests per public page before A1: [`../baseline/before-requests.md`](../baseline/before-requests.md)
  (six routes, `/privacy` 404, every page `banner=no tracking=0`, total 0).
- Admin → Settings before A1: `../baseline/before-admin-settings-1440.png` (build `edf60cf`).
- Figma references for T3 (1×, 1440 wide): `../t3/figma-src/a1-figma-{home,about,map,species,faq}.jpg`.
