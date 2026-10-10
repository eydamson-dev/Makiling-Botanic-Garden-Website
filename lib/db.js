import postgres from "postgres";

// A single Postgres client, cached across hot reloads in development.
const globalForDb = globalThis;

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
    // postgres.js throws on `undefined` parameters by default.
    transform: { undefined: null },
  });
}

export function getSql() {
  if (!globalForDb.__mbgSql) {
    globalForDb.__mbgSql = createClient();
  }
  return globalForDb.__mbgSql;
}
