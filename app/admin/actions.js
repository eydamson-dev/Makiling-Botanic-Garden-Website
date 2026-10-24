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

// Shared parsing/validation for the species create + update forms.
function parseSpeciesForm(formData) {
  const commonName = String(formData.get("common_name") ?? "").trim();
  const scientificName = String(formData.get("scientific_name") ?? "").trim();
  const statusTag = String(formData.get("status_tag") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const photoAlt = String(formData.get("photo_alt") ?? "").trim();
  const categories = normalizeCategories(formData.getAll("categories"));
  const published = formData.get("published") === "on";
  const removePhoto = formData.get("remove_photo") === "1";

  const rawPhoto = String(formData.get("photo_path") ?? "").trim();
  const photoPath = rawPhoto.startsWith("/uploads/") ? rawPhoto : null;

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
    },
  };
}

export async function createSpeciesAction(prevState, formData) {
  await requireUser();

  const parsed = parseSpeciesForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const id = await createSpecies(parsed.data);
  revalidatePath("/species");
  revalidatePath("/admin/species");
  redirect(`/admin/species/${id}?notice=species-added`);
}

export async function updateSpeciesAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown species." };
  }

  const parsed = parseSpeciesForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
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

  await updateSpecies(id, { ...parsed.data, photo_path: photoPath });
  revalidatePath("/species");
  revalidatePath("/admin/species");
  revalidatePath(`/admin/species/${id}`);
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
  revalidatePath("/admin/species");
  redirect("/admin/species?notice=species-deleted");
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
  revalidatePath("/admin/species");
  return { ok: true, message: "Species order updated." };
}
