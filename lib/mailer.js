// Sends booking notification email through SMTP (nodemailer).
//
// Two rules shape this module:
//   - A send must never hold a booking request (or any page) hostage, so every
//     call is bounded by short timeouts and every failure is logged, not thrown.
//   - The transport is created from whatever configuration is current, so the
//     admin can change the SMTP host/credentials in the settings UI and the
//     next send picks it up without a redeploy.
import nodemailer from "nodemailer";
import { getMailSettings } from "./mail-settings.js";

const CONNECTION_TIMEOUT = 4000;
const GREETING_TIMEOUT = 4000;
const SOCKET_TIMEOUT = 8000;

// How long a caller waits for a send before returning. The send itself keeps
// going in-process; only the request/response path is cut short.
const TASK_BUDGET = 6000;

let cached = { fingerprint: null, transport: null };

function fingerprint(config) {
  return [
    config.host,
    config.port,
    config.secure ? "1" : "0",
    config.user,
    config.password,
  ].join("\u0000");
}

function transportFor(config) {
  const key = fingerprint(config);
  if (cached.transport && cached.fingerprint === key) return cached.transport;

  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    // 465 is implicit TLS; anything else (587, 25, 1025) upgrades via STARTTLS.
    secure: Boolean(config.secure),
    auth: { user: config.user, pass: config.password },
    connectionTimeout: CONNECTION_TIMEOUT,
    greetingTimeout: GREETING_TIMEOUT,
    socketTimeout: SOCKET_TIMEOUT,
    // Self-signed certificates exist in local capture tools (Mailpit) and on
    // some relays; opt in explicitly, never by default.
    ...(process.env.SMTP_ALLOW_INSECURE === "1"
      ? { tls: { rejectUnauthorized: false } }
      : {}),
  });

  cached = { fingerprint: key, transport };
  return transport;
}

function fromField(config) {
  const address = config.fromEmail || config.user;
  return config.fromName ? { name: config.fromName, address } : address;
}

// Never throws: returns { ok } plus either a messageId or an error string.
export async function sendMail({ to, subject, text, html, replyTo, settings }) {
  const config = settings ?? (await getMailSettings());

  if (!config.enabled || !config.host || !config.user || !config.password) {
    console.info(`mail skipped (not configured): "${subject}" → ${to}`);
    return { ok: false, skipped: true };
  }
  if (!to) {
    console.error(`mail skipped (no recipient): "${subject}"`);
    return { ok: false, error: "No recipient address." };
  }

  const reply = replyTo ?? config.replyTo;

  try {
    const info = await transportFor(config).sendMail({
      from: fromField(config),
      to,
      replyTo: reply || undefined,
      subject,
      text,
      html,
    });
    console.info(`mail sent: "${subject}" → ${to} (${info.messageId})`);
    return { ok: true, messageId: info.messageId };
  } catch (error) {
    console.error(`mail failed: "${subject}" → ${to}:`, error.message);
    return { ok: false, error: error.message };
  }
}

// Checks the credentials and reachability without sending anything. Used by the
// "Send test email" button so a bad app password reports Google's own message.
export async function verifyTransport(settings) {
  const config = settings ?? (await getMailSettings());
  try {
    await transportFor(config).verify();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

// Runs a mail task without ever throwing and without letting a slow SMTP
// handshake stall the caller. The task's own errors are logged here.
export async function runMailTask(label, task) {
  const work = Promise.resolve()
    .then(task)
    .catch((error) =>
      console.error(`mail task failed (${label}):`, error?.message || error),
    );

  let timer;
  const budget = new Promise((resolve) => {
    timer = setTimeout(resolve, TASK_BUDGET);
    if (typeof timer.unref === "function") timer.unref();
  });

  try {
    return await Promise.race([work, budget]);
  } finally {
    clearTimeout(timer);
  }
}
