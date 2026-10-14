// Encrypts the SMTP app password before it is written to `site_settings`.
//
// The key is derived from the SETTINGS_SECRET environment variable, so a
// database dump (or a Coolify backup) on its own does not expose the mailbox
// credential. Rotating SETTINGS_SECRET makes the stored value unreadable —
// the admin re-enters the app password on the Email settings page to fix it.
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  scryptSync,
} from "node:crypto";

const SALT = "mbg-mail-settings-v1";
const VERSION = "v1";
const ALGORITHM = "aes-256-gcm";

// Server-only module: never import this from a client component.

function secretValue() {
  return String(process.env.SETTINGS_SECRET || "").trim();
}

export function isEncryptionAvailable() {
  return secretValue().length > 0;
}

function key() {
  return scryptSync(secretValue(), SALT, 32);
}

// Returns "" when there is nothing to encrypt, or when no key is configured.
export function encryptSecret(plainText) {
  const value = String(plainText ?? "");
  if (!value || !isEncryptionAvailable()) return "";

  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key(), iv);
  const payload = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [
    VERSION,
    iv.toString("base64"),
    tag.toString("base64"),
    payload.toString("base64"),
  ].join(".");
}

// Returns "" for an empty, undecryptable (missing/rotated SETTINGS_SECRET) or
// corrupted value — callers read that as "no password stored".
export function decryptSecret(stored) {
  const value = String(stored ?? "");
  if (!value) return "";

  const parts = value.split(".");
  if (parts.length !== 4 || parts[0] !== VERSION) return "";
  if (!isEncryptionAvailable()) return "";

  try {
    const decipher = createDecipheriv(
      ALGORITHM,
      key(),
      Buffer.from(parts[1], "base64"),
    );
    decipher.setAuthTag(Buffer.from(parts[2], "base64"));
    const payload = Buffer.concat([
      decipher.update(Buffer.from(parts[3], "base64")),
      decipher.final(),
    ]);
    return payload.toString("utf8");
  } catch {
    return "";
  }
}
