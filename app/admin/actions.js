"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  verifyCredentials,
  createSession,
  destroySession,
  requireUser,
} from "../../lib/auth";
import {
  SETTING_KEYS,
  GA_ID_PATTERN,
  normalizeGaId,
  updateSettings,
  createFaq,
  updateFaq,
  deleteFaq,
  moveFaq,
} from "../../lib/content";
import {
  normalizeCategories,
  getSpecies,
  getSpeciesPhotos,
  setSpeciesPhotos,
  createSpecies,
  updateSpecies,
  deleteSpecies,
  moveSpecies,
} from "../../lib/species";
import {
  createMap2Station,
  updateMap2Station,
  deleteMap2Station,
  getMap2Station,
  setMap2StationSpecies,
  setSpeciesPlace,
  setMap2Hotspots,
  findPlaceByNumber,
} from "../../lib/map2";
import { deleteUpload } from "../../lib/media";

export async function loginAction(prevState, formData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }

  let user = null;
  try {
    user = await verifyCredentials(email, password);
  } catch (error) {
    console.error("verifyCredentials failed:", error.message);
    return { error: "Sign-in is unavailable right now. Please try again." };
  }

  if (!user) {
    return { error: "Invalid email or password." };
  }

  await createSession(user.id);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

const MAX_SETTING_LENGTH = 300;
const MAX_FAQ_QUESTION = 300;
const MAX_FAQ_ANSWER = 2000;

export async function saveSettingsAction(prevState, formData) {
  await requireUser();

  const entries = {};
  const errors = {};
  for (const key of SETTING_KEYS) {
    const value = String(formData.get(key) ?? "").trim();
    if (value.length > MAX_SETTING_LENGTH) errors[key] = "This value is too long.";
    entries[key] = value;
  }

  // The booking form URL is optional, but when set it must be a full http(s) URL.
  if (entries.booking_url && !/^https?:\/\//i.test(entries.booking_url)) {
    errors.booking_url = "Enter a full URL starting with http:// or https://.";
  }

  // Analytics ID (A1): optional; GA4 Measurement IDs are stored upper-case.
  entries.ga_measurement_id = normalizeGaId(entries.ga_measurement_id);
  if (entries.ga_measurement_id && !GA_ID_PATTERN.test(entries.ga_measurement_id)) {
    errors.ga_measurement_id =
      "Enter a Measurement ID like G-XXXXXXXXXX (letters and digits after G-).";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  await updateSettings(entries);
  revalidatePath("/faq");
  revalidatePath("/admin/settings");
  return { ok: true, message: "Settings saved." };
}

export async function saveFaqAction(prevState, formData) {
  await requireUser();

  const id = formData.get("id");
  const question = String(formData.get("question") ?? "").trim();
  const answer = String(formData.get("answer") ?? "").trim();

  if (!question || !answer) {
    return { ok: false, message: "Question and answer are both required." };
  }
  if (question.length > MAX_FAQ_QUESTION || answer.length > MAX_FAQ_ANSWER) {
    return { ok: false, message: "That value is too long." };
  }

  if (id) {
    await updateFaq(Number(id), { question, answer });
  } else {
    await createFaq({ question, answer });
  }

  revalidatePath("/admin/faqs");
  revalidatePath("/faq");
  return { ok: true, message: id ? "FAQ saved." : "FAQ added." };
}

export async function deleteFaqAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That FAQ no longer exists." };
  }

  await deleteFaq(id);
  revalidatePath("/admin/faqs");
  revalidatePath("/faq");
  // The row unmounts together with the FAQ it belongs to, so a toast rendered
  // from its action state would never appear. Hand the outcome over in the URL
  // instead (same pattern as deleting a species).
  redirect("/admin/faqs?notice=faq-deleted");
}

export async function moveFaqAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That FAQ no longer exists." };
  }
  if (direction !== "up" && direction !== "down") {
    return { ok: false, message: "Unknown direction." };
  }

  await moveFaq(id, direction);
  revalidatePath("/admin/faqs");
  revalidatePath("/faq");
  return { ok: true, message: "FAQ order updated." };
}

// -- Species --------------------------------------------------------------

const MAX_SPECIES_NAME = 200;
const MAX_SPECIES_TAG = 60;
const MAX_SPECIES_DESC = 600;
const MAX_SPECIES_ALT = 200;
const MAX_FACT = 120;
const MAX_FAMILY = 120;
const MAX_ORIGIN = 120;
const MAX_LIST = 1200;
const MAX_TRIVIA = 600;
const MAX_PHOTOS = 12;

