// Booking notification email: the message templates and the send orchestration
// used by lib/bookings.js (new request / status change) and by the admin
// "Send test email" button.
//
// Every message has a plain-text part; the HTML part is a plain, inline-styled
// rendering of the same content (no images, no tracking, nothing to block).
import { getMailSettings, isPlaceholderAddress } from "./mail-settings.js";
import { sendMail, verifyTransport } from "./mailer.js";
import { getSiteSettings } from "./content.js";

const MANILA = "Asia/Manila";

export function siteUrl() {
  return String(
    process.env.SITE_URL || "https://makilingbotanicgardens.com",
  ).replace(/\/+$/, "");
}

const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch],
  );

const clean = (value) => {
  const raw = String(value ?? "").trim();
  return raw === "" || raw.includes("[") ? "" : raw;
};

export function formatVisitDate(value) {
  const raw = String(value ?? "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const date = new Date(`${raw}T00:00:00+08:00`);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: MANILA,
  });
}

function formatTimestamp(value) {
  const date = value instanceof Date ? value : new Date(value ?? Date.now());
  if (Number.isNaN(date.getTime())) return "";
  return `${date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: MANILA,
  })} (Manila)`;
}

const guestCount = (guests) => {
  const count = Number(guests);
  if (!Number.isInteger(count)) return "";
  return count === 1 ? "1 guest" : `${count} guests`;
};

// The visit details shared by every booking message.
function visitRows(booking) {
  return [
    ["Reference", booking.reference || ""],
    ["Visit type", booking.visit_type || ""],
    ["Date", formatVisitDate(booking.date)],
    ["Time", booking.time || ""],
    ["Guests", guestCount(booking.guests)],
    ["Special requests", booking.requests || ""],
  ].filter(([, value]) => String(value ?? "").trim() !== "");
}

function gardenContact(settings) {
  const location = clean(settings.location);
  const email = isPlaceholderAddress(settings.contact_email)
    ? ""
    : clean(settings.contact_email);
  return {
    officeHours: clean(settings.office_hours),
    phone: clean(settings.contact_phone),
    email,
    location,
  };
}

async function currentContact() {
  try {
    return gardenContact(await getSiteSettings());
  } catch (error) {
    console.error("booking email: contact details unavailable:", error.message);
    return { officeHours: "", phone: "", email: "", location: "" };
  }
}

// -- Rendering ------------------------------------------------------------

function htmlDocument({ heading, lines, rows = [], signoff = [] }) {
  const rowsHtml = rows
    .map(
      ([label, value]) => `<tr>
        <td style="padding:5px 18px 5px 0;color:#5b5b52;font-size:13px;vertical-align:top;white-space:nowrap;">${esc(
          label,
        )}</td>
        <td style="padding:5px 0;color:#21211c;font-size:14px;font-weight:600;vertical-align:top;">${esc(
          value,
        ).replace(/\n/g, "<br>")}</td>
      </tr>`,
    )
    .join("");

  const linesHtml = lines
    .map((line) => `<p style="margin:0 0 12px;">${esc(line)}</p>`)
    .join("");

  const signoffHtml = signoff
    .filter(Boolean)
    .map(
      (line) =>
        `<p style="margin:0 0 4px;color:#5b5b52;font-size:13px;">${esc(line)}</p>`,
    )
    .join("");

  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f6f7f4;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e6df;border-radius:14px;padding:24px;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.55;color:#21211c;">
    <p style="margin:0 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#5b5b52;">Makiling Botanic Garden</p>
    <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#2c5a36;">${esc(
      heading,
    )}</h1>
    ${linesHtml}
    ${
      rowsHtml
        ? `<table style="border-collapse:collapse;margin:0 0 16px;">${rowsHtml}</table>`
        : ""
    }
    ${signoffHtml}
  </div>
