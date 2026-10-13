// SMTP settings for booking notifications, stored in `site_settings`.
//
// These keys are deliberately NOT part of DEFAULT_SETTINGS: `getSiteSettings()`
// returns every DEFAULT_SETTINGS key to the public /inquiries page, and the
// mailbox credential must never travel that path.
//
// Precedence (see docs/HANDOFF.md → F6):
//   1. Database settings, when "Enabled" is on and host/user/password are set.
//   2. SMTP_* environment variables (local development, first-run bootstrap).
//   3. Not configured — sends are logged and skipped.
import { getSql } from "./db.js";
import { decryptSecret, encryptSecret, isEncryptionAvailable } from "./mail-secrets.js";

export const MAIL_SETTING_KEYS = [
  "mail_enabled",
  "mail_host",
  "mail_port",
  "mail_secure",
  "mail_user",
  "mail_pass_enc",
  "mail_from_name",
  "mail_from_email",
  "mail_reply_to",
  "mail_notify_email",
  "mail_notify_staff",
  "mail_notify_visitor",
  "mail_notify_status",
];

// Display/bootstrap defaults. `host`/`port`/`secure` are a working Gmail setup,
// so the admin only has to add the address and its app password.
export const MAIL_DEFAULTS = {
  mail_enabled: "0",
  mail_host: "smtp.gmail.com",
  mail_port: "465",
  mail_secure: "1",
  mail_from_name: "Makiling Botanic Garden",
  mail_notify_staff: "1",
  mail_notify_visitor: "1",
  mail_notify_status: "1",
};

export const MAIL_MAX = {
  host: 200,
  user: 200,
  fromName: 120,
  fromEmail: 200,
  replyTo: 200,
  notifyEmail: 200,
  password: 200,
};

const TRUE = new Set(["1", "true", "on", "yes"]);

const text = (value) => String(value ?? "").trim();

const flag = (value, fallback = false) => {
  const raw = text(value).toLowerCase();
  if (!raw) return fallback;
  return TRUE.has(raw);
};

const stored = (row, key) => {
  const value = text(row?.[key]);
  return value || MAIL_DEFAULTS[key] || "";
};

// Site settings keep their design placeholders ("[official email address]")
// until MBG fills them in; those must not be used as a recipient.
export function isPlaceholderAddress(value) {
  const raw = text(value);
  return raw === "" || raw.includes("[") || !raw.includes("@");
}

// MAIL_FROM accepts either "Name <addr@example.com>" or a bare address.
export function parseAddress(value) {
  const raw = text(value);
  const match = raw.match(/^(.*)<([^>]+)>$/);
  if (!match) return { name: "", email: raw };
  return {
    name: match[1].trim().replace(/^"(.*)"$/, "$1"),
    email: match[2].trim(),
  };
}

async function readRows() {
  try {
    const rows = await getSql()`
      select key, value from site_settings where key = any(${MAIL_SETTING_KEYS})`;
    return Object.fromEntries(rows.map((row) => [row.key, row.value ?? ""]));
  } catch (error) {
    console.error("getMailSettings failed:", error.message);
    return {};
  }
}

// The DB rows (with defaults) as the admin form and the runtime config see them.
function fromDatabase(row) {
  return {
    enabled: flag(row.mail_enabled, false),
    host: stored(row, "mail_host"),
    port: Number(stored(row, "mail_port")) || 465,
    secure: flag(stored(row, "mail_secure"), true),
    user: text(row.mail_user),
    password: decryptSecret(row.mail_pass_enc),
    fromName: stored(row, "mail_from_name"),
    fromEmail: text(row.mail_from_email),
    replyTo: text(row.mail_reply_to),
    notifyEmail: text(row.mail_notify_email),
    notifyStaff: flag(stored(row, "mail_notify_staff"), true),
    notifyVisitor: flag(stored(row, "mail_notify_visitor"), true),
    notifyStatus: flag(stored(row, "mail_notify_status"), true),
  };
}

function fromEnv() {
  const host = text(process.env.SMTP_HOST);
  const user = text(process.env.SMTP_USER);
  const password = String(process.env.SMTP_PASSWORD ?? "");
  if (!host || !user || !password) return null;

  const from = parseAddress(process.env.MAIL_FROM);
  const fromEmail = from.email || user;
  const notifyEmail = text(process.env.MAIL_NOTIFY_EMAIL) || fromEmail;

  return {
    enabled: true,
    host,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: flag(process.env.SMTP_SECURE, true),
    user,
    password,
    fromName: from.name || text(process.env.MAIL_FROM_NAME) || "Makiling Botanic Garden",
    fromEmail,
    replyTo: text(process.env.MAIL_REPLY_TO) || notifyEmail,
    notifyEmail,
    notifyStaff: flag(process.env.MAIL_NOTIFY_STAFF, true),
    notifyVisitor: flag(process.env.MAIL_NOTIFY_VISITOR, true),
    notifyStatus: flag(process.env.MAIL_NOTIFY_STATUS, true),
  };
}