// Hotspot rows come from repeatable form fields. Coordinates are normalized
// 0..1 within the exported model's bounding box.
function parseHotspots(formData) {
  const labels = formData.getAll("hotspot_label").map((v) => String(v).trim());
  const descriptions = formData.getAll("hotspot_description").map((v) => String(v).trim());
  const xs = formData.getAll("hotspot_x").map((v) => String(v).trim());
  const ys = formData.getAll("hotspot_y").map((v) => String(v).trim());
  const zs = formData.getAll("hotspot_z").map((v) => String(v).trim());

  const spots = [];
  const errors = [];
  for (let i = 0; i < labels.length; i += 1) {
    if (!labels[i] && !descriptions[i]) continue;
    if (!labels[i]) {
      errors.push(`Hotspot ${i + 1} needs a label.`);
      continue;
    }
    const x = Number(xs[i]);
    const y = Number(ys[i]);
    const z = Number(zs[i]);
    if (
      !Number.isFinite(x) || x < 0 || x > 1 ||
      !Number.isFinite(y) || y < 0 || y > 1 ||
      !Number.isFinite(z) || z < 0 || z > 1
    ) {
      errors.push(`Hotspot ${i + 1} coordinates must be between 0 and 1.`);
      continue;
    }
    spots.push({ label: labels[i], description: descriptions[i] || null, x, y, z });
  }
  return { spots, errors };
}

// Validates a public asset path for a given kind.
function assetPath(value, prefixes) {
  const raw = String(value || "").trim();
  if (!raw) return null;
  return prefixes.some((prefix) => raw.startsWith(prefix)) ? raw : null;
}

// Gallery rows from the photo list: `photo_path` and `photo_alt` zipped by index.
// A path is kept only if it is a species upload or already one of the plant's
// stored photos (`keepPaths`: migrated and fixture photos can live elsewhere).
function parsePhotos(formData, keepPaths) {
  const paths = formData.getAll("photo_path").map((v) => String(v).trim());
  const alts = formData.getAll("photo_alt").map((v) => String(v).trim());
  const keep = new Set(keepPaths);
  const seen = new Set();
  const photos = [];
  paths.forEach((path, index) => {
    if (!path || seen.has(path)) return;
    if (!path.startsWith("/uploads/species/") && !keep.has(path)) return;
    seen.add(path);
    photos.push({ path, alt: (alts[index] || "").slice(0, MAX_SPECIES_ALT) });
  });
  return photos;
}

// Shared parsing/validation for the species create + update forms.
function parseSpeciesForm(formData, keepPaths = []) {
  const commonName = String(formData.get("common_name") ?? "").trim();
  const scientificName = String(formData.get("scientific_name") ?? "").trim();
  const statusTag = String(formData.get("status_tag") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const bloomSeason = String(formData.get("bloom_season") ?? "").trim();
  const conservation = String(formData.get("conservation_status") ?? "").trim();
  const family = String(formData.get("family") ?? "").trim();
  const origin = String(formData.get("origin") ?? "").trim();
  const uses = String(formData.get("uses") ?? "").trim();
  const trivia = String(formData.get("trivia") ?? "").trim();
  const references = String(formData.get("plant_references") ?? "").trim();
  const categories = normalizeCategories(formData.getAll("categories"));
  const published = formData.get("published") === "on";
  const removeModel = formData.get("remove_model") === "1";

  // R1: a plant is at one place, chosen with a single select.
  const stationIdRaw = Number(formData.get("station_id"));
  const stationId =
    Number.isInteger(stationIdRaw) && stationIdRaw > 0 ? stationIdRaw : null;

  const photos = parsePhotos(formData, keepPaths);
  const modelPath = removeModel
    ? null
    : assetPath(formData.get("model_path"), ["/uploads/models/", "/models/map2/"]);
  const posterPath = removeModel
    ? null
    : assetPath(formData.get("model_poster_path"), [
        "/uploads/models/",
        "/models/map2/",
      ]);

  const errors = {};
  if (!commonName) errors.common_name = "A common name is required.";
  else if (commonName.length > MAX_SPECIES_NAME)
    errors.common_name = "That name is too long.";
  if (scientificName.length > MAX_SPECIES_NAME)
    errors.scientific_name = "That name is too long.";
  if (statusTag.length > MAX_SPECIES_TAG)
    errors.status_tag = "That status is too long.";
  if (description.length > MAX_SPECIES_DESC)
    errors.description = "That description is too long.";
  if (bloomSeason.length > MAX_FACT)
    errors.bloom_season = "That bloom season is too long.";
  if (conservation.length > MAX_FACT)
    errors.conservation_status = "That status is too long.";
  if (family.length > MAX_FAMILY) errors.family = "That family is too long.";
  if (origin.length > MAX_ORIGIN) errors.origin = "That origin is too long.";
  if (uses.length > MAX_LIST) errors.uses = "That list is too long.";
  if (trivia.length > MAX_TRIVIA) errors.trivia = "That text is too long.";
  if (references.length > MAX_LIST)
    errors.plant_references = "That list is too long.";
  if (photos.length > MAX_PHOTOS) errors.photos = "Only 12 photos per plant.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      common_name: commonName,
      scientific_name: scientificName || null,
      status_tag: statusTag || null,
      description: description || null,
      categories,
      published,
      bloom_season: bloomSeason || null,
      conservation_status: conservation || null,
      model_path: modelPath,
      model_poster_path: posterPath,
      removeModel,
      family: family || null,
      origin: origin || null,
      uses: uses || null,
      trivia: trivia || null,
      plant_references: references || null,
    },
    stationId,
    photos,
  };
}

