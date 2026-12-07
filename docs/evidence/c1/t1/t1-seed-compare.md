# C1 T1 — seed output and counts, `6dbb69a` vs T1

Nothing on screen changes in T1 (every new plant is a stub without text or photos until T2–T4),
so this is the before/after command output. Both runs are on a fresh `postgres:17-alpine`
(`127.0.0.1:5433`) with `npm run db:migrate` first. "Old" ran `scripts/seed.mjs` and
`db/content-defaults.mjs` from `6dbb69a`.

## Counts

| Table / measure | `6dbb69a` | T1 | Plan (T1 step 7) |
|---|---|---|---|
| `species` | 15 | **53** | 53 |
| `species` published | 10 | 48 | — |
| `map2_stations` (places) | 30 | 30 | 30 |
| `map2_station_species` (links) | 7 | **48** | 48 |
| featured links | 6 | **30** | 30 |
| `map2_hotspots` | 8 | 8 | — |
| `species_photos` | 0 | 0 (photos come in T4) | — |
| `faqs` | 5 | 5 | — |
| `site_settings` | 6 | 6 | — |

Extra checks on the T1 database: 0 places without exactly one featured plant; species ids 1–53
after the reset (`restart identity`); Red Jade Vine `Introduced from New Guinea` / `INTRODUCED` /
`{Vines}` (D11); Philippine Ground Orchid `Spathoglottis plicata`, Philippine Tree Fern
`Cyathea contaminans`; no Kabatete row. The photo insert path was exercised once on a copy of the
module with two fake photos: `species_photos` got positions 0 and 1, and `plant_references` held
the reference line followed by the two credit lines (then the database was reset and reseeded).

## Other checks

- `npm run build`: passes.
- Build served without a database (`DATABASE_URL=` + `next start -p 3001`): `/species` and `/map`
  return 200; `/species` holds 48 `default-species-N` plants (fallback), no `Sample plant`, no
  Kabatete, `Spathoglottis plicata` present.
- Same build on the T1 test database: `/`, `/species`, `/map`, `/faq`, `/about` return 200;
  `/species` holds the seeded plants (no `default-species-` ids).

## Output at `6dbb69a`

```text
$ migrate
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
$ seed (1st)
seeded 5 FAQs
site settings ensured
seeded 6 species
seeded 30 places
ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account
$ counts
species | 15
species published | 10
species_photos | 0
map2_hotspots | 8
places | 30
links | 7
featured | 6
faqs | 5
site_settings | 6
$ seed (2nd)
faqs already has 5 row(s)
site settings ensured
species already has 15 row(s)
map2_stations already has 30 row(s)
ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account
$ counts
species | 15
species published | 10
species_photos | 0
map2_hotspots | 8
places | 30
links | 7
featured | 6
faqs | 5
site_settings | 6
```

## Output at T1

Migrate, seed twice (idempotent), `db:reset-content` without `--yes` (refuses, exit 1, counts
unchanged), with `--yes`, then seed again.

```text
$ npm run db:migrate   (last line; all ten migrations applied)
applied 0010_places
$ npm run db:seed (1st)
seeded 5 FAQs
site settings ensured
seeded 53 plants, 0 photos
seeded 30 places
ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account
$ counts
species | 53
species published | 48
species_photos | 0
map2_hotspots | 8
places | 30
links | 48
featured | 30
faqs | 5
site_settings | 6
$ npm run db:seed (2nd)
faqs already has 5 row(s)
site settings ensured
species already has 53 row(s)
map2_stations already has 30 row(s)
ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account
$ counts
species | 53
species published | 48
species_photos | 0
map2_hotspots | 8
places | 30
links | 48
featured | 30
faqs | 5
site_settings | 6
$ npm run db:reset-content (no --yes)
Would empty these content tables:
  species_photos         0 row(s)
  map2_hotspots          8 row(s)
  map2_station_species   48 row(s)
  map2_stations          30 row(s)
  species                53 row(s)
  faqs                   5 row(s)
  rental_photos          0 row(s)
  rentals                0 row(s)
  place_photos           0 row(s)
  nearby_places          0 row(s)
  bookings               0 row(s)
  blocked_dates          0 row(s)
  time_slots             0 row(s)
  booking_types          0 row(s)
Kept: users, sessions, site_settings, _migrations.
Nothing changed. Run with --yes to empty them.
exit 1
$ counts
species | 53
species published | 48
species_photos | 0
map2_hotspots | 8
places | 30
links | 48
featured | 30
faqs | 5
site_settings | 6
$ npm run db:reset-content -- --yes
Emptying content tables:
  species_photos         0 row(s)
  map2_hotspots          8 row(s)
  map2_station_species   48 row(s)
  map2_stations          30 row(s)
  species                53 row(s)
  faqs                   5 row(s)
  rental_photos          0 row(s)
  rentals                0 row(s)
  place_photos           0 row(s)
  nearby_places          0 row(s)
  bookings               0 row(s)
  blocked_dates          0 row(s)
  time_slots             0 row(s)
  booking_types          0 row(s)
Kept: users, sessions, site_settings, _migrations.
emptied 14 tables; run npm run db:seed for the defaults
exit 0
$ counts
species | 0
species published | 0
species_photos | 0
map2_hotspots | 0
places | 0
links | 0
featured | 0
faqs | 0
site_settings | 6
$ npm run db:seed (after reset)
seeded 5 FAQs
site settings ensured
seeded 53 plants, 0 photos
seeded 30 places
ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account
$ counts
species | 53
species published | 48
species_photos | 0
map2_hotspots | 8
places | 30
links | 48
featured | 30
faqs | 5
site_settings | 6
```
