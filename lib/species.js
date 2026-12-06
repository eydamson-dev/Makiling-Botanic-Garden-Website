import { getSql, isDatabaseConfigured } from "./db.js";
import { toHotspot, toModel } from "./map2.js";
import {
  DEFAULT_MAP2_SPECIES,
  DEFAULT_PLACES,
  DEFAULT_PLACE_PLANTS,
  SPECIES_CATEGORIES,
} from "../db/content-defaults.mjs";

export { SPECIES_CATEGORIES };

// Keep the fixed category list as the source of truth: drop anything unknown,
// de-duplicate, and return them in the canonical order.
export function normalizeCategories(values) {
  const set = new Set(Array.isArray(values) ? values : []);
  return SPECIES_CATEGORIES.filter((category) => set.has(category));
}

// One item per line (uses, plant_references); blank lines are dropped.
function splitLines(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Plant shape used by the RESULT /species page and its pop-up (R2, Appendix D).
function toPagePlant(row, { photos, areas, model, hotspots }) {
  return {
    id: row.id,
    name: row.common_name,
    scientific: row.scientific_name || "",
    tag: row.status_tag || "",
    description: row.description || "",
    family: row.family || "",
    origin: row.origin || "",
    conservationStatus: row.conservation_status || "",
    uses: splitLines(row.uses),
    references: splitLines(row.plant_references),
    trivia: row.trivia || "",
    photos,
    areas,
    model,
    hotspots,
  };
}

// Fallback mirrors the seeded map: the published default plants, each at the
// place DEFAULT_PLACE_PLANTS links it to (R1: one place per plant).
function defaultPlaces() {
  return DEFAULT_PLACES.map((place) => ({
    id: `default-place-${place.number}`,
    number: place.number,
    title: place.title,
    description: place.description || "",
    x: Number(place.map_x),
    y: Number(place.map_y),
  }));
}

function getDefaultSpeciesPage() {
  const places = defaultPlaces();
  const placeByNumber = new Map(places.map((place) => [place.number, place]));
  const linkByPlant = new Map(
    DEFAULT_PLACE_PLANTS.map((link) => [link.plant, link]),
  );
  const plants = DEFAULT_MAP2_SPECIES.filter(
    (plant) => plant.published !== false,
  ).map((plant, i) => {
    const model = toModel(plant);
    const link = linkByPlant.get(plant.common_name);
    const place = link ? placeByNumber.get(link.place) : null;
    return toPagePlant(
      { ...plant, id: `default-species-${i + 1}` },
      {
        photos: [],
        areas: place
          ? [
              {
                id: place.id,
                title: place.title,
                number: place.number,
                featured: link.featured === true,
              },
            ]
          : [],
        model,
        hotspots: (plant.hotspots || []).map((h, k) =>
          toHotspot({ ...h, id: `hs-${i}-${k}` }),
        ),
      },
    );
  });
  const areas = places
    .map(({ id, title, number }) => ({
      id,
      title,
      number,
      count: plants.filter((plant) =>
        plant.areas.some((area) => area.id === id),
      ).length,
    }))
    .filter((area) => area.count > 0);
  return { plants, areas, source: "defaults" };
}

// Public data for /species: every published plant (D2) with its gallery, the
// published places it is linked to (D10) and its 3D model, plus the sidebar places.
export async function getSpeciesPage() {
  if (!isDatabaseConfigured()) return getDefaultSpeciesPage();
  try {
    const sql = getSql();
    const rows = await sql`
      select * from species where published = true
      order by position asc, id asc`;
    const links = await sql`
      select link.species_id, link.station_id, st.title, link.is_featured,
             link.position, st.number
      from map2_station_species link
      join map2_stations st on st.id = link.station_id
      join species sp on sp.id = link.species_id
      where st.published = true and sp.published = true
      order by link.species_id, link.is_featured desc, link.position asc`;
    const photoRows = await sql`
      select species_id, path, alt from species_photos
      order by species_id, position, id`;
    const hotspotRows = await sql`
      select * from map2_hotspots where species_id is not null
      order by position asc, id asc`;

    const areasBySpecies = new Map();
    const stations = new Map();
    for (const link of links) {
      if (!areasBySpecies.has(link.species_id)) areasBySpecies.set(link.species_id, []);
      areasBySpecies.get(link.species_id).push({
        id: link.station_id,
        title: link.title,
        number: link.number,
        featured: link.is_featured === true,
      });
      if (!stations.has(link.station_id)) {
        stations.set(link.station_id, {
          id: link.station_id,
          title: link.title,
          number: link.number,
          plants: new Set(),
        });
      }
      stations.get(link.station_id).plants.add(link.species_id);
    }

    const photosBySpecies = new Map();
    for (const photo of photoRows) {
      if (!photosBySpecies.has(photo.species_id)) photosBySpecies.set(photo.species_id, []);
      photosBySpecies
        .get(photo.species_id)
        .push({ src: photo.path, alt: photo.alt || "" });
    }

    const hotspotsBySpecies = new Map();
    for (const hotspot of hotspotRows) {
      if (!hotspotsBySpecies.has(hotspot.species_id)) {
        hotspotsBySpecies.set(hotspot.species_id, []);
      }
      hotspotsBySpecies.get(hotspot.species_id).push(toHotspot(hotspot));
    }

    const plants = rows.map((row) => {
      const model = toModel(row);
      return toPagePlant(row, {
        photos: photosBySpecies.get(row.id) || [],
        areas: areasBySpecies.get(row.id) || [],
        model,
        hotspots: model ? hotspotsBySpecies.get(row.id) || [] : [],
      });
    });
    const areas = [...stations.values()]
      .sort((a, b) => a.number - b.number || a.id - b.id)
      .map(({ id, title, number, plants: linked }) => ({
        id,
        title,
        number,
        count: linked.size,
      }));
    return { plants, areas, source: "database" };
  } catch (error) {
    console.error("getSpeciesPage failed; using defaults:", error.message);
    return getDefaultSpeciesPage();
  }
}


// Public data for /map (R1 D25, Appendix D): the published places of the garden
// and the published plants that are at one, built on getSpeciesPage() so both
// pages show the same plant shape.
export async function getMapPage() {
  const page = await getSpeciesPage();

  let places = defaultPlaces();
  if (page.source === "database") {
    try {
      const rows = await getSql()`
        select id, number, title, description, map_x, map_y
        from map2_stations where published = true
        order by number asc, id asc`;
      places = rows.map((row) => ({
        id: row.id,
        number: row.number,
        title: row.title,
        description: row.description || "",
        x: Number(row.map_x),
        y: Number(row.map_y),
      }));
    } catch (error) {
      console.error("getMapPage places failed; using defaults:", error.message);
      places = defaultPlaces();
    }
  }

  const byName = (a, b) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  const plants = page.plants
    .filter((plant) => plant.areas.length > 0)
    .map((plant) => ({
      ...plant,
      place: {
        id: plant.areas[0].id,
        number: plant.areas[0].number,
        title: plant.areas[0].title,
      },
    }))
    .sort((a, b) => a.place.number - b.place.number || byName(a, b));

  const withPlants = places.map((place) => {
    const own = plants.filter((plant) => plant.place.id === place.id);
    const featured = own.find((plant) => plant.areas[0].featured === true);
    const ordered = featured
      ? [featured, ...own.filter((plant) => plant !== featured)]
      : own;
    return {
      ...place,
      plantIds: ordered.map((plant) => plant.id),
      featuredId: ordered[0]?.id ?? null,
    };
  });

  return { places: withPlants, plants, source: page.source };
}

// -- Admin ----------------------------------------------------------------

// Each row carries `cover_path`: the plant's first gallery photo (D9), or null.
export async function listSpeciesAdmin() {
  return getSql()`
    select sp.*,
      (select p.path from species_photos p
        where p.species_id = sp.id
        order by p.position, p.id
        limit 1) as cover_path
    from species sp
    order by sp.position asc, sp.id asc`;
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

// The plant's gallery in display order; the first photo is the cover (D9).
export async function getSpeciesPhotos(speciesId) {
  return getSql()`
    select id, path, alt, position from species_photos
    where species_id = ${speciesId}
    order by position, id`;
}

// Replaces the plant's gallery with `photos` ([{ path, alt }]) in the given order.
export async function setSpeciesPhotos(speciesId, photos) {
  await getSql().begin(async (tx) => {
    await tx`delete from species_photos where species_id = ${speciesId}`;
    for (const [index, photo] of photos.entries()) {
      await tx`
        insert into species_photos (species_id, path, alt, position)
        values (${speciesId}, ${photo.path}, ${photo.alt || null}, ${index})`;
    }
  });
}

export async function createSpecies(data) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from species`;
  const rows = await sql`
    insert into species (
      common_name, scientific_name, status_tag, description,
      categories, published, position,
      bloom_season, conservation_status, model_path, model_poster_path,
      family, origin, uses, trivia, plant_references
    ) values (
      ${data.common_name}, ${data.scientific_name}, ${data.status_tag},
      ${data.description}, ${sql.array(data.categories)},
      ${data.published}, ${Number(max) + 1},
      ${data.bloom_season}, ${data.conservation_status},
      ${data.model_path}, ${data.model_poster_path},
      ${data.family}, ${data.origin}, ${data.uses}, ${data.trivia},
      ${data.plant_references}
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
      published = ${data.published},
      bloom_season = ${data.bloom_season},
      conservation_status = ${data.conservation_status},
      model_path = ${data.model_path},
      model_poster_path = ${data.model_poster_path},
      family = ${data.family},
      origin = ${data.origin},
      uses = ${data.uses},
      trivia = ${data.trivia},
      plant_references = ${data.plant_references},
      updated_at = now()
    where id = ${id}`;
}

// Deletes the plant (its gallery rows go by `on delete cascade`) and returns
// its gallery photo paths so the caller can remove the files.
export async function deleteSpecies(id) {
  const sql = getSql();
  const photos = await sql`
    select path from species_photos where species_id = ${id}
    order by position, id`;
  await sql`delete from species where id = ${id}`;
  return photos.map((photo) => photo.path);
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
