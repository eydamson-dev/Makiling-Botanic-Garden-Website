import { getSql, isDatabaseConfigured } from "./db.js";
import { DEFAULT_FAQS, DEFAULT_SETTINGS } from "../db/content-defaults.mjs";

const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS);

// Analytics ID (docs/analytics/A1-foundation-consent.md, master plan D6). Checked on save and
// again here, before the ID is written into a script, so a bad row cannot inject markup.
export const GA_ID_PATTERN = /^G-[A-Z0-9]{4,15}$/;

export function normalizeGaId(value) {
  return String(value ?? "").trim().toUpperCase();
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A valid GA4 ID (or null) and the contact email for the privacy dialog (A2 AD8).
export function getAnalyticsConfig(settings) {
  const gaId = normalizeGaId(settings?.ga_measurement_id);
  const email = String(settings?.contact_email ?? "").trim();
  return {
    gaId: GA_ID_PATTERN.test(gaId) ? gaId : null,
    contactEmail: EMAIL_PATTERN.test(email) ? email : null,
  };
}

// Public content used by /faq. Falls back to the shipped defaults if the
// database is unreachable, so the public site never breaks.

export async function getFaqs() {
  if (!isDatabaseConfigured()) return DEFAULT_FAQS.map((faq) => ({ ...faq }));
  try {
    const rows = await getSql()`
      select question, answer from faqs order by position asc, id asc`;
    if (rows.length > 0) return rows.map((row) => ({ q: row.question, a: row.answer }));
  } catch (error) {
    console.error("getFaqs failed; using defaults:", error.message);
  }
  return DEFAULT_FAQS.map((faq) => ({ ...faq }));
}

export async function getSiteSettings() {
  const settings = { ...DEFAULT_SETTINGS };
  if (!isDatabaseConfigured()) return settings;
  try {
    const rows = await getSql()`
      select key, value from site_settings where key = any(${SETTING_KEYS})`;
    for (const row of rows) {
      if (row.value != null) settings[row.key] = row.value;
    }
  } catch (error) {
    console.error("getSiteSettings failed; using defaults:", error.message);
  }
  return settings;
}

// -- Admin: settings + FAQ editing ----------------------------------------

export { SETTING_KEYS };

export async function updateSettings(entries) {
  const sql = getSql();
  for (const [key, value] of Object.entries(entries)) {
    if (!SETTING_KEYS.includes(key)) continue;
    await sql`
      insert into site_settings (key, value, updated_at)
      values (${key}, ${value}, now())
      on conflict (key) do update set value = excluded.value, updated_at = now()`;
  }
}

export async function listFaqs() {
  return getSql()`
    select id, question, answer, position from faqs
    order by position asc, id asc`;
}

export async function createFaq({ question, answer }) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from faqs`;
  const rows = await sql`
    insert into faqs (question, answer, position)
    values (${question}, ${answer}, ${Number(max) + 1})
    returning id`;
  return rows[0].id;
}

export async function updateFaq(id, { question, answer }) {
  await getSql()`
    update faqs set question = ${question}, answer = ${answer}, updated_at = now()
    where id = ${id}`;
}

export async function deleteFaq(id) {
  await getSql()`delete from faqs where id = ${id}`;
}

export async function moveFaq(id, direction) {
  const sql = getSql();
  const rows = await sql`select id, position from faqs order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update faqs set position = ${b.position} where id = ${a.id}`;
    await tx`update faqs set position = ${a.position} where id = ${b.id}`;
  });
}
