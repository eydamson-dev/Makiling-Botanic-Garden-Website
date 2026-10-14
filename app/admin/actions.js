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
  isRentalCategory,
  getRental,
  createRental,
  updateRental,
  deleteRental,
  moveRental,
} from "../../lib/rentals";
import {
  isPlaceCategory,
  getPlace,
  createPlace,
  updatePlace,
  deletePlace,
  movePlace,
} from "../../lib/nearby";
import {
  BOOKING_STATUSES,
  getBooking,
  updateBooking,
  notifyBookingStatus,
  createBookingType,
  updateBookingType,
  deleteBookingType,
  moveBookingType,
  createTimeSlot,
  updateTimeSlot,
  deleteTimeSlot,
  moveTimeSlot,
  createBlockedDate,
  deleteBlockedDate,
  setClosedWeekdays,
} from "../../lib/bookings";
import { deleteUpload } from "../../lib/media";
import { MAIL_MAX, getMailSettings, getMailSettingsForm, mailConfigFrom, updateMailSettings } from "../../lib/mail-settings";
import { sendTestEmail } from "../../lib/email";
import { isEmail } from "../../lib/validation";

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

export async function updateInquiryAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "");
  const note = String(formData.get("note") || "").trim();

  if (!Number.isInteger(id) || id <= 0) return;
  if (!STATUSES.includes(status)) return;

  await updateInquiry(id, { status, note: note || null });

  revalidatePath(`/admin/inquiries/${id}`);
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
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

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  await updateSettings(entries);
  revalidatePath("/inquiries");
  revalidatePath("/admin/settings");
  return { ok: true, message: "Saved. The Inquiries page is updated." };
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
  return { ok: true, message: id ? "Saved." : "Added." };
}

export async function deleteFaqAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await deleteFaq(id);
  revalidatePath("/admin/faqs");
  revalidatePath("/inquiries");
}

export async function moveFaqAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await moveFaq(id, direction);
  revalidatePath("/admin/faqs");
  revalidatePath("/inquiries");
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
  redirect(`/admin/species/${id}`);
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
  return { ok: true, message: "Saved." };
}

export async function deleteSpeciesAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  const photoPath = await deleteSpecies(id);
  if (photoPath) await deleteUpload(photoPath);

  revalidatePath("/species");
  revalidatePath("/admin/species");
  redirect("/admin/species");
}

export async function moveSpeciesAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await moveSpecies(id, direction);
  revalidatePath("/species");
  revalidatePath("/admin/species");
}

// -- Rentals --------------------------------------------------------------

const MAX_RENTAL_TITLE = 200;
const MAX_RENTAL_DESC = 600;
const MAX_RENTAL_META = 120;
const MAX_PLACE_TITLE = 200;
const MAX_PLACE_TAG = 60;
const MAX_PLACE_DESC = 600;
const MAX_PLACE_META = 120;

const MAX_GALLERY_PHOTOS = 10;
const MAX_GALLERY_ALT = 200;

// A gallery is submitted as a JSON array of { path, alt } from the form. Only
// paths already under /uploads/<folder>/ are accepted, and the list is capped.
// Shared by the rentals and nearby galleries.
function parsePhotos(raw, folder) {
  let list = [];
  if (raw) {
    try {
      const parsed = JSON.parse(String(raw));
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      list = [];
    }
  }

  const prefix = `/uploads/${folder}/`;
  const photos = [];
  for (const item of list) {
    const path = String(item?.path ?? "").trim();
    if (!path.startsWith(prefix)) continue;
    photos.push({
      path,
      alt: String(item?.alt ?? "").trim().slice(0, MAX_GALLERY_ALT),
    });
    if (photos.length >= MAX_GALLERY_PHOTOS) break;
  }
  return photos;
}

function parseRentalPhotos(raw) {
  return parsePhotos(raw, "rentals");
}

// Shared parsing/validation for the rental create + update forms.
function parseRentalForm(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const capacity = String(formData.get("capacity") ?? "").trim();
  const rate = String(formData.get("rate") ?? "").trim();
  const published = formData.get("published") === "on";
  const photos = parseRentalPhotos(formData.get("photos"));

  const errors = {};
  if (!title) errors.title = "A title is required.";
  else if (title.length > MAX_RENTAL_TITLE) errors.title = "That title is too long.";
  if (!isRentalCategory(category)) errors.category = "Choose a category.";
  if (description.length > MAX_RENTAL_DESC)
    errors.description = "That description is too long.";
  if (capacity.length > MAX_RENTAL_META)
    errors.capacity = "That capacity text is too long.";
  if (rate.length > MAX_RENTAL_META) errors.rate = "That rate text is too long.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      title,
      category,
      description: description || null,
      capacity: capacity || null,
      rate: rate || null,
      published,
      photos,
    },
  };
}

