"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  verifyCredentials,
  createSession,
  destroySession,
  requireUser,
} from "../../lib/auth";
import { STATUSES, updateInquiry } from "../../lib/inquiries";
import {
  SETTING_KEYS,
  updateSettings,
  createFaq,
  updateFaq,
  deleteFaq,
  moveFaq,
} from "../../lib/content";
import {
  normalizeCategories,
  getSpecies,
  createSpecies,
  updateSpecies,
  deleteSpecies,
  moveSpecies,
} from "../../lib/species";
import {
  createMap2Station,
  updateMap2Station,
  deleteMap2Station,
  moveMap2Station,
  getMap2Station,
  setMap2StationSpecies,
  setSpeciesStations,
  setMap2Hotspots,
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
  redirect("/admin/inquiries");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateInquiryAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "");
  const note = String(formData.get("note") || "").trim();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That inquiry no longer exists." };
  }
  if (!STATUSES.includes(status)) {
    return { ok: false, message: "Pick a valid status." };
  }

  await updateInquiry(id, { status, note: note || null });

  revalidatePath(`/admin/inquiries/${id}`);
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  return { ok: true, message: "Inquiry updated." };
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

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  await updateSettings(entries);
  revalidatePath("/inquiries");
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
  revalidatePath("/inquiries");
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
  revalidatePath("/inquiries");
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
  revalidatePath("/inquiries");
  return { ok: true, message: "FAQ order updated." };
}

// -- Species --------------------------------------------------------------

const MAX_SPECIES_NAME = 200;
const MAX_SPECIES_TAG = 60;
const MAX_SPECIES_DESC = 600;
const MAX_SPECIES_ALT = 200;
const MAX_FACT = 120;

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

// Shared parsing/validation for the species create + update forms.
function parseSpeciesForm(formData) {
  const commonName = String(formData.get("common_name") ?? "").trim();
  const scientificName = String(formData.get("scientific_name") ?? "").trim();
  const statusTag = String(formData.get("status_tag") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const photoAlt = String(formData.get("photo_alt") ?? "").trim();
  const bloomSeason = String(formData.get("bloom_season") ?? "").trim();
  const conservation = String(formData.get("conservation_status") ?? "").trim();
  const categories = normalizeCategories(formData.getAll("categories"));
  const published = formData.get("published") === "on";
  const removePhoto = formData.get("remove_photo") === "1";
  const removeModel = formData.get("remove_model") === "1";

  const stationIds = [
    ...new Set(
      formData
        .getAll("station_ids")
        .map((value) => Number(value))
        .filter((value) => Number.isInteger(value) && value > 0),
    ),
  ];

  const rawPhoto = String(formData.get("photo_path") ?? "").trim();
  const photoPath = rawPhoto.startsWith("/uploads/") ? rawPhoto : null;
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
  if (photoAlt.length > MAX_SPECIES_ALT)
    errors.photo_alt = "That alt text is too long.";
  if (bloomSeason.length > MAX_FACT)
    errors.bloom_season = "That bloom season is too long.";
  if (conservation.length > MAX_FACT)
    errors.conservation_status = "That status is too long.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      common_name: commonName,
      scientific_name: scientificName || null,
      status_tag: statusTag || null,
      description: description || null,
      categories,
      photo_path: photoPath,
      photo_alt: photoAlt || null,
      published,
      removePhoto,
      bloom_season: bloomSeason || null,
      conservation_status: conservation || null,
      model_path: modelPath,
      model_poster_path: posterPath,
      removeModel,
    },
    stationIds,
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
  await setSpeciesStations(id, parsed.stationIds);
  await setMap2Hotspots({ speciesId: id }, hotspots.spots);
  revalidatePath("/species");
  revalidatePath("/map2");
  revalidatePath("/admin/map/plants");
  redirect(`/admin/map/plants/${id}?notice=species-added`);
}

