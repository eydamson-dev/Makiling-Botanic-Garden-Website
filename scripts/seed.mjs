// Idempotent seed: default FAQs, site settings, plants and places (each only into an
// empty table), and the first admin account.
// Safe to run on every container start.
import postgres from "postgres";
import bcrypt from "bcryptjs";
import {
  DEFAULT_FAQS,
  DEFAULT_SETTINGS,
  DEFAULT_PLANTS,
  DEFAULT_PLACES,
  DEFAULT_PLACE_PLANTS,
  toPlantRow,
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

  // -- Plants (C1 D9) ----------------------------------------------------
  // Seeded only into an empty table, with their hotspots and photos, so a plant MBG
  // edits or deletes in the admin is never re-created. One transaction: a failed seed
  // leaves the table empty and the next start tries again.
  const [{ count: speciesCount }] = await sql`select count(*)::int as count from species`;
  if (speciesCount === 0) {
    let photoCount = 0;
    await sql.begin(async (tx) => {
      for (const [position, plant] of DEFAULT_PLANTS.entries()) {
        const row = toPlantRow(plant);
        const [{ id }] = await tx`
          insert into species (
            common_name, scientific_name, family, origin, status_tag,
            conservation_status, categories, description, uses, trivia,
            plant_references, bloom_season, model_path, model_poster_path,
            position, published
          ) values (
            ${row.common_name}, ${row.scientific_name}, ${row.family}, ${row.origin},
            ${row.status_tag}, ${row.conservation_status}, ${tx.array(row.categories)},
            ${row.description}, ${row.uses}, ${row.trivia}, ${row.plant_references},
            ${row.bloom_season}, ${row.model_path}, ${row.model_poster_path},
            ${position}, ${row.published}
          )
          returning id`;
        for (const [index, hotspot] of (plant.hotspots || []).entries()) {
          await tx`
            insert into map2_hotspots (
              species_id, label, description, x, y, z, position
            ) values (
              ${id}, ${hotspot.label}, ${hotspot.description || null},
              ${hotspot.x}, ${hotspot.y}, ${hotspot.z}, ${index}
            )`;
        }
        for (const [index, photo] of (plant.photos || []).entries()) {
          await tx`
            insert into species_photos (species_id, path, alt, position)
            values (${id}, ${photo.src}, ${photo.alt || null}, ${index})`;
          photoCount++;
        }
      }
    });
    console.log(`seeded ${DEFAULT_PLANTS.length} plants, ${photoCount} photos`);
  } else {
    console.log(`species already has ${speciesCount} row(s)`);
  }

  // -- Places (R1 D11, D12) ---------------------------------------------
  // Migration 0010_places empties map2_stations, so this block seeds the 30
  // numbered legend places and the default plant links. MBG edits them in
  // /admin/map/stations; the block never touches an existing set of places.
  const [{ count: placeCount }] = await sql`
    select count(*)::int as count from map2_stations`;
  if (placeCount === 0) {
    // Links go by name, so they follow whatever plants the table holds.
    const speciesByName = new Map();
    for (const row of await sql`select id, common_name from species`) {
      if (!speciesByName.has(row.common_name)) speciesByName.set(row.common_name, row);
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