export async function createRentalAction(prevState, formData) {
  await requireUser();

  const parsed = parseRentalForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const id = await createRental(parsed.data);
  revalidatePath("/rentals");
  revalidatePath("/admin/rentals");
  redirect(`/admin/rentals/${id}`);
}

export async function updateRentalAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown rental." };
  }

  const parsed = parseRentalForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const current = await getRental(id);
  if (!current) return { ok: false, message: "That rental no longer exists." };

  // Remove files for any photos dropped from the gallery.
  const kept = new Set(parsed.data.photos.map((photo) => photo.path));
  for (const photo of current.photos) {
    if (!kept.has(photo.path)) await deleteUpload(photo.path);
  }

  await updateRental(id, parsed.data);
  revalidatePath("/rentals");
  revalidatePath("/admin/rentals");
  revalidatePath(`/admin/rentals/${id}`);
  return { ok: true, message: "Saved." };
}

export async function deleteRentalAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  const paths = await deleteRental(id);
  for (const path of paths) await deleteUpload(path);

  revalidatePath("/rentals");
  revalidatePath("/admin/rentals");
  redirect("/admin/rentals");
}

export async function moveRentalAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await moveRental(id, direction);
  revalidatePath("/rentals");
  revalidatePath("/admin/rentals");
}

// -- Nearby places --------------------------------------------------------

// Shared parsing/validation for the place create + update forms.
function parsePlaceForm(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const distance = String(formData.get("distance") ?? "").trim();
  const travelTime = String(formData.get("travel_time") ?? "").trim();
  const published = formData.get("published") === "on";
  const photos = parsePhotos(formData.get("photos"), "nearby");

  const errors = {};
  if (!title) errors.title = "A title is required.";
  else if (title.length > MAX_PLACE_TITLE) errors.title = "That title is too long.";
  if (tag.length > MAX_PLACE_TAG) errors.tag = "That tag is too long.";
  if (!isPlaceCategory(category)) errors.category = "Choose a category.";
  if (description.length > MAX_PLACE_DESC)
    errors.description = "That description is too long.";
  if (distance.length > MAX_PLACE_META)
    errors.distance = "That distance text is too long.";
  if (travelTime.length > MAX_PLACE_META)
    errors.travel_time = "That travel-time text is too long.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      title,
      tag: tag || null,
      category,
      description: description || null,
      distance: distance || null,
      travel_time: travelTime || null,
      published,
      photos,
    },
  };
}

export async function createPlaceAction(prevState, formData) {
  await requireUser();

  const parsed = parsePlaceForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const id = await createPlace(parsed.data);
  revalidatePath("/nearby");
  revalidatePath("/admin/nearby");
  redirect(`/admin/nearby/${id}`);
}

export async function updatePlaceAction(prevState, formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Unknown place." };
  }

  const parsed = parsePlaceForm(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  const current = await getPlace(id);
  if (!current) return { ok: false, message: "That place no longer exists." };

  // Remove files for any photos dropped from the gallery.
  const kept = new Set(parsed.data.photos.map((photo) => photo.path));
  for (const photo of current.photos) {
    if (!kept.has(photo.path)) await deleteUpload(photo.path);
  }

  await updatePlace(id, parsed.data);
  revalidatePath("/nearby");
  revalidatePath("/admin/nearby");
  revalidatePath(`/admin/nearby/${id}`);
  return { ok: true, message: "Saved." };
}

export async function deletePlaceAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  const paths = await deletePlace(id);
  for (const path of paths) await deleteUpload(path);

  revalidatePath("/nearby");
  revalidatePath("/admin/nearby");
  redirect("/admin/nearby");
}

export async function movePlaceAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await movePlace(id, direction);
  revalidatePath("/nearby");
  revalidatePath("/admin/nearby");
}

// -- Bookings -------------------------------------------------------------

const MAX_TYPE_NAME = 80;
const MAX_TYPE_DESC = 200;
const MAX_SLOT_LABEL = 40;
const MAX_BLOCK_NOTE = 200;
const MAX_GUESTS_LIMIT = 500;

