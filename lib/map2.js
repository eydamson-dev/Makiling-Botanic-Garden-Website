import { getSql, isDatabaseConfigured } from "./db.js";
import {
  DEFAULT_MAP2_SPECIES,
  DEFAULT_MAP2_STATIONS,
} from "../db/content-defaults.mjs";

// Map2 public payload + admin reads/writes. Stations own their map position and
// link to plants; only plants own 3D models.

const MAP = {
  image: "/images/map2/map.webp",
  width: 2497,
  height: 2719,
  pin: "/images/map2/pin.png",
};

const num = (value, fallback = 0) =>
  value === null || value === undefined ? fallback : Number(value);

export function toModel(row) {
  if (!row?.model_path) return null;
  return {
    src: row.model_path,
    poster: row.model_poster_path || null,
    scale: num(row.model_scale, 1),
    rotationY: num(row.model_rotation_y, 0),
    cameraDistance: num(row.model_camera_distance, 2.4),
  };
}

export function toHotspot(row) {
  return {
    id: row.id,
    label: row.label,
    description: row.description || "",
    x: num(row.x, 0.5),
    y: num(row.y, 0.5),
    z: num(row.z, 0.5),
  };
}

function toSpecies(row, hotspots) {
  return {
    id: row.id,
    name: row.common_name,
    scientific: row.scientific_name || "",
    statusTag: row.status_tag || "",
    description: row.description || "",
    categories: Array.isArray(row.categories) ? row.categories : [],
    bloomSeason: row.bloom_season || "",
    conservationStatus: row.conservation_status || "",
    featured: Boolean(row.is_featured),
    model: toModel(row),
    hotspots: hotspots.filter((h) => h.species_id === row.id).map(toHotspot),
  };
}

// Species shape used by defaultPayload() (no database): the seeded plants.
function toDefaultSpecies(row, index = 0) {
  return {
    id: row.id,
    name: row.common_name,
    scientific: row.scientific_name || "",
    statusTag: row.status_tag || "",
    description: row.description || "",
    categories: row.categories || [],
    bloomSeason: row.bloom_season || "",
    conservationStatus: row.conservation_status || "",
    featured: false,
    model: row.model_path
      ? {
          src: row.model_path,
          poster: row.model_poster_path,
          scale: 1,
          rotationY: 0,
          cameraDistance: 2.4,
        }
      : null,
    hotspots: (row.hotspots || []).map((hotspot, i) => ({
      ...hotspot,
      id: `hs-${index}-${i}`,
    })),
  };
}

function toStation(row, species, hotspots) {
  return {
    id: row.id,
    eyebrow: row.eyebrow || "",
    title: row.title,
    description: row.description || "",
    photo: row.photo_path || null,
    photoAlt: row.photo_alt || row.title,
    x: num(row.map_x, 0.5),
    y: num(row.map_y, 0.5),
    species: species
      .filter((s) => s.station_id === row.id)
      .sort((a, b) => a.link_position - b.link_position)
      .map((s) => toSpecies(s, hotspots)),
  };
}

// Fallback used when no database is configured (local static preview).
function defaultPayload() {
  const speciesByName = new Map();
  const species = DEFAULT_MAP2_SPECIES.map((plant, index) => {
    const row = {
      id: `default-species-${index + 1}`,
      common_name: plant.common_name,
      scientific_name: plant.scientific_name,
      status_tag: plant.status_tag,
      description: plant.description,
      categories: plant.categories,
      bloom_season: plant.bloom_season,
      conservation_status: plant.conservation_status,
      model_path: plant.model_path,
      model_poster_path: plant.model_poster_path,
      model_scale: 1,
      model_rotation_y: 0,
      model_camera_distance: 2.4,
    };
    speciesByName.set(plant.common_name, row);
    return { ...row, hotspots: plant.hotspots || [] };
  });

  const stations = DEFAULT_MAP2_STATIONS.map((station, index) => {
    const linked = station.species ? speciesByName.get(station.species) : null;
    const linkedHotspots = linked
      ? (DEFAULT_MAP2_SPECIES.find(
          (p) => p.common_name === linked.common_name,
        )?.hotspots || []).map((h, i) => ({ ...h, id: `hs-${index}-${i}` }))
      : [];

    return {
      id: `default-station-${index + 1}`,
      eyebrow: station.eyebrow,
      title: station.title,
      description: station.description,
      photo: station.photo_path,
      photoAlt: station.photo_alt,
      x: station.map_x,
      y: station.map_y,
      species: linked
        ? [
            {
              id: linked.id,
              name: linked.common_name,
              scientific: linked.scientific_name || "",
              statusTag: linked.status_tag || "",
              description: linked.description || "",
              categories: linked.categories || [],
              bloomSeason: linked.bloom_season || "",
              conservationStatus: linked.conservation_status || "",
              featured: true,
              model: linked.model_path
                ? {
                    src: linked.model_path,
                    poster: linked.model_poster_path,
                    scale: 1,
                    rotationY: 0,
                    cameraDistance: 2.4,
                  }
                : null,
              hotspots: linkedHotspots,
            },
          ]
        : [],
    };
  });

  return { map: MAP, stations, species: species.map(toDefaultSpecies), source: "defaults" };
}