export async function createSpeciesAction(prevState, formData) {
  await requireUser();

  const parsed = parseSpeciesForm(formData);
  const hotspots = parseHotspots(formData);
  if (parsed.errors || hotspots.errors.length > 0) {
    return {
      ok: false,
      errors: {
        ...(parsed.errors || {}),
        ...(hotspots.errors.length ? { hotspots: hotspots.errors[0] } : {}),
      },
      message: "Please fix the highlighted fields.",
    };
  }

  const id = await createSpecies(parsed.data);
  await setSpeciesPhotos(id, parsed.photos);
  await setSpeciesPlace(id, parsed.stationId);
  await setMap2Hotspots({ speciesId: id }, hotspots.spots);
  revalidatePath("/species");
  revalidatePath("/map");
  revalidatePath("/admin/map/plants");
  redirect(`/admin/map/plants/${id}?notice=species-added`);
}

export async function updateSpeciesAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown species." };
  }

  const currentPhotos = await getSpeciesPhotos(id);
  const parsed = parseSpeciesForm(
    formData,
    currentPhotos.map((p) => p.path),
  );
  const hotspots = parseHotspots(formData);
  if (parsed.errors || hotspots.errors.length > 0) {
    return {
      ok: false,
      errors: {
        ...(parsed.errors || {}),
        ...(hotspots.errors.length ? { hotspots: hotspots.errors[0] } : {}),
      },
      message: "Please fix the highlighted fields.",
    };
  }

  const current = await getSpecies(id);
  if (!current) return { ok: false, message: "That species no longer exists." };

  // Remove the files of photos dropped from the gallery, then store the list.
  const keptPaths = new Set(parsed.photos.map((photo) => photo.path));
  for (const photo of currentPhotos) {
    if (!keptPaths.has(photo.path)) await deleteUpload(photo.path);
  }
  await setSpeciesPhotos(id, parsed.photos);

  // Same handling for the 3D model + poster.
  let modelPath = parsed.data.model_path;
  let posterPath = parsed.data.model_poster_path;
  if (parsed.data.removeModel) {
    if (current.model_path) await deleteUpload(current.model_path);
    if (current.model_poster_path) await deleteUpload(current.model_poster_path);
    modelPath = null;
    posterPath = null;
  } else {
    if (modelPath && modelPath !== current.model_path) {
      if (current.model_path) await deleteUpload(current.model_path);
    } else {
      modelPath = current.model_path;
    }
    if (posterPath && posterPath !== current.model_poster_path) {
      if (current.model_poster_path) await deleteUpload(current.model_poster_path);
    } else {
      posterPath = current.model_poster_path;
    }
  }

  await updateSpecies(id, {
    ...parsed.data,
    model_path: modelPath,
    model_poster_path: posterPath,
  });
  await setSpeciesPlace(id, parsed.stationId);
  await setMap2Hotspots({ speciesId: id }, hotspots.spots);
  revalidatePath("/species");
  revalidatePath("/map");
  revalidatePath("/admin/map/plants");
  revalidatePath(`/admin/map/plants/${id}`);
  return { ok: true, message: "Species saved." };
}

export async function deleteSpeciesAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That species no longer exists." };
  }

  const paths = await deleteSpecies(id);
  for (const p of paths) await deleteUpload(p);

  revalidatePath("/species");
  revalidatePath("/admin/map/plants");
  redirect("/admin/map/plants?notice=species-deleted");
}

