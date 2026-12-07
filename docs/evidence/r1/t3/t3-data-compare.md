# R1 T3 — data before and after migration `0010_places`

Non-visual task: the before/after is command output (`AGENTS.md` → Git workflow, "Nothing to show
on screen"). Database: the R1 test database `r1-pg` (`postgres:17-alpine`, 127.0.0.1:5433), seeded
by `r1.sh db-up` and then `r1.sh fixture` (plan Appendix M).

## Before

`select id, title from map2_stations order by position` cannot be run after the migration — its
first statement is `delete from map2_stations` (D2). At `37e8b80` the table held the 5 seeded
stations of `DEFAULT_MAP2_STATIONS`:

> 5 stations (Philippine Plants Row, Tree World, Bambusetum, Molave Forest, Forest Pavilion), no
> `number` column (`db/migrations.mjs` at `37e8b80`).

## After

### Migration applied, and only once

```text
          id          
----------------------
 0010_places
 0009_species_profile
(2 rows)
```

A second `bash node_modules/.cache/r1/r1.sh db-up` applies nothing and re-seeds nothing:

```text
skip 0010_places (already applied)
species already has 15 row(s)
map2_stations already has 30 row(s)
```

### `\d map2_stations`

`number` is `not null`, unique (`map2_stations_number_key`) and checked 1–999; `eyebrow`,
`photo_path` and `photo_alt` stay as unused columns (D22).

```text
                                            Table "public.map2_stations"
        Column         |           Type           | Collation | Nullable |                  Default                  
-----------------------+--------------------------+-----------+----------+-------------------------------------------
 id                    | integer                  |           | not null | nextval('map2_stations_id_seq'::regclass)
 title                 | text                     |           | not null | 
 eyebrow               | text                     |           |          | 
 description           | text                     |           |          | 
 photo_path            | text                     |           |          | 
 photo_alt             | text                     |           |          | 
 map_x                 | numeric(7,6)             |           | not null | 0.5
 map_y                 | numeric(7,6)             |           | not null | 0.5
 model_path            | text                     |           |          | 
 model_poster_path     | text                     |           |          | 
 model_scale           | numeric(7,4)             |           | not null | 1
 model_rotation_y      | numeric(7,2)             |           | not null | 0
 model_camera_distance | numeric(7,4)             |           | not null | 2.4
 position              | integer                  |           | not null | 0
 published             | boolean                  |           | not null | true
 created_at            | timestamp with time zone |           | not null | now()
 updated_at            | timestamp with time zone |           | not null | now()
 number                | integer                  |           | not null | 
Indexes:
    "map2_stations_pkey" PRIMARY KEY, btree (id)
    "map2_stations_number_key" UNIQUE CONSTRAINT, btree (number)
    "map2_stations_position_idx" btree ("position", id)
Check constraints:
    "map2_stations_map_x_check" CHECK (map_x >= 0::numeric AND map_x <= 1::numeric)
    "map2_stations_map_y_check" CHECK (map_y >= 0::numeric AND map_y <= 1::numeric)
    "map2_stations_number_check" CHECK (number >= 1 AND number <= 999)
Referenced by:
    TABLE "map2_hotspots" CONSTRAINT "map2_hotspots_station_id_fkey" FOREIGN KEY (station_id) REFERENCES map2_stations(id) ON DELETE CASCADE
    TABLE "map2_station_species" CONSTRAINT "map2_station_species_station_id_fkey" FOREIGN KEY (station_id) REFERENCES map2_stations(id) ON DELETE CASCADE
```

`map2_station_species` now has a unique index on `species_id` (one place per plant):

```text
          Table "public.map2_station_species"
   Column    |  Type   | Collation | Nullable | Default 
-------------+---------+-----------+----------+---------
 station_id  | integer |           | not null | 
 species_id  | integer |           | not null | 
 position    | integer |           | not null | 0
 is_featured | boolean |           | not null | false
Indexes:
    "map2_station_species_pkey" PRIMARY KEY, btree (station_id, species_id)
    "map2_station_species_species_key" UNIQUE, btree (species_id)
    "map2_station_species_station_idx" btree (station_id, "position")
Foreign-key constraints:
    "map2_station_species_species_id_fkey" FOREIGN KEY (species_id) REFERENCES species(id) ON DELETE CASCADE
    "map2_station_species_station_id_fkey" FOREIGN KEY (station_id) REFERENCES map2_stations(id) ON DELETE CASCADE
```

### The 30 seeded places

```text
 number |                title                 |  map_x   |  map_y   
--------+--------------------------------------+----------+----------
      1 | Entrance/ Ticket booth               | 0.170900 | 0.650900
      2 | MBG Offices                          | 0.180800 | 0.660000
      3 | Toyota Environment Education Theater | 0.192400 | 0.665800
      4 | Water Cascade/ Location Map          | 0.212300 | 0.668900
      5 | Tree World                           | 0.175800 | 0.713700
      6 | MBG Circle                           | 0.245500 | 0.737400
      7 | Pavillion                            | 0.222300 | 0.786800
      8 | Flora Filipiniana                    | 0.194100 | 0.826900
      9 | Butterfly Garden                     | 0.250400 | 0.798500
     10 | Fructus                              | 0.232100 | 0.835900
     11 | Flora Medica                         | 0.298400 | 0.722600
     12 | Viewing deck                         | 0.308200 | 0.786700
     13 | Medinilla Garden                     | 0.333100 | 0.753900
     14 | Hardin ni Maria                      | 0.356400 | 0.724000
     15 | Philippinesis Row                    | 0.391000 | 0.682400
     16 | Zingiber Garden                      | 0.298400 | 0.592900
     17 | Palmetum                             | 0.315000 | 0.448300
     18 | Dipterocarp Arboretum                | 0.319800 | 0.358900
     19 | Bambusetum                           | 0.496900 | 0.205300
     20 | MBG Natural Forest                   | 0.772000 | 0.104000
     21 | MBG Nursery                          | 0.573300 | 0.311200
     22 | Toyota Palm Garden                   | 0.526900 | 0.284300
     23 | Myrtles                              | 0.495400 | 0.364800
     24 | Ficus and Breadfruits                | 0.397700 | 0.425800
     25 | Molave Forest                        | 0.467300 | 0.472000
     26 | Birds of Mount Makiling              | 0.381100 | 0.643500
     27 | Mini falls                           | 0.325000 | 0.834400
     28 | Natural pool                         | 0.348000 | 0.853800
     29 | Boardwalk                            | 0.333100 | 0.689800
     30 | MBG Cafe and Souvenir Shop           | 0.275100 | 0.655500
(30 rows)
```

### Plant links

The 7 seeded links (D12) plus Kabatete at place 26, which the test fixture adds (Appendix M).

```text
 number |     common_name      | is_featured 
--------+----------------------+-------------
      5 | Philippine Tree Fern | t
      7 | Waling-Waling Orchid | t
     13 | Medinilla            | t
     15 | Jade Vine            | f
     15 | Red Jade Vine        | t
     19 | Vanilla Orchid       | t
     25 | Rafflesia manillana  | t
     26 | Kabatete             | t
(8 rows)
```

### Plants with a model

Red Jade Vine and Rafflesia manillana moved to the new sample models (migration `0010`, D6); Jade
Vine and Medinilla got theirs from the seed; "Sample plant 1"–"Sample plant 5" are new and
unpublished, so they show only in the admin. `species`: `15 | 10 | 9` (rows | published | models
under `/models/plants/`).

```text
     common_name      | published |            model_path             
----------------------+-----------+-----------------------------------
 Jade Vine            | t         | /models/plants/jade-vine.glb
 Medinilla            | t         | /models/plants/medinilla.glb
 Philippine Tree Fern | t         | /models/map2/palm.glb
 Rafflesia manillana  | t         | /models/plants/rafflesia.glb
 Red Jade Vine        | t         | /models/plants/red-jade-vine.glb
 Sample plant 1       | f         | /models/plants/sample-plant-1.glb
 Sample plant 2       | f         | /models/plants/sample-plant-2.glb
 Sample plant 3       | f         | /models/plants/sample-plant-3.glb
 Sample plant 4       | f         | /models/plants/sample-plant-4.glb
 Sample plant 5       | f         | /models/plants/sample-plant-5.glb
 Vanilla Orchid       | t         | /models/map2/vanilla.glb
(11 rows)
```

### `getMapPage()` (plan step 8)

```console
$ DATABASE_URL=postgres://mbg:mbgpass@127.0.0.1:5433/mbg node --input-type=module \
    -e 'const m = await import("./lib/species.js"); const d = await m.getMapPage(); console.log(d.source, d.places.length, d.places[0].number, d.places[0].title, d.plants.map(p => "#" + p.place.number + " " + p.name).join(", ")); process.exit(0)'
database 29 1 Entrance/ Ticket booth #5 Philippine Tree Fern, #7 Waling-Waling Orchid, #13 Medinilla, #15 Jade Vine, #15 Red Jade Vine, #19 Vanilla Orchid, #25 Rafflesia manillana, #26 Kabatete
```

29 places: place 30 is unpublished in the fixture. The plants are ordered by place number, then
name, and each carries `place: { id, number, title }`.

## Admin call sites of the renamed data layer (owner-approved addition to T3)

T3 step 4 deletes `moveMap2Station`, `setSpeciesStations` and `getSpeciesStationIds` from
`lib/map2.js`, but three admin files that T4 rewrites still imported them, and Turbopack rejects a
missing static export, so the build failed. The owner chose the minimal glue in T3 (no new admin
UI; T4 builds the Places forms on a green tree):

| File | Change |
|------|--------|
| `app/admin/actions.js` | `setSpeciesStations(id, parsed.stationIds)` → `setSpeciesPlace(id, parsed.stationIds[0] ?? null)` (two call sites); `moveMap2StationAction` and the `moveMap2Station` import removed (D22 removes the move buttons) |
| `app/admin/StationCard.jsx` | the ↑/↓ move form, its `useActionState` and its toast removed (D22) |
| `app/admin/map/plants/[id]/page.jsx` | `getSpeciesStationIds` → `getSpeciesPlaceId`, wrapped as `linkedStationIds = placeId == null ? [] : [placeId]` |

Still T4's work, and broken until then: the admin place form has no `number` field, so
`createMap2Station`/`updateMap2Station` would violate `map2_stations.number not null` — "Add a
place" and "Save place" error until T4 adds the field. Listing, opening and deleting places, and
the plant form, all work.

## Regression check (`r1.sh regress` vs `after-t2`)

| Page | Run 1 (`after-t3`) | Run 2 (`after-t3b`) | Verdict |
|------|--------------------|---------------------|---------|
| home | `0 (0)` | `0 (0)` | unchanged |
| about | `1046.87 (0.000142)` | `1266.79 (0.000172)` | render noise, see below |
| faq | `0 (0)` | `605.80 (0.000131)` | render noise, see below |
| species | `228428 (0.0467)` | `228428 (0.0467)` | **expected**: the sidebar now lists the places by number |

The about/faq diffs are headless-render nondeterminism, not a T3 side effect. Two runs of the
*same* build differ by the same order of magnitude (`about` 219.93, `faq` 605.80 between
`after-t3` and `after-t3b`), and no differing pixel survives an 8% threshold:

```console
$ magick after-t2-about-1440.png after-t3b-about-1440.png -compose difference -composite \
    -colorspace Gray -format "max-diff: %[fx:maxima*255] mean: %[fx:mean*255]\n" info:
max-diff: 3.06828 mean: 0.0378663      # about  — invisible (3/255)
max-diff: 1.21266 mean: 0.0288501      # faq    — invisible (1/255)
max-diff: 231.218 mean: 13.5298        # species — the real, expected change
```

T2's outcome recorded the same about/species noise. `/map2` and `/admin/map/stations` were also
shot and reviewed: `/map2` still renders (29 published places as pins; the labels read "STATION"
because the new rows have no `eyebrow`, and the pins sit at the new 3D-frame coordinates on the
old 2D artwork — both go away with `/map2` in T7). `/admin/map/stations` lists the 30 places in
number order with their plant chips.
