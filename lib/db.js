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

// True when a database has been configured for this deployment. Without it the
// public site intentionally runs on the shipped defaults in db/content-defaults.mjs
// (see README); that is a supported mode, not a failure.
export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql() {
  if (!globalForDb.__mbgSql) {
    globalForDb.__mbgSql = createClient();
  }
  return globalForDb.__mbgSql;
}