</body></html>`;
}

// -- Templates ------------------------------------------------------------

export function staffBookingEmail(booking, { contact = {}, adminUrl = "" } = {}) {
  const reference = booking.reference || "";
  const rows = [
    ...visitRows(booking),
    ["Name", booking.name || ""],
    ["Email", booking.email || ""],
    ["Mobile", booking.mobile || ""],
    ["Received", formatTimestamp(booking.created_at)],
  ].filter(([, value]) => String(value ?? "").trim() !== "");

  const heading = `New booking request — ${reference || "MBG"}`;
  const lines = ["A visitor submitted a booking request. Review it in the admin."];

  return {
    subject: `New booking request — ${reference}${booking.visit_type ? ` (${booking.visit_type})` : ""}`,
    text: [
      "A visitor submitted a booking request.",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      adminUrl ? `Review it in the admin: ${adminUrl}` : "",
    ]
      .filter((line) => line !== "")
      .join("\n"),
    html: htmlDocument({
      heading,
      lines: adminUrl
        ? [
            "A visitor submitted a booking request. Review it in the admin.",
            `Admin: ${adminUrl}`,
          ]
        : lines,
      rows,
      signoff: [contact.officeHours].filter(Boolean),
    }),
  };
}

export function visitorReceivedEmail(booking, { contact = {} } = {}) {
  const reference = booking.reference || "";
  const firstName = String(booking.name || "").trim().split(/\s+/)[0] || "";
  const greeting = firstName ? `Hi ${firstName},` : "Hello,";

  const signoff = [
    contact.officeHours ? `Office hours: ${contact.officeHours}` : "",
    contact.email ? `Questions? Reply to this email or write to ${contact.email}.` : "Questions? Just reply to this email.",
    contact.location,
  ].filter(Boolean);

  return {
    subject: `We received your booking request — ${reference}`,
    text: [
      greeting,
      "",
      "Thanks for booking a visit to Makiling Botanic Garden. We have received your request — the MBG office will confirm it by email.",
      "",
      ...visitRows(booking).map(([label, value]) => `${label}: ${value}`),
      "",
      "Please bring a valid ID and your reference number on the day of your visit.",
      "",
      ...signoff,
    ]
      .filter((line) => line !== "")
      .join("\n"),
    html: htmlDocument({
      heading: "We received your booking request",
      lines: [
        greeting,
        "Thanks for booking a visit to Makiling Botanic Garden. We have received your request — the MBG office will confirm it by email.",
        "Please bring a valid ID and your reference number on the day of your visit.",
      ],
      rows: visitRows(booking),
      signoff,
    }),
  };
}

export function visitorStatusEmail(booking, { contact = {} } = {}) {
  const reference = booking.reference || "";
  const firstName = String(booking.name || "").trim().split(/\s+/)[0] || "";
  const greeting = firstName ? `Hi ${firstName},` : "Hello,";
  const confirmed = booking.status === "confirmed";

  const heading = confirmed
    ? `Your booking is confirmed — ${reference}`
    : `Your booking was cancelled — ${reference}`;

  const summary = [
    booking.visit_type || "",
    formatVisitDate(booking.date),
    booking.time || "",
    guestCount(booking.guests),
  ]
    .filter(Boolean)
    .join(" · ");

  const lines = confirmed
    ? [
        greeting,
        "Good news — your booking at Makiling Botanic Garden is confirmed.",
        "Please bring a valid ID and your reference number. See you in the garden!",
      ]
    : [
        greeting,
        `Your booking request${summary ? ` (${summary})` : ""} has been cancelled.`,
        "If you did not expect this, just reply to this email and the office will help.",
      ];

  const signoff = [
    contact.officeHours ? `Office hours: ${contact.officeHours}` : "",
    contact.email ? `Questions? Reply to this email or write to ${contact.email}.` : "",
    contact.location,
  ].filter(Boolean);

  return {
    subject: confirmed
      ? `Your booking is confirmed — ${reference}`
      : `Your booking was cancelled — ${reference}`,
    text: [...lines, "", ...signoff].filter((line) => line !== "").join("\n"),
    html: htmlDocument({
      heading,
      lines: lines.slice(1),
      rows: visitRows(booking).filter(([label]) => label !== "Special requests"),
      signoff,
    }),
  };
}

export function testEmail({ contact = {} } = {}) {
  const when = formatTimestamp(new Date());
  return {
    subject: "MBG website — test email",
    text: [
      "This is a test message from the Makiling Botanic Garden website.",
      "",
      `Sent: ${when}`,
      "If you received it, booking notifications will reach this address.",
      "",
      contact.officeHours,
    ]
      .filter((line) => line !== "")
      .join("\n"),
    html: htmlDocument({
      heading: "Test email",
      lines: [
        "This is a test message from the Makiling Botanic Garden website.",
        "If you received it, booking notifications will reach this address.",
      ],
      rows: [["Sent", when]],
      signoff: [contact.officeHours].filter(Boolean),
    }),
  };
}

// -- Orchestration --------------------------------------------------------

// New booking request → the office (reply goes to the visitor) and/or the
// visitor's own confirmation.
export async function sendBookingReceivedEmails(booking) {
  const settings = await getMailSettings();
  if (!settings.ready) {
    console.info(
      `booking email skipped (not configured): ${booking.reference || booking.id}`,
    );
    return { visitorSent: false, staffSent: false };
  }

  const contact = await currentContact();
  // A guest's reply should reach the garden's published contact address when
  // there is a real one; otherwise the configured reply-to.
  const visitorReplyTo = contact.email || settings.replyTo || undefined;
  const jobs = [];
  let visitorSent = false;
  let staffSent = false;

  if (settings.notifyStaff && settings.notifyEmail) {
    jobs.push(
      sendMail({
        settings,
        to: settings.notifyEmail,
        replyTo: booking.email || undefined,
        ...staffBookingEmail(booking, {
          contact,
          adminUrl: `${siteUrl()}/admin/bookings/${booking.id}`,
        }),
      }).then((result) => {
        staffSent = result.ok;
      }),
    );
  }

  if (settings.notifyVisitor && booking.email) {
    jobs.push(
      sendMail({
        settings,
        to: booking.email,
        replyTo: visitorReplyTo,
        ...visitorReceivedEmail(booking, { contact }),
      }).then((result) => {
        visitorSent = result.ok;
      }),
    );
  }

  if (jobs.length === 0) {
    console.info(
      `booking email skipped (all notifications off): ${booking.reference || booking.id}`,
    );
    return { visitorSent: false, staffSent: false };
  }

  await Promise.all(jobs);
  return { visitorSent, staffSent };
}

// Status change → the visitor, but only for the two statuses that mean
// something to them.
export async function sendBookingStatusEmail(booking, previousStatus) {
  const status = booking.status;
  if (!status || status === previousStatus) return;
  if (status !== "confirmed" && status !== "cancelled") return;

  const settings = await getMailSettings();
  if (!settings.ready || !settings.notifyStatus || !booking.email) {
    console.info(
      `booking status email skipped (${status}): ${booking.reference || booking.id}`,
    );
    return;
  }

  const contact = await currentContact();
  await sendMail({
    settings,
    to: booking.email,
    replyTo: contact.email || settings.replyTo || undefined,
    ...visitorStatusEmail(booking, { contact }),
  });
}

// The admin "Send test email" button: sign in first (so a wrong app password
// reports the provider's own message), then send one message.
export async function sendTestEmail({ settings, to } = {}) {
  const config = settings ?? (await getMailSettings());
  if (!config.host || !config.user || !config.password) {
    return {
      ok: false,
      message: "Add the SMTP host, the email address and its app password first.",
    };
  }

  const recipient = to || config.notifyEmail || config.fromEmail || config.user;

  const verified = await verifyTransport(config);
  if (!verified.ok) {
    return {
      ok: false,
      message: `Could not sign in to ${config.host}: ${verified.error}`,
    };
  }

  const contact = await currentContact();
  const sent = await sendMail({
    settings: config,
    to: recipient,
    ...testEmail({ contact }),
  });

  if (!sent.ok) {
    return {
      ok: false,
      message: `Signed in to ${config.host}, but sending failed: ${sent.error || "unknown error"}`,
    };
  }
  return {
    ok: true,
    message: `Test email sent to ${recipient}. Check that inbox (and the spam folder).`,
  };
}