const usable = (config) =>
  Boolean(config?.enabled && config.host && config.user && config.password);

// Resolves where a send would go from right now, and the recipients.
export async function getMailSettings() {
  const row = await readRows();
  const db = fromDatabase(row);

  if (usable(db)) {
    return { ...db, source: "database", ready: true };
  }

  if (db.enabled && db.host && db.user && !db.password) {
    console.error(
      "mail: a password is stored but could not be decrypted. Is SETTINGS_SECRET " +
        "unchanged? Re-enter the app password in /admin/settings/email.",
    );
  }

  const env = fromEnv();
  if (usable(env)) return { ...env, source: "env", ready: true };

  return { ...db, source: "none", ready: false };
}

// Everything the admin form renders. The decrypted password is deliberately
// dropped here — these values become client-component props, so anything left
// in would be serialized into the page. Only `hasPassword` is exposed.
export async function getMailSettingsForm() {
  const row = await readRows();
  const db = fromDatabase(row);
  const env = fromEnv();
  const activeSource = usable(db) ? "database" : usable(env) ? "env" : "none";

  return {
    enabled: db.enabled,
    host: db.host,
    port: db.port,
    secure: db.secure,
    user: db.user,
    fromName: db.fromName,
    fromEmail: db.fromEmail,
    replyTo: db.replyTo,
    notifyEmail: db.notifyEmail,
    notifyStaff: db.notifyStaff,
    notifyVisitor: db.notifyVisitor,
    notifyStatus: db.notifyStatus,
    hasPassword: Boolean(db.password),
    envConfigured: Boolean(env),
    activeSource,
    encryptionAvailable: isEncryptionAvailable(),
  };
}

export async function updateMailSettings(input) {
  const sql = getSql();
  const entries = {
    mail_enabled: input.enabled ? "1" : "0",
    mail_host: text(input.host),
    mail_port: String(Number(input.port) || 465),
    mail_secure: input.secure ? "1" : "0",
    mail_user: text(input.user),
    mail_from_name: text(input.fromName),
    mail_from_email: text(input.fromEmail),
    mail_reply_to: text(input.replyTo),
    mail_notify_email: text(input.notifyEmail),
    mail_notify_staff: input.notifyStaff ? "1" : "0",
    mail_notify_visitor: input.notifyVisitor ? "1" : "0",
    mail_notify_status: input.notifyStatus ? "1" : "0",
  };

  const password = String(input.password ?? "");
  if (password && !isEncryptionAvailable()) {
    throw new Error(
      "This server needs SETTINGS_SECRET set in its environment before an app " +
        "password can be stored.",
    );
  }

  const upsert = (tx, key, value) => tx`
    insert into site_settings (key, value, updated_at)
    values (${key}, ${value}, now())
    on conflict (key) do update set value = excluded.value, updated_at = now()`;

  await sql.begin(async (tx) => {
    for (const [key, value] of Object.entries(entries)) {
      await upsert(tx, key, value);
    }
    // Only touch the stored password when the form actually supplies one (or
    // asks for it to be cleared) — a blank field means "keep what is stored".
    if (password) await upsert(tx, "mail_pass_enc", encryptSecret(password));
    else if (input.clearPassword) await upsert(tx, "mail_pass_enc", "");
  });
}

// Builds a runtime config from the *submitted form values*, falling back to the
// stored/environment settings for anything left blank (used by "Send test
// email" so a configuration can be tested before it is saved).
export function mailConfigFrom(input, base = {}) {
  const user = text(input.user) || text(base.user);
  const fromEmail = text(input.fromEmail) || user || text(base.fromEmail);
  const notifyEmail = text(input.notifyEmail) || text(base.notifyEmail) || fromEmail;

  return {
    source: "form",
    ready: true,
    enabled: true,
    host: text(input.host) || text(base.host) || MAIL_DEFAULTS.mail_host,
    port: Number(input.port) || Number(base.port) || 465,
    secure: input.secure === undefined ? Boolean(base.secure) : Boolean(input.secure),
    user,
    password: String(input.password ?? "") || text(base.password),
    fromName: text(input.fromName) || text(base.fromName) || MAIL_DEFAULTS.mail_from_name,
    fromEmail,
    replyTo: text(input.replyTo) || notifyEmail,
    notifyEmail,
  };
}
