import { getSql, isDatabaseConfigured } from "./db.js";
import {
  DEFAULT_SPECIES,
  SPECIES_CATEGORIES,
} from "../db/content-defaults.mjs";

export { SPECIES_CATEGORIES };

// Keep the fixed category list as the source of truth: drop anything unknown,
// de-duplicate, and return them in the canonical order.
export function normalizeCategories(values) {
  const set = new Set(Array.isArray(values) ? values : []);
  return SPECIES_CATEGORIES.filter((category) => set.has(category));
}

// Public shape used by /species. `photo` is a path under /uploads (or null).
function toPublicSpecies(row, index = 0) {
  return {
    id: row.id ?? `default-${index}`,
    name: row.common_name,
    scientific: row.scientific_name || "",
    tag: row.status_tag || "",
    description: row.description || "",
    categories: Array.isArray(row.categories) ? row.categories : [],
    photo: row.photo_path || null,
    photoAlt: row.photo_alt || row.common_name,
  };
}

// Public list: published only, in display order. Falls back to the shipped
// defaults if the database is unreachable, so the page never breaks.
export async function getPublicSpecies() {
  if (!isDatabaseConfigured()) return DEFAULT_SPECIES.map(toPublicSpecies);
  try {
    const rows = await getSql()`
      select id, common_name, scientific_name, status_tag, description,
             categories, photo_path, photo_alt
      from species
      where published = true
      order by position asc, id asc`;
    return rows.map(toPublicSpecies);
  } catch (error) {
    console.error("getPublicSpecies failed; using defaults:", error.message);
    return DEFAULT_SPECIES.map(toPublicSpecies);
  }
}

// -- Admin ----------------------------------------------------------------

export async function listSpeciesAdmin() {
  return getSql()`
    select * from species
    order by position asc, id asc`;
}

export async function getSpeciesCounts() {
  const rows = await getSql()`
    select published, count(*)::int as count from species group by published`;
  const counts = { total: 0, published: 0, hidden: 0 };
  for (const row of rows) {
    counts.total += row.count;
    if (row.published) counts.published += row.count;
    else counts.hidden += row.count;
  }
  return counts;
}

export async function getSpecies(id) {
  const rows = await getSql()`
    select * from species where id = ${id} limit 1`;
  return rows[0] ?? null;
}

export async function createSpecies(data) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from species`;
  const rows = await sql`
    insert into species (
      common_name, scientific_name, status_tag, description,
      categories, photo_path, photo_alt, published, position,
      bloom_season, conservation_status, model_path, model_poster_path
    ) values (
      ${data.common_name}, ${data.scientific_name}, ${data.status_tag},
      ${data.description}, ${sql.array(data.categories)}, ${data.photo_path},
      ${data.photo_alt}, ${data.published}, ${Number(max) + 1},
      ${data.bloom_season}, ${data.conservation_status},
      ${data.model_path}, ${data.model_poster_path}
    )
    returning id`;
  return rows[0].id;
}

export async function updateSpecies(id, data) {
  const sql = getSql();
  await sql`
    update species set
      common_name = ${data.common_name},
      scientific_name = ${data.scientific_name},
      status_tag = ${data.status_tag},
      description = ${data.description},
      categories = ${sql.array(data.categories)},
      photo_path = ${data.photo_path},
      photo_alt = ${data.photo_alt},
      published = ${data.published},
      bloom_season = ${data.bloom_season},
      conservation_status = ${data.conservation_status},
      model_path = ${data.model_path},
      model_poster_path = ${data.model_poster_path},
      updated_at = now()
    where id = ${id}`;
}

// Returns the deleted row's photo path so the caller can remove the file.
export async function deleteSpecies(id) {
  const rows = await getSql()`
    delete from species where id = ${id} returning photo_path`;
  return rows[0]?.photo_path ?? null;
}

export async function moveSpecies(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from species order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update species set position = ${b.position} where id = ${a.id}`;
    await tx`update species set position = ${a.position} where id = ${b.id}`;
  });
}
