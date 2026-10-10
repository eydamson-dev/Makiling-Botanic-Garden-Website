import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { getSql } from "./db.js";

const COOKIE_NAME = "mbg_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function verifyCredentials(email, password) {
  const rows = await getSql()`
    select id, email, name, password_hash from users
    where lower(email) = lower(${email}) limit 1`;
  const user = rows[0];
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;
  return { id: user.id, email: user.email, name: user.name };
}

export async function createSession(userId) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await getSql()`
    insert into sessions (token_hash, user_id, expires_at)
    values (${hashToken(token)}, ${userId}, ${expiresAt})`;

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (token) {
    try {
      await getSql()`delete from sessions where token_hash = ${hashToken(token)}`;
    } catch (error) {
      console.error("destroySession failed:", error.message);
    }
  }
  store.delete(COOKIE_NAME);
}

// Memoised per request; verifies the session against the database (not just
// the cookie's presence).
export const getCurrentUser = cache(async () => {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const rows = await getSql()`
      select u.id, u.email, u.name
      from sessions s
      join users u on u.id = s.user_id
      where s.token_hash = ${hashToken(token)} and s.expires_at > now()
      limit 1`;
    return rows[0] ?? null;
  } catch (error) {
    console.error("getCurrentUser failed:", error.message);
    return null;
  }
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}