export async function moveSpeciesAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That species no longer exists." };
  }
  if (direction !== "up" && direction !== "down") {
    return { ok: false, message: "Unknown direction." };
  }

  await moveSpecies(id, direction);
  revalidatePath("/species");
  revalidatePath("/admin/map/plants");
  return { ok: true, message: "Species order updated." };
}

// -- Map places (map2_stations) -------------------------------------------

const MAX_STATION_TITLE = 200;
const MAX_STATION_DESC = 1000;

// A place number is unique (R1 D22). The clash is looked up before saving, and
// the unique constraint is caught as well in case two saves race.
function numberClash(error) {
  if (error?.code !== "23505") return false;
  const where = `${error.constraint_name || ""} ${error.detail || ""} ${error.message || ""}`;
  return where.includes("map2_stations_number_key") || where.includes("(number)");
}

function clashError(number, title) {
  return {
    ok: false,
    errors: {
      number: title
        ? `Place #${number} already exists: ${title}.`
        : `Place #${number} already exists.`,
    },
    message: "Please fix the highlighted fields.",
  };
}

function savedMessage(moved) {
  if (moved === 0) return "Place saved.";
  if (moved === 1) return "Place saved. Moved 1 plant here from other places.";
  return `Place saved. Moved ${moved} plants here from other places.`;
}

function parseMap2StationForm(formData) {
  const number = Number(formData.get("number"));
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const published = formData.get("published") === "on";

  const mapX = Number(formData.get("map_x"));
  const mapY = Number(formData.get("map_y"));

  const speciesIds = [
    ...new Set(
      formData
        .getAll("species_ids")
        .map((value) => Number(value))
        .filter((value) => Number.isInteger(value) && value > 0),
    ),
  ];
  const featuredRaw = Number(formData.get("featured_species_id"));
  const featuredId =
    Number.isInteger(featuredRaw) && featuredRaw > 0 ? featuredRaw : null;

  const errors = {};
  if (!Number.isInteger(number) || number < 1 || number > 999)
    errors.number = "Enter a number from 1 to 999.";
  if (!title) errors.title = "A name is required.";
  else if (title.length > MAX_STATION_TITLE) errors.title = "That name is too long.";
  if (description.length > MAX_STATION_DESC)
    errors.description = "That description is too long.";
  if (!Number.isFinite(mapX) || mapX < 0 || mapX > 1)
    errors.map_x = "Pick a position on the map.";
  if (!Number.isFinite(mapY) || mapY < 0 || mapY > 1)
    errors.map_y = "Pick a position on the map.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      number,
      title,
      description: description || null,
      map_x: mapX,
      map_y: mapY,
      published,
    },
    speciesIds,
    featuredId,
  };
}

export async function createMap2StationAction(prevState, formData) {
  await requireUser();

  const parsed = parseMap2StationForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const clash = await findPlaceByNumber(parsed.data.number, null);
  if (clash) return clashError(parsed.data.number, clash.title);

  let id;
  try {
    id = await createMap2Station(parsed.data);
  } catch (error) {
    if (numberClash(error)) return clashError(parsed.data.number, null);
    throw error;
  }

  const { moved } = await setMap2StationSpecies(
    id,
    parsed.speciesIds,
    parsed.featuredId,
  );
  revalidatePath("/map");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  redirect(
    `/admin/map/stations/${id}?notice=${
      moved > 0 ? "place-added-moved" : "place-added"
    }`,
  );
}

export async function updateMap2StationAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown place." };
  }

  const parsed = parseMap2StationForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const clash = await findPlaceByNumber(parsed.data.number, id);
  if (clash) return clashError(parsed.data.number, clash.title);

  const current = await getMap2Station(id);
  if (!current) return { ok: false, message: "That place no longer exists." };

  try {
    await updateMap2Station(id, parsed.data);
  } catch (error) {
    if (numberClash(error)) return clashError(parsed.data.number, null);
    throw error;
  }

  const { moved } = await setMap2StationSpecies(
    id,
    parsed.speciesIds,
    parsed.featuredId,
  );
  revalidatePath("/map");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  revalidatePath(`/admin/map/stations/${id}`);
  return { ok: true, message: savedMessage(moved) };
}

export async function deleteMap2StationAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That place no longer exists." };
  }

  await deleteMap2Station(id);
  revalidatePath("/map");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  redirect("/admin/map/stations?notice=place-deleted");
}
