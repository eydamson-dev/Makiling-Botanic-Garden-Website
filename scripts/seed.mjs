// Idempotent seed: default FAQ + site settings, and the first admin account.
// Safe to run on every container start.
import postgres from "postgres";
import bcrypt from "bcryptjs";
import {
  DEFAULT_FAQS,
  DEFAULT_SETTINGS,
  DEFAULT_SPECIES,
  DEFAULT_MAP2_SPECIES,
  DEFAULT_PLACES,
  DEFAULT_PLACE_PLANTS,
} from "../db/content-defaults.mjs";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const sql = postgres(url, { max: 1 });

async function main() {
  const [{ count }] = await sql`select count(*)::int as count from faqs`;
  if (count === 0) {
    let position = 0;
    for (const faq of DEFAULT_FAQS) {
      await sql`insert into faqs (question, answer, position)
                values (${faq.q}, ${faq.a}, ${position++})`;
    }
    console.log(`seeded ${DEFAULT_FAQS.length} FAQs`);
  } else {
    console.log(`faqs already has ${count} row(s)`);
  }

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await sql`insert into site_settings (key, value)
              values (${key}, ${value})
              on conflict (key) do nothing`;
  }
  console.log("site settings ensured");

  const [{ count: speciesCount }] = await sql`select count(*)::int as count from species`;
  if (speciesCount === 0) {
    let position = 0;
    for (const plant of DEFAULT_SPECIES) {
      await sql`insert into species (
                  common_name, scientific_name, status_tag, description,
                  categories, position
                ) values (
                  ${plant.common_name}, ${plant.scientific_name},
                  ${plant.status_tag}, ${plant.description},
                  ${sql.array(plant.categories)}, ${position++}
                )`;
    }
    console.log(`seeded ${DEFAULT_SPECIES.length} species`);
  } else {
    console.log(`species already has ${speciesCount} row(s)`);
  }

  // -- Map2 -------------------------------------------------------------
  // Species that carry a 3D model. Existing rows are reused; only empty model
  // fields are filled so admin edits are never overwritten.
  const speciesByName = new Map();
  {
    const [{ max }] = await sql`select coalesce(max(position), -1) as max from species`;
    let nextPosition = Number(max) + 1;

    for (const plant of DEFAULT_MAP2_SPECIES) {
      const existing = await sql`
        select * from species
        where lower(common_name) = lower(${plant.common_name})
        limit 1`;
      let row = existing[0];

      if (!row) {
        const inserted = await sql`
          insert into species (
            common_name, scientific_name, status_tag, description, categories,
            position, bloom_season, conservation_status,
            model_path, model_poster_path, published
          ) values (
            ${plant.common_name}, ${plant.scientific_name || null},
            ${plant.status_tag || null}, ${plant.description || null},
            ${sql.array(plant.categories || [])}, ${nextPosition++},
            ${plant.bloom_season || null}, ${plant.conservation_status || null},
            ${plant.model_path || null}, ${plant.model_poster_path || null},
            ${plant.published !== false}
          )
          returning *`;
        row = inserted[0];
      } else {
        const updated = await sql`
          update species set
            bloom_season = coalesce(bloom_season, ${plant.bloom_season || null}),
            conservation_status = coalesce(conservation_status, ${plant.conservation_status || null}),
            model_path = coalesce(model_path, ${plant.model_path || null}),
            model_poster_path = coalesce(model_poster_path, ${plant.model_poster_path || null})
          where id = ${row.id}
          returning *`;
        row = updated[0];
      }

      speciesByName.set(plant.common_name, row);

      const [{ count: hotspotCount }] = await sql`
        select count(*)::int as count from map2_hotspots
        where species_id = ${row.id}`;
      if (hotspotCount === 0) {
        let position = 0;
        for (const hotspot of plant.hotspots || []) {
          await sql`
            insert into map2_hotspots (
              species_id, label, description, x, y, z, position
            ) values (
              ${row.id}, ${hotspot.label}, ${hotspot.description || null},
              ${hotspot.x}, ${hotspot.y}, ${hotspot.z}, ${position++}
            )`;
        }
      }
    }
  }

  // -- Places (R1 D11, D12) ---------------------------------------------
  // Migration 0010_places empties map2_stations, so this block seeds the 30
  // numbered legend places and the default plant links. MBG edits them in
  // /admin/map/stations; the block never touches an existing set of places.
  const [{ count: placeCount }] = await sql`
    select count(*)::int as count from map2_stations`;
  if (placeCount === 0) {
    // Include pre-existing species (e.g. Waling-Waling) in place lookups.
    const allSpecies = await sql`select id, common_name from species`;
    for (const row of allSpecies) {
      if (!speciesByName.has(row.common_name)) {
        speciesByName.set(row.common_name, row);
      }
    }

    const placeIdByNumber = new Map();
    for (const place of DEFAULT_PLACES) {
      const inserted = await sql`
        insert into map2_stations (
          number, title, description, map_x, map_y, position, published
        ) values (
          ${place.number}, ${place.title}, ${place.description || null},
          ${place.map_x}, ${place.map_y}, ${place.number}, true
        )
        returning id`;
      placeIdByNumber.set(place.number, inserted[0].id);
    }

    const positionByPlace = new Map();
    for (const link of DEFAULT_PLACE_PLANTS) {
      const plant = speciesByName.get(link.plant);
      const placeId = placeIdByNumber.get(link.place);
      if (!plant || !placeId) continue;
      const position = positionByPlace.get(link.place) || 0;
      positionByPlace.set(link.place, position + 1);
      await sql`
        insert into map2_station_species (
          station_id, species_id, position, is_featured
        ) values (${placeId}, ${plant.id}, ${position}, ${link.featured === true})
        on conflict do nothing`;
    }
    console.log(`seeded ${DEFAULT_PLACES.length} places`);
  } else {
    console.log(`map2_stations already has ${placeCount} row(s)`);
  }

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const existing = await sql`select id from users
                               where lower(email) = lower(${email}) limit 1`;
    if (existing.length === 0) {
      const hash = await bcrypt.hash(password, 12);
      await sql`insert into users (email, name, password_hash)
                values (${email}, ${process.env.ADMIN_NAME || "MBG Admin"}, ${hash})`;
      console.log(`created admin account ${email}`);
    } else {
      console.log(`admin account ${email} already exists`);
    }
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped admin account");
  }
}

main()
  .then(() => sql.end())
  .then(() => process.exit(0))
  .catch(async (error) => {
    console.error(error);
    try {
      await sql.end();
    } catch {}
    process.exit(1);
  });
