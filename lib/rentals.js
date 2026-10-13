import { getSql } from "./db.js";
import {
  DEFAULT_RENTALS,
  RENTAL_CATEGORIES,
} from "../db/content-defaults.mjs";

export { RENTAL_CATEGORIES };

// Card tag badge, derived from the (fixed) category so the two never drift.
const TAG_BY_CATEGORY = {
  Venues: "VENUE",
  Equipment: "EQUIPMENT",
  "Tours & Services": "SERVICE",
};

export function rentalTag(category) {
  return TAG_BY_CATEGORY[category] || String(category || "").toUpperCase();
}

export function isRentalCategory(value) {
  return RENTAL_CATEGORIES.includes(value);
}

// Groups `rental_photos` rows by rental id, preserving their order.
function groupPhotos(rows) {
  const byRental = new Map();
  for (const row of rows) {
    if (!byRental.has(row.rental_id)) byRental.set(row.rental_id, []);
    byRental.get(row.rental_id).push({
      id: row.id,
      path: row.path,
      alt: row.alt || "",
    });
  }
  return byRental;
}

// Public shape used by /rentals.
function toPublicRental(row, photos) {
  return {
    id: row.id,
    title: row.title,
    tag: rentalTag(row.category),
    category: row.category,
    description: row.description || "",
    capacity: row.capacity || "",
    rate: row.rate || "",
    photos,
  };
}

// Public list: published only, in display order, with each rental's gallery.
// Falls back to the shipped defaults if the database is unreachable, so the
// page never breaks.
export async function getPublicRentals() {
  try {
    const sql = getSql();
    const [rentals, photos] = await Promise.all([
      sql`select id, title, category, description, capacity, rate
          from rentals
          where published = true
          order by position asc, id asc`,
      sql`select rental_id, id, path, alt
          from rental_photos
          order by position asc, id asc`,
    ]);
    const byRental = groupPhotos(photos);
    return rentals.map((row) =>
      toPublicRental(row, byRental.get(row.id) || []),
    );
  } catch (error) {
    console.error("getPublicRentals failed; using defaults:", error.message);
    return DEFAULT_RENTALS.map((rental) => toPublicRental(rental, []));
  }
}

// -- Admin ----------------------------------------------------------------

export async function listRentalsAdmin() {
  const sql = getSql();
  const [rentals, photos] = await Promise.all([
    sql`select * from rentals order by position asc, id asc`,
    sql`select rental_id, id, path, alt
        from rental_photos order by position asc, id asc`,
  ]);
  const byRental = groupPhotos(photos);
  return rentals.map((row) => ({
    ...row,
    photos: byRental.get(row.id) || [],
    tag: rentalTag(row.category),
  }));
}

export async function getRentalsCounts() {
  const rows = await getSql()`
    select published, count(*)::int as count from rentals group by published`;
  const counts = { total: 0, published: 0, hidden: 0 };
  for (const row of rows) {
    counts.total += row.count;
    if (row.published) counts.published += row.count;
    else counts.hidden += row.count;
  }
  return counts;
}

export async function getRental(id) {
  const sql = getSql();
  const rows = await sql`select * from rentals where id = ${id} limit 1`;
  const rental = rows[0];
  if (!rental) return null;
  const photos = await sql`
    select id, path, alt from rental_photos
    where rental_id = ${id} order by position asc, id asc`;
  return { ...rental, photos, tag: rentalTag(rental.category) };
}

async function insertPhotos(sql, rentalId, photos) {
  let position = 0;
  for (const photo of photos) {
    await sql`insert into rental_photos (rental_id, path, alt, position)
              values (${rentalId}, ${photo.path}, ${photo.alt || null}, ${position++})`;
  }
}

export async function createRental(data) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from rentals`;
  const rows = await sql`
    insert into rentals (
      title, category, description, capacity, rate, published, position
    ) values (
      ${data.title}, ${data.category}, ${data.description}, ${data.capacity},
      ${data.rate}, ${data.published}, ${Number(max) + 1}
    )
    returning id`;
  const id = rows[0].id;
  await insertPhotos(sql, id, data.photos);
  return id;
}

export async function updateRental(id, data) {
  const sql = getSql();
  await sql.begin(async (tx) => {
    await tx`
      update rentals set
        title = ${data.title},
        category = ${data.category},
        description = ${data.description},
        capacity = ${data.capacity},
        rate = ${data.rate},
        published = ${data.published},
        updated_at = now()
      where id = ${id}`;
    // Gallery order is upload order; replacing the rows wholesale keeps it
    // simple. The caller removes any files for photos that are no longer used.
    await tx`delete from rental_photos where rental_id = ${id}`;
    let position = 0;
    for (const photo of data.photos) {
      await tx`insert into rental_photos (rental_id, path, alt, position)
               values (${id}, ${photo.path}, ${photo.alt || null}, ${position++})`;
    }
  });
}

// Returns the deleted rental's photo paths so the caller can remove the files.
export async function deleteRental(id) {
  const sql = getSql();
  const photos = await sql`
    select path from rental_photos where rental_id = ${id}`;
  await sql`delete from rentals where id = ${id}`;
  return photos.map((row) => row.path);
}

export async function moveRental(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from rentals order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update rentals set position = ${b.position} where id = ${a.id}`;
    await tx`update rentals set position = ${a.position} where id = ${b.id}`;
  });
}
