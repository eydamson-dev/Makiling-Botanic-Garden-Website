// Idempotent seed: default FAQ + site settings, and the first admin account.
// Safe to run on every container start.
import postgres from "postgres";
import bcrypt from "bcryptjs";
import { DEFAULT_FAQS, DEFAULT_SETTINGS, DEFAULT_SPECIES, DEFAULT_RENTALS, DEFAULT_PLACES } from "../db/content-defaults.mjs";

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

  const [{ count: rentalCount }] = await sql`select count(*)::int as count from rentals`;
  if (rentalCount === 0) {
    let position = 0;
    for (const rental of DEFAULT_RENTALS) {
      await sql`insert into rentals (
                  title, category, description, capacity, rate, position
                ) values (
                  ${rental.title}, ${rental.category}, ${rental.description},
                  ${rental.capacity}, ${rental.rate}, ${position++}
                )`;
    }
    console.log(`seeded ${DEFAULT_RENTALS.length} rentals`);
  } else {
    console.log(`rentals already has ${rentalCount} row(s)`);
  }

  const [{ count: placeCount }] = await sql`select count(*)::int as count from nearby_places`;
  if (placeCount === 0) {
    let position = 0;
    for (const place of DEFAULT_PLACES) {
      await sql`insert into nearby_places (
                  title, tag, category, description, distance, travel_time, position
                ) values (
                  ${place.title}, ${place.tag}, ${place.category}, ${place.description},
                  ${place.distance}, ${place.travel_time}, ${position++}
                )`;
    }
    console.log(`seeded ${DEFAULT_PLACES.length} nearby places`);
  } else {
    console.log(`nearby_places already has ${placeCount} row(s)`);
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
