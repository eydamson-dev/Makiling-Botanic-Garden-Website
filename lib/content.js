import { getSql } from "./db.js";
import { DEFAULT_FAQS, DEFAULT_SETTINGS } from "../db/content-defaults.mjs";

const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS);

// Public content used by /inquiries. Falls back to the shipped defaults if the
// database is unreachable, so the public site never breaks.

export async function getFaqs() {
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