export async function updateBookingAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const note = String(formData.get("note") ?? "").trim();

  if (!Number.isInteger(id) || id <= 0) return;
  if (!BOOKING_STATUSES.includes(status)) return;

  const current = await getBooking(id);
  if (!current) return;

  await updateBooking(id, { status, note: note || null });

  // Email the visitor only when the status really changed (and only for
  // confirmed/cancelled — see lib/email.js). Bounded and never fatal.
  if (current.status !== status) {
    await notifyBookingStatus({ ...current, status }, current.status);
  }

  revalidatePath(`/admin/bookings/${id}`);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

// Shared parsing for the visit-type create + update form.
function parseBookingType(formData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const minGuests = Number(formData.get("min_guests"));
  const maxGuests = Number(formData.get("max_guests"));
  const active = formData.get("active") === "on";

  const errors = {};
  if (!name) errors.name = "A name is required.";
  else if (name.length > MAX_TYPE_NAME) errors.name = "That name is too long.";
  if (description.length > MAX_TYPE_DESC)
    errors.description = "That description is too long.";
  if (!Number.isInteger(minGuests) || minGuests < 1 || minGuests > MAX_GUESTS_LIMIT)
    errors.min_guests = "Minimum guests must be 1–500.";
  if (!Number.isInteger(maxGuests) || maxGuests < 1 || maxGuests > MAX_GUESTS_LIMIT)
    errors.max_guests = "Maximum guests must be 1–500.";
  if (!errors.min_guests && !errors.max_guests && minGuests > maxGuests)
    errors.max_guests = "Maximum must be at least the minimum.";

  if (Object.keys(errors).length > 0) return { errors };

  return {
    data: {
      name,
      description: description || null,
      minGuests,
      maxGuests,
      active,
    },
  };
}

export async function saveBookingTypeAction(prevState, formData) {
  await requireUser();

  const id = formData.get("id");
  const parsed = parseBookingType(formData);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      message: "Please fix the highlighted fields.",
    };
  }

  if (id) {
    await updateBookingType(Number(id), parsed.data);
  } else {
    await createBookingType(parsed.data);
  }

  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
  return { ok: true, message: id ? "Saved." : "Added." };
}

export async function deleteBookingTypeAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await deleteBookingType(id);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
}

export async function moveBookingTypeAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await moveBookingType(id, direction);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
}

export async function saveTimeSlotAction(prevState, formData) {
  await requireUser();

  const id = formData.get("id");
  const label = String(formData.get("label") ?? "").trim();
  const active = formData.get("active") === "on";

  if (!label) {
    return { ok: false, message: "A label is required." };
  }
  if (label.length > MAX_SLOT_LABEL) {
    return { ok: false, message: "That label is too long." };
  }

  if (id) {
    await updateTimeSlot(Number(id), { label, active });
  } else {
    await createTimeSlot({ label });
  }

  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
  return { ok: true, message: id ? "Saved." : "Added." };
}

export async function deleteTimeSlotAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await deleteTimeSlot(id);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
}

export async function moveTimeSlotAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  const direction = String(formData.get("direction") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  if (direction !== "up" && direction !== "down") return;

  await moveTimeSlot(id, direction);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
}

export async function addBlockedDateAction(prevState, formData) {
  await requireUser();

  const date = String(formData.get("date") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, message: "Choose a valid date." };
  }
  if (note.length > MAX_BLOCK_NOTE) {
    return { ok: false, message: "That note is too long." };
  }

  await createBlockedDate({ date, note: note || null });
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
  return { ok: true, message: "Added." };
}

export async function deleteBlockedDateAction(formData) {
  await requireUser();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await deleteBlockedDate(id);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
}

export async function saveClosedWeekdaysAction(prevState, formData) {
  await requireUser();

  const days = formData
    .getAll("weekdays")
    .map((value) => Number(value))
    .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6);

  await setClosedWeekdays(days);
  revalidatePath("/book");
  revalidatePath("/admin/bookings/settings");
  return { ok: true, message: "Saved." };
}

// -- Email (SMTP) settings -------------------------------------------------

const MAIL_PORT_MIN = 1;
const MAIL_PORT_MAX = 65535;

const mailText = (value) => String(value ?? "").trim();
const mailFlag = (value) => value === "on" || value === "1" || value === "true";