export async function updateSpeciesAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown species." };
  }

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

  const current = await getSpecies(id);
  if (!current) return { ok: false, message: "That species no longer exists." };

  // Work out the photo to keep, removing any file we replace or clear.
  let photoPath = parsed.data.photo_path;
  if (parsed.data.removePhoto) {
    if (current.photo_path) await deleteUpload(current.photo_path);
    photoPath = null;
  } else if (photoPath && photoPath !== current.photo_path) {
    if (current.photo_path) await deleteUpload(current.photo_path);
  } else {
    photoPath = current.photo_path;
  }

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
    photo_path: photoPath,
    model_path: modelPath,
    model_poster_path: posterPath,
  });
  await setSpeciesStations(id, parsed.stationIds);
  await setMap2Hotspots({ speciesId: id }, hotspots.spots);
  revalidatePath("/species");
  revalidatePath("/map2");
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

  const photoPath = await deleteSpecies(id);
  if (photoPath) await deleteUpload(photoPath);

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

// -- Map2 stations --------------------------------------------------------

const MAX_STATION_TITLE = 200;
const MAX_STATION_DESC = 1000;
const MAX_STATION_EYEBROW = 60;

function parseMap2StationForm(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const eyebrow = String(formData.get("eyebrow") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const photoAlt = String(formData.get("photo_alt") ?? "").trim();
  const published = formData.get("published") === "on";
  const removeModel = formData.get("remove_model") === "1";
  const photoPath = assetPath(formData.get("photo_path"), [
    "/uploads/stations/",
    "/images/map2/",
  ]);
  const modelPath = removeModel
    ? null
    : assetPath(formData.get("model_path"), ["/uploads/models/", "/models/map2/"]);
  const posterPath = removeModel
    ? null
    : assetPath(formData.get("model_poster_path"), [
        "/uploads/models/",
        "/models/map2/",
      ]);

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

  const errors = {};
  if (!title) errors.title = "A station title is required.";
  else if (title.length > MAX_STATION_TITLE) errors.title = "That title is too long.";
  if (eyebrow.length > MAX_STATION_EYEBROW)
    errors.eyebrow = "That eyebrow is too long.";
  if (description.length > MAX_STATION_DESC)
    errors.description = "That description is too long.";
  if (photoAlt.length > MAX_STATION_TITLE)
    errors.photo_alt = "That alt text is too long.";
  if (!Number.isFinite(mapX) || mapX < 0 || mapX > 1)
    errors.map_x = "Pick a position on the map.";
  if (!Number.isFinite(mapY) || mapY < 0 || mapY > 1)
    errors.map_y = "Pick a position on the map.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      title,
      eyebrow: eyebrow || null,
      description: description || null,
      photo_path: photoPath,
      photo_alt: photoAlt || null,
      map_x: mapX,
      map_y: mapY,
      model_path: modelPath,
      model_poster_path: posterPath,
      published,
      removeModel,
    },
    speciesIds,
  };
}

export async function createMap2StationAction(prevState, formData) {
  await requireUser();

  const parsed = parseMap2StationForm(formData);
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

  const id = await createMap2Station(parsed.data);
  await setMap2StationSpecies(id, parsed.speciesIds);
  await setMap2Hotspots({ stationId: id }, hotspots.spots);
  revalidatePath("/map2");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  redirect(`/admin/map/stations/${id}?notice=station-added`);
}

export async function updateMap2StationAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown station." };
  }

  const parsed = parseMap2StationForm(formData);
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

  const current = await getMap2Station(id);
  if (!current) return { ok: false, message: "That station no longer exists." };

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

  await updateMap2Station(id, {
    ...parsed.data,
    model_path: modelPath,
    model_poster_path: posterPath,
  });
  await setMap2StationSpecies(id, parsed.speciesIds);
  await setMap2Hotspots({ stationId: id }, hotspots.spots);
  revalidatePath("/map2");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  revalidatePath(`/admin/map/stations/${id}`);
  return { ok: true, message: "Station saved." };
}

export async function deleteMap2StationAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That station no longer exists." };
  }

  const current = await getMap2Station(id);
  if (current) {
    if (current.model_path) await deleteUpload(current.model_path);
    if (current.model_poster_path) await deleteUpload(current.model_poster_path);
  }
  await deleteMap2Station(id);
  revalidatePath("/map2");
  revalidatePath("/species");
  revalidatePath("/admin/map/stations");
  redirect("/admin/map/stations?notice=station-deleted");
}

export async function moveMap2StationAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "That station no longer exists." };
  }
  if (direction !== "up" && direction !== "down") {
    return { ok: false, message: "Unknown direction." };
  }

  await moveMap2Station(id, direction);
  revalidatePath("/map2");
  revalidatePath("/admin/map/stations");
  return { ok: true, message: "Station order updated." };
}