export async function getPublicMap2Data() {
  if (!isDatabaseConfigured()) return defaultPayload();

  try {
    const sql = getSql();
    const stationRows = await sql`
      select * from map2_stations
      where published = true
      order by position asc, id asc`;
    if (stationRows.length === 0) return defaultPayload();

    const speciesRows = await sql`
      select sp.*, link.station_id, link.position as link_position,
             link.is_featured
      from map2_station_species link
      join species sp on sp.id = link.species_id
      join map2_stations st on st.id = link.station_id
      where st.published = true and sp.published = true
      order by link.station_id asc, link.position asc`;

    const hotspots = await sql`select * from map2_hotspots order by position asc, id asc`;

    // Every published species with a model, so a /map2?species=<id> deep link
    // resolves even when the plant is not linked to a station yet.
    const modeledSpeciesRows = await sql`
      select * from species
      where published = true and model_path is not null
      order by position asc, id asc`;

    return {
      map: MAP,
      stations: stationRows.map((row) =>
        toStation(row, speciesRows, hotspots),
      ),
      species: modeledSpeciesRows.map((row) => toSpecies(row, hotspots)),
      source: "database",
    };
  } catch (error) {
    console.error("getPublicMap2Data failed; using defaults:", error.message);
    return defaultPayload();
  }
}

// -- Admin ---------------------------------------------------------------

export async function listMap2StationsAdmin() {
  return getSql()`
    select * from map2_stations
    order by number asc, id asc`;
}

export async function getMap2Station(id) {
  const rows = await getSql()`
    select * from map2_stations where id = ${id} limit 1`;
  return rows[0] ?? null;
}

export async function getMap2StationSpecies(id) {
  return getSql()`
    select sp.id, sp.common_name, sp.scientific_name, link.position,
           link.is_featured
    from map2_station_species link
    join species sp on sp.id = link.species_id
    where link.station_id = ${id}
    order by link.position asc, sp.id asc`;
}

// R1 D18/D21: places are ordered by their number, so position mirrors it.
// eyebrow, photo_path and photo_alt are no longer edited (columns kept, unused).
export async function createMap2Station(data) {
  const rows = await getSql()`
    insert into map2_stations (
      number, title, description, map_x, map_y, position, published
    ) values (
      ${data.number}, ${data.title}, ${data.description},
      ${data.map_x}, ${data.map_y}, ${data.number}, ${data.published}
    )
    returning id`;
  return rows[0].id;
}

export async function updateMap2Station(id, data) {
  const sql = getSql();
  await sql`
    update map2_stations set
      number = ${data.number},
      title = ${data.title},
      description = ${data.description},
      map_x = ${data.map_x},
      map_y = ${data.map_y},
      position = ${data.number},
      published = ${data.published},
      updated_at = now()
    where id = ${id}`;
}

export async function deleteMap2Station(id) {
  await getSql()`delete from map2_stations where id = ${id}`;
}

// Replace a place's plant links. `speciesIds` is ordered. A plant is at one
// place only (R1 D22), so a plant picked here is *moved* away from its old
// place; the return value says how many moved. `featuredId` picks the plant the
// map's hover card shows and falls back to the first of the list.
export async function setMap2StationSpecies(stationId, speciesIds, featuredId) {
  const sql = getSql();
  const ids = speciesIds || [];
  const featured =
    featuredId && ids.includes(featuredId) ? featuredId : ids[0] ?? null;
  let moved = 0;
  await sql.begin(async (tx) => {
    if (ids.length > 0) {
      // A plain array binds as an integer array; tx.array() without a type
      // sends text[] and the comparison fails with "integer = text".
      const movedRows = await tx`
        delete from map2_station_species
        where species_id = any(${ids}) and station_id <> ${stationId}
        returning species_id`;
      moved = movedRows.length;
    }
    await tx`delete from map2_station_species where station_id = ${stationId}`;
    let position = 0;
    for (const speciesId of ids) {
      await tx`
        insert into map2_station_species (
          station_id, species_id, position, is_featured
        ) values (
          ${stationId}, ${speciesId}, ${position}, ${speciesId === featured}
        )
        on conflict do nothing`;
      position += 1;
    }
  });
  return { moved };
}

