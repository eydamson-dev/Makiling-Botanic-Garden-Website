#!/bin/sh
# Container entrypoint: wait for Postgres, migrate, seed defaults, then run the
# Next.js server behind nginx.
set -e

if [ -n "$DATABASE_URL" ]; then
  attempt=0
  until node scripts/migrate.mjs; do
    attempt=$((attempt + 1))
    if [ "$attempt" -ge 30 ]; then
      echo "Database not reachable after $attempt attempts; aborting." >&2
      exit 1
    fi
    echo "Waiting for database... (attempt $attempt)"
    sleep 2
  done

  node scripts/seed.mjs || echo "seed step failed (continuing)"
else
  echo "DATABASE_URL not set; skipping migrations" >&2
fi

node server.js &
exec nginx -g 'daemon off;'