// Reads the email form from a FormData (Save) or from the plain object the
// client sends when it invokes the test action directly.
function readMailForm(get) {
  return {
    enabled: mailFlag(get("mail_enabled")),
    host: mailText(get("mail_host")),
    port: mailText(get("mail_port")),
    secure: mailFlag(get("mail_secure")),
    user: mailText(get("mail_user")),
    password: String(get("mail_pass") ?? ""),
    clearPassword: mailFlag(get("mail_clear_pass")),
    fromName: mailText(get("mail_from_name")),
    fromEmail: mailText(get("mail_from_email")),
    replyTo: mailText(get("mail_reply_to")),
    notifyEmail: mailText(get("mail_notify_email")),
    notifyStaff: mailFlag(get("mail_notify_staff")),
    notifyVisitor: mailFlag(get("mail_notify_visitor")),
    notifyStatus: mailFlag(get("mail_notify_status")),
    testTo: mailText(get("mail_test_to")),
  };
}

const fromFormData = (formData) => (key) => formData.get(key);
const fromObject = (values) => (key) =>
  values?.[key] == null ? null : String(values[key]);

// Shared validation for Save and Send test email. `hasPassword` covers the
// stored app password, which the form never renders back.
function validateMailForm(input, { hasPassword, needsCredentials }) {
  const errors = {};

  if (input.host.length > MAIL_MAX.host) errors.mail_host = "That host is too long.";
  else if (needsCredentials && !input.host)
    errors.mail_host = "An SMTP host is required (smtp.gmail.com for Gmail).";
  else if (/\s/.test(input.host)) errors.mail_host = "A host name cannot contain spaces.";

  const port = Number(input.port);
  const portOk = Number.isInteger(port) && port >= MAIL_PORT_MIN && port <= MAIL_PORT_MAX;
  if (input.port) {
    if (!portOk) errors.mail_port = "Port must be a number between 1 and 65535.";
  } else if (needsCredentials) {
    errors.mail_port = "A port is required (465 for Gmail).";
  }

  if (input.user.length > MAIL_MAX.user) errors.mail_user = "That address is too long.";
  else if (needsCredentials && !input.user)
    errors.mail_user = "The mailbox address is required.";

  if (input.fromName.length > MAIL_MAX.fromName)
    errors.mail_from_name = "That name is too long.";
  if (input.fromEmail.length > MAIL_MAX.fromEmail)
    errors.mail_from_email = "That address is too long.";
  else if (input.fromEmail && !isEmail(input.fromEmail))
    errors.mail_from_email = "Please enter a valid email address.";

  if (input.replyTo.length > MAIL_MAX.replyTo)
    errors.mail_reply_to = "That address is too long.";
  else if (input.replyTo && !isEmail(input.replyTo))
    errors.mail_reply_to = "Please enter a valid email address.";

  if (input.notifyEmail.length > MAIL_MAX.notifyEmail)
    errors.mail_notify_email = "That address is too long.";
  else if (input.notifyEmail && !isEmail(input.notifyEmail))
    errors.mail_notify_email = "Please enter a valid email address.";

  if (input.testTo && !isEmail(input.testTo))
    errors.mail_test_to = "Please enter a valid email address.";

  if (input.password.length > MAIL_MAX.password)
    errors.mail_pass = "That password is too long.";
  else if (needsCredentials && !input.password && !hasPassword)
    errors.mail_pass = "Enter the app password for that mailbox.";

  return errors;
}

export async function saveMailSettingsAction(prevState, formData) {
  await requireUser();

  const input = readMailForm(fromFormData(formData));
  const stored = await getMailSettingsForm();
  const errors = validateMailForm(input, {
    hasPassword: stored.hasPassword,
    needsCredentials: input.enabled,
  });

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Please fix the highlighted fields." };
  }

  try {
    await updateMailSettings(input);
  } catch (error) {
    return { ok: false, errors: {}, message: error.message };
  }

  revalidatePath("/admin/settings/email");
  return {
    ok: true,
    message: input.enabled
      ? "Saved. Booking notifications are on."
      : "Saved. Email is off — bookings are only logged.",
  };
}

export async function sendTestEmailAction(values) {
  await requireUser();

  const input = readMailForm(fromObject(values));
  const stored = await getMailSettingsForm();
  const errors = validateMailForm(input, {
    hasPassword: stored.hasPassword,
    needsCredentials: true,
  });

  const firstError = Object.values(errors)[0];
  if (firstError) return { ok: false, message: firstError };

  // Test the values as typed, falling back to what is stored / in the
  // environment for any blank field (including the app password).
  const base = await getMailSettings();
  const config = mailConfigFrom(input, base);

  return sendTestEmail({ settings: config, to: input.testTo || undefined });
}
