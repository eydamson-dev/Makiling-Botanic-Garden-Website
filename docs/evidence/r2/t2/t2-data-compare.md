# R2 T2 — migration 0009 and data layer

Nothing changes on screen in T2: the migration adds columns and a table, and `lib/species.js`
gains new functions that nothing renders yet. Database: the R2 test database `r2-pg`
(127.0.0.1:5433), seeded, then `fixture.sql` (plan Appendix B) applied after the migration.

## Before

`species` has no family/origin/uses/trivia/plant_references; no `species_photos` table
(`db/migrations.mjs` at `b374b2e`).

## After

`docker exec r2-pg psql -U mbg -d mbg -c '\d species_photos'`

```text
                                       Table "public.species_photos"
   Column   |           Type           | Collation | Nullable |                  Default                   
------------+--------------------------+-----------+----------+--------------------------------------------
 id         | integer                  |           | not null | nextval('species_photos_id_seq'::regclass)
 species_id | integer                  |           | not null | 
 path       | text                     |           | not null | 
 alt        | text                     |           |          | 
 position   | integer                  |           | not null | 0
 created_at | timestamp with time zone |           | not null | now()
Indexes:
    "species_photos_pkey" PRIMARY KEY, btree (id)
    "species_photos_species_idx" btree (species_id, "position", id)
Foreign-key constraints:
    "species_photos_species_id_fkey" FOREIGN KEY (species_id) REFERENCES species(id) ON DELETE CASCADE
```

`docker exec r2-pg psql -U mbg -d mbg -c "select id from _migrations order by id desc limit 2"`

```text
          id          
----------------------
 0009_species_profile
 0008_faq_redesign
(2 rows)
```

`docker exec r2-pg psql -U mbg -d mbg -c "select sp.common_name, count(p.*) from species sp left join species_photos p on p.species_id = sp.id group by 1 order by 1"`

```text
       common_name        | count 
--------------------------+-------
 Jade Vine                |     3
 Kabatete                 |     0
 Narra                    |     0
 Philippine Ground Orchid |     0
 Philippine Tree Fern     |     0
 Rafflesia manillana      |     1
 Red Jade Vine            |     0
 Vanilla Orchid           |     0
 Waling-Waling Orchid     |     0
(9 rows)
```

## Migration re-run

First `r2.sh db-up` after the change: `applied 0009_species_profile`. Second `db-up`:
`skip 0009_species_profile (already applied)`, nothing applied.
