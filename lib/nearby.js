import { getSql } from "./db.js";
import { DEFAULT_PLACES, PLACE_CATEGORIES } from "../db/content-defaults.mjs";

export { PLACE_CATEGORIES };

export function isPlaceCategory(value) {
  return PLACE_CATEGORIES.includes(value);
}

// Groups `place_photos` rows by place id, preserving their order.
function groupPhotos(rows) {
  const byPlace = new Map();
  for (const row of rows) {
    if (!byPlace.has(row.place_id)) byPlace.set(row.place_id, []);
    byPlace.get(row.place_id).push({
      id: row.id,
      path: row.path,
      alt: row.alt || "",
    });
  }
  return byPlace;
}

// Public shape used by /nearby.
function toPublicPlace(row, photos) {
  return {
    id: row.id,
    title: row.title,
    tag: row.tag || "",
    category: row.category,
    description: row.description || "",
    distance: row.distance || "",
    travelTime: row.travel_time || "",
    photos,
  };
}

// Public list: published only, in display order, with each place's gallery.
// Falls back to the shipped defaults if the database is unreachable, so the
// page never breaks.
export async function getPublicPlaces() {
  try {
    const sql = getSql();
    const [places, photos] = await Promise.all([
      sql`select id, title, tag, category, description, distance, travel_time
          from nearby_places
          where published = true
          order by position asc, id asc`,
      sql`select place_id, id, path, alt
          from place_photos
          order by position asc, id asc`,
    ]);
    const byPlace = groupPhotos(photos);
    return places.map((row, index) => toPublicPlace(row, byPlace.get(row.id) || []));
  } catch (error) {
    console.error("getPublicPlaces failed; using defaults:", error.message);
    return DEFAULT_PLACES.map((place, index) =>
      toPublicPlace({ ...place, id: `default-${index}` }, []),
    );
  }
}

// -- Admin ----------------------------------------------------------------

export async function listPlacesAdmin() {
  const sql = getSql();
  const [places, photos] = await Promise.all([
    sql`select * from nearby_places order by position asc, id asc`,
    sql`select place_id, id, path, alt
        from place_photos order by position asc, id asc`,
  ]);
  const byPlace = groupPhotos(photos);
  return places.map((row) => ({ ...row, photos: byPlace.get(row.id) || [] }));
}

export async function getPlacesCounts() {
  const rows = await getSql()`
    select published, count(*)::int as count from nearby_places group by published`;
  const counts = { total: 0, published: 0, hidden: 0 };
  for (const row of rows) {
    counts.total += row.count;
    if (row.published) counts.published += row.count;
    else counts.hidden += row.count;
  }
  return counts;
}

export async function getPlace(id) {
  const sql = getSql();
  const rows = await sql`select * from nearby_places where id = ${id} limit 1`;
  const place = rows[0];
  if (!place) return null;
  const photos = await sql`
    select id, path, alt from place_photos
    where place_id = ${id} order by position asc, id asc`;
  return { ...place, photos };
}

async function insertPhotos(sql, placeId, photos) {
  let position = 0;
  for (const photo of photos) {
    await sql`insert into place_photos (place_id, path, alt, position)
              values (${placeId}, ${photo.path}, ${photo.alt || null}, ${position++})`;
  }
}

export async function createPlace(data) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from nearby_places`;
  const rows = await sql`
    insert into nearby_places (
      title, tag, category, description, distance, travel_time, published, position
    ) values (
      ${data.title}, ${data.tag}, ${data.category}, ${data.description},
      ${data.distance}, ${data.travel_time}, ${data.published}, ${Number(max) + 1}
    )
    returning id`;
  const id = rows[0].id;
  await insertPhotos(sql, id, data.photos);
  return id;
}

export async function updatePlace(id, data) {
  const sql = getSql();
  await sql.begin(async (tx) => {
    await tx`
      update nearby_places set
        title = ${data.title},
        tag = ${data.tag},
        category = ${data.category},
        description = ${data.description},
        distance = ${data.distance},
        travel_time = ${data.travel_time},
        published = ${data.published},
        updated_at = now()
      where id = ${id}`;
    // Gallery order is upload order; replacing the rows wholesale keeps it
    // simple. The caller removes any files for photos that are no longer used.
    await tx`delete from place_photos where place_id = ${id}`;
    let position = 0;
    for (const photo of data.photos) {
      await tx`insert into place_photos (place_id, path, alt, position)
               values (${id}, ${photo.path}, ${photo.alt || null}, ${position++})`;
    }
  });
}

// Returns the deleted place's photo paths so the caller can remove the files.
export async function deletePlace(id) {
  const sql = getSql();
  const photos = await sql`
    select path from place_photos where place_id = ${id}`;
  await sql`delete from nearby_places where id = ${id}`;
  return photos.map((row) => row.path);
}

export async function movePlace(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from nearby_places order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update nearby_places set position = ${b.position} where id = ${a.id}`;
    await tx`update nearby_places set position = ${a.position} where id = ${b.id}`;
  });
}