// R1 D22: place numbers are unique. Returns the place that already holds the
// number (ignoring the place being edited), or null.
export async function findPlaceByNumber(number, exceptId) {
  const rows = await getSql()`
    select id, number, title from map2_stations
    where number = ${number} and id <> ${exceptId || 0}
    limit 1`;
  return rows[0] ?? null;
}

// Default number for "Add a place": one past the highest in use (capped at 999).
export async function getNextPlaceNumber() {
  const [{ n }] = await getSql()`
    select coalesce(max(number), 0) + 1 as n from map2_stations`;
  return Math.min(Number(n), 999);
}

// One row per linked plant: which place it is at (a plant is at one place).
export async function listSpeciesPlaces() {
  return getSql()`
    select link.species_id, st.id as station_id, st.number, st.title
    from map2_station_species link
    join map2_stations st on st.id = link.station_id
    order by st.number asc, link.position asc, link.species_id asc`;
}

// The other places' pins, for the admin placement picker's grey dots.
export async function listPlacePins(exceptId) {
  return getSql()`
    select id, number, map_x, map_y from map2_stations
    where id <> ${exceptId || 0}
    order by number asc`;
}

// Replace the hotspot list for exactly one owner (station or species).
export async function setMap2Hotspots({ stationId, speciesId }, hotspots) {
  const sql = getSql();
  await sql.begin(async (tx) => {
    if (stationId) {
      await tx`delete from map2_hotspots where station_id = ${stationId}`;
    } else {
      await tx`delete from map2_hotspots where species_id = ${speciesId}`;
    }
    let position = 0;
    for (const spot of hotspots) {
      await tx`
        insert into map2_hotspots (
          station_id, species_id, label, description, x, y, z, position
        ) values (
          ${stationId || null}, ${speciesId || null}, ${spot.label},
          ${spot.description || null}, ${spot.x}, ${spot.y}, ${spot.z},
          ${position++}
        )`;
    }
  });
}

export async function getSpeciesModelHotspots(id) {
  return getSql()`
    select * from map2_hotspots
    where species_id = ${id}
    order by position asc, id asc`;
}

// -- Admin list links (for the card grids and reverse assignment) ----------

// Which plants are at each station, ordered by the station's own position.
export async function getStationSpeciesLinks() {
  return getSql()`
    select link.station_id, st.number, sp.id as species_id, sp.common_name
    from map2_station_species link
    join species sp on sp.id = link.species_id
    join map2_stations st on st.id = link.station_id
    order by st.number asc, link.position asc, sp.id asc`;
}

// Which place each plant is at.
export async function getSpeciesStationLinks() {
  return getSql()`
    select link.species_id, st.id as station_id, st.title as station_title,
           st.number as station_number
    from map2_station_species link
    join map2_stations st on st.id = link.station_id
    order by link.species_id asc, st.number asc, st.id asc`;
}

// The place a plant is at, or null (R1: one place per plant).
export async function getSpeciesPlaceId(speciesId) {
  const rows = await getSql()`
    select station_id from map2_station_species
    where species_id = ${speciesId}
    limit 1`;
  return rows[0]?.station_id ?? null;
}

// Move a plant to one place, or off the map (the reverse of
// setMap2StationSpecies). It appends at the place and becomes that place's
// featured plant when the place has none.
export async function setSpeciesPlace(speciesId, stationId) {
  const sql = getSql();
  const current = await getSpeciesPlaceId(speciesId);
  if (current === stationId) return;
  await sql.begin(async (tx) => {
    await tx`delete from map2_station_species where species_id = ${speciesId}`;
    if (stationId == null) return;
    const [{ max }] = await tx`
      select coalesce(max(position), -1) as max
      from map2_station_species where station_id = ${stationId}`;
    const [{ featured }] = await tx`
      select not exists (
        select 1 from map2_station_species
        where station_id = ${stationId} and is_featured
      ) as featured`;
    await tx`
      insert into map2_station_species (
        station_id, species_id, position, is_featured
      ) values (
        ${stationId}, ${speciesId}, ${Number(max) + 1}, ${featured}
      )
      on conflict do nothing`;
  });
}
