// Apply pending migrations. Runnable directly (`npm run db:migrate`) and from
// the container start script.
import postgres from "postgres";
import { migrations } from "../db/migrations.mjs";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const sql = postgres(url, { max: 1 });

async function main() {
  await sql`create table if not exists _migrations (
    id text primary key,
    applied_at timestamptz not null default now()
  )`;

  const applied = await sql`select id from _migrations`;
  const done = new Set(applied.map((row) => row.id));

  for (const migration of migrations) {
    if (done.has(migration.id)) {
      console.log(`skip ${migration.id} (already applied)`);
      continue;
    }
    await sql.begin(async (tx) => {
      for (const statement of migration.statements) {
        await tx.unsafe(statement);
      }
      await tx`insert into _migrations (id) values (${migration.id})`;
    });
    console.log(`applied ${migration.id}`);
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
