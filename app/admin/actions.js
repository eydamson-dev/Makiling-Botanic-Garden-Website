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
