// Empties every content table so `npm run db:seed` starts from the defaults
// (docs/redesign/C1-content-seed.md D10, Appendix C). Keeps users, sessions,
// site_settings and _migrations. Refuses without --yes.
//
//   npm run db:reset-content            # lists what it would empty, exits 1
//   npm run db:reset-content -- --yes   # empties it
import postgres from "postgres";

const TABLES = [
  "species_photos",
  "map2_hotspots",
  "map2_station_species",
  "map2_stations",
  "species",
  "faqs",
  "rental_photos",
  "rentals",
  "place_photos",
  "nearby_places",
  "bookings",
  "blocked_dates",
  "time_slots",
  "booking_types",
];

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const confirmed = process.argv.slice(2).includes("--yes");
const sql = postgres(url, { max: 1 });

async function main() {
  console.log(confirmed ? "Emptying content tables:" : "Would empty these content tables:");
  for (const table of TABLES) {
    const [{ count }] = await sql`select count(*)::int as count from ${sql(table)}`;
    console.log(`  ${table.padEnd(22)} ${count} row(s)`);
  }
  console.log("Kept: users, sessions, site_settings, _migrations.");

  if (!confirmed) {
    console.error("Nothing changed. Run with --yes to empty them.");
    return 1;
  }

  await sql.begin(
    (tx) => tx`truncate table ${tx(TABLES)} restart identity cascade`,
  );
  console.log(`emptied ${TABLES.length} tables; run npm run db:seed for the defaults`);
  return 0;
}

main()
  .then(async (code) => {
    await sql.end();
    process.exit(code);
  })
  .catch(async (error) => {
    console.error(error);
    try {
      await sql.end();
    } catch {}
    process.exit(1);
  });
