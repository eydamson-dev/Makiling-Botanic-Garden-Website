import { getSql, isDatabaseConfigured } from "./db.js";
import {
  DEFAULT_MAP2_SPECIES,
  DEFAULT_MAP2_STATIONS,
} from "../db/content-defaults.mjs";

// Map2 public payload + admin reads/writes. Stations own their map position and
// may own a 3D model (the pavilion); otherwise a linked species supplies it.

const MAP = {
  image: "/images/map2/map.webp",
  width: 2497,
  height: 2719,
  pin: "/images/map2/pin.png",
};

const num = (value, fallback = 0) =>
  value === null || value === undefined ? fallback : Number(value);

function toModel(row) {
  if (!row?.model_path) return null;
  return {
    src: row.model_path,
    poster: row.model_poster_path || null,
    scale: num(row.model_scale, 1),
    rotationY: num(row.model_rotation_y, 0),
    cameraDistance: num(row.model_camera_distance, 2.4),
  };
}

function toHotspot(row) {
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
  const stationHotspots = hotspots
    .filter((h) => h.station_id === row.id)
    .map(toHotspot);
  return {
    id: row.id,
    eyebrow: row.eyebrow || "",
    title: row.title,
    description: row.description || "",
    photo: row.photo_path || null,
    photoAlt: row.photo_alt || row.title,
    x: num(row.map_x, 0.5),
    y: num(row.map_y, 0.5),
    model: toModel(row),
    hotspots: stationHotspots,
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
      model: station.model_path
        ? {
            src: station.model_path,
            poster: station.model_poster_path,
            scale: 1,
            rotationY: 0,
            cameraDistance: 2.4,
          }
        : null,
      hotspots: (station.hotspots || []).map((h, i) => ({
        ...h,
        id: `shs-${index}-${i}`,
      })),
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
    order by position asc, id asc`;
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

export async function getMap2StationHotspots(id) {
  return getSql()`
    select * from map2_hotspots
    where station_id = ${id}
    order by position asc, id asc`;
}

export async function createMap2Station(data) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from map2_stations`;
  const rows = await sql`
    insert into map2_stations (
      title, eyebrow, description, photo_path, photo_alt, map_x, map_y,
      model_path, model_poster_path, position, published
    ) values (
      ${data.title}, ${data.eyebrow}, ${data.description},
      ${data.photo_path}, ${data.photo_alt}, ${data.map_x}, ${data.map_y},
      ${data.model_path}, ${data.model_poster_path}, ${Number(max) + 1},
      ${data.published}
    )
    returning id`;
  return rows[0].id;
}

export async function updateMap2Station(id, data) {
  const sql = getSql();
  await sql`
    update map2_stations set
      title = ${data.title},
      eyebrow = ${data.eyebrow},
      description = ${data.description},
      photo_path = ${data.photo_path},
      photo_alt = ${data.photo_alt},
      map_x = ${data.map_x},
      map_y = ${data.map_y},
      model_path = ${data.model_path},
      model_poster_path = ${data.model_poster_path},
      published = ${data.published},
      updated_at = now()
    where id = ${id}`;
}

export async function deleteMap2Station(id) {
  await getSql()`delete from map2_stations where id = ${id}`;
}

export async function moveMap2Station(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from map2_stations order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;
  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update map2_stations set position = ${b.position} where id = ${a.id}`;
    await tx`update map2_stations set position = ${a.position} where id = ${b.id}`;
  });
}

// Replace a station's species links. `ids` is ordered; the first published
// species with a model becomes the featured one.
export async function setMap2StationSpecies(stationId, ids) {
  const sql = getSql();
  await sql.begin(async (tx) => {
    await tx`delete from map2_station_species where station_id = ${stationId}`;
    let position = 0;
    for (const speciesId of ids) {
      const featured = position === 0;
      await tx`
        insert into map2_station_species (
          station_id, species_id, position, is_featured
        ) values (${stationId}, ${speciesId}, ${position}, ${featured})
        on conflict do nothing`;
      position += 1;
    }
  });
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
    select link.station_id, sp.id as species_id, sp.common_name
    from map2_station_species link
    join species sp on sp.id = link.species_id
    order by link.station_id asc, link.position asc, sp.id asc`;
}

// Which stations each plant is on.
export async function getSpeciesStationLinks() {
  return getSql()`
    select link.species_id, st.id as station_id, st.title as station_title
    from map2_station_species link
    join map2_stations st on st.id = link.station_id
    order by link.species_id asc, st.position asc, st.id asc`;
}

export async function getSpeciesStationIds(speciesId) {
  const rows = await getSql()`
    select station_id from map2_station_species
    where species_id = ${speciesId}
    order by position asc, station_id asc`;
  return rows.map((row) => row.station_id);
}

// Replace a plant's station links (the reverse of setMap2StationSpecies).
// Existing links keep their position; new links append to their station.
export async function setSpeciesStations(speciesId, stationIds) {
  const sql = getSql();
  const existing = await sql`
    select station_id from map2_station_species where species_id = ${speciesId}`;
  const existingIds = new Set(existing.map((row) => row.station_id));
  const wanted = new Set(stationIds);

  await sql.begin(async (tx) => {
    for (const stationId of existingIds) {
      if (!wanted.has(stationId)) {
        await tx`
          delete from map2_station_species
          where species_id = ${speciesId} and station_id = ${stationId}`;
      }
    }
    for (const stationId of wanted) {
      if (existingIds.has(stationId)) continue;
      const [{ max }] = await tx`
        select coalesce(max(position), -1) as max
        from map2_station_species where station_id = ${stationId}`;
      await tx`
        insert into map2_station_species (
          station_id, species_id, position, is_featured
        ) values (${stationId}, ${speciesId}, ${Number(max) + 1}, false)
        on conflict do nothing`;
    }
    // Keep one featured plant per station (the card uses it as the primary).
    for (const stationId of wanted) {
      const rows = await tx`
        select species_id, is_featured from map2_station_species
        where station_id = ${stationId}
        order by position asc, species_id asc`;
      if (rows.length > 0 && !rows.some((row) => row.is_featured)) {
        await tx`
          update map2_station_species set is_featured = true
          where station_id = ${stationId} and species_id = ${rows[0].species_id}`;
      }
    }
  });
}
