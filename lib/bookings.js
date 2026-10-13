import { getSql } from "./db.js";
import {
  DEFAULT_BOOKING_TYPES,
  DEFAULT_TIME_SLOTS,
  DEFAULT_CLOSED_WEEKDAYS,
} from "../db/content-defaults.mjs";
import { runMailTask } from "./mailer.js";
import { sendBookingReceivedEmails, sendBookingStatusEmail } from "./email.js";

export const BOOKING_STATUSES = ["new", "confirmed", "completed", "cancelled"];

export const BOOKING_STATUS_LABELS = {
  new: "New",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function formatReference(id) {
  return `MBG-${String(id).padStart(4, "0")}`;
}

// Email notifications. This is the one place a mailer is hooked in: a new
// request notifies the office and acknowledges the visitor, and a later status
// change (confirmed / cancelled) notifies the visitor. Failures are logged and
// never block the booking — see lib/mailer.js → runMailTask.
export function notifyBooking(booking) {
  return runMailTask("booking received", () =>
    sendBookingReceivedEmails({
      ...booking,
      reference: formatReference(booking.id),
    }),
  );
}

export function notifyBookingStatus(booking, previousStatus) {
  return runMailTask("booking status", () =>
    sendBookingStatusEmail(
      { ...booking, reference: formatReference(booking.id) },
      previousStatus,
    ),
  );
}

// Dates are handled as plain `YYYY-MM-DD` strings in the garden's timezone so a
// visitor booking "today" is not rejected because the server runs on UTC.
function todayInManila() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(
    new Date(),
  );
}

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// -- Public config --------------------------------------------------------

export async function getClosedWeekdays() {
  try {
    const rows = await getSql()`
      select value from site_settings where key = 'closed_weekdays' limit 1`;
    if (rows.length === 0 || rows[0].value == null) {
      return [...DEFAULT_CLOSED_WEEKDAYS];
    }
    return rows[0].value
      .split(",")
      .map((part) => Number(part.trim()))
      .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6);
  } catch (error) {
    console.error("getClosedWeekdays failed; using defaults:", error.message);
    return [...DEFAULT_CLOSED_WEEKDAYS];
  }
}

// Everything the public booking form needs. Falls back to the shipped defaults
// if the database is unreachable, so the page never breaks.
export async function getPublicBookingConfig() {
  try {
    const sql = getSql();
    const [types, slots, blocked, closedWeekdays] = await Promise.all([
      sql`select id, name, description, min_guests, max_guests
          from booking_types where active = true
          order by position asc, id asc`,
      sql`select id, label from time_slots where active = true
          order by position asc, id asc`,
      sql`select date::text as date from blocked_dates order by date asc`,
      getClosedWeekdays(),
    ]);
    return {
      types: types.map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description || "",
        minGuests: row.min_guests,
        maxGuests: row.max_guests,
      })),
      slots: slots.map((row) => row.label),
      blockedDates: blocked.map((row) => row.date),
      closedWeekdays,
    };
  } catch (error) {
    console.error("getPublicBookingConfig failed; using defaults:", error.message);
    return {
      types: DEFAULT_BOOKING_TYPES.map((type, index) => ({
        id: `default-${index}`,
        name: type.name,
        description: type.description,
        minGuests: type.min_guests,
        maxGuests: type.max_guests,
      })),
      slots: [...DEFAULT_TIME_SLOTS],
      blockedDates: [],
      closedWeekdays: [...DEFAULT_CLOSED_WEEKDAYS],
    };
  }
}

// -- Public submit --------------------------------------------------------

// Creates a booking request. Schedule rules are re-checked here (the client
// calendar is only a convenience) and a user-facing error map is returned.
export async function createBooking(data) {
  const sql = getSql();

  const types = await sql`
    select id, name, min_guests, max_guests, active
    from booking_types where id = ${data.visit_type_id} limit 1`;
  const type = types[0];
  if (!type || !type.active) {
    return { ok: false, errors: { visit_type: "That visit type is not available." } };
  }
  if (data.guests < type.min_guests || data.guests > type.max_guests) {
    return {
      ok: false,
      errors: {
        guests:
          type.min_guests === type.max_guests
            ? `${type.name} takes ${type.max_guests} guests.`
            : `${type.name} takes ${type.min_guests}–${type.max_guests} guests.`,
      },
    };
  }

  const slots = await sql`
    select id from time_slots where label = ${data.time} and active = true limit 1`;
  if (slots.length === 0) {
    return { ok: false, errors: { time: "That time is not available." } };
  }

  const today = todayInManila();
  if (data.date < today) {
    return { ok: false, errors: { date: "Please choose a date in the future." } };
  }

  const blocked = await sql`
    select 1 from blocked_dates where date = ${data.date} limit 1`;
  if (blocked.length > 0) {
    return { ok: false, errors: { date: "The garden is closed on that date." } };
  }

  const closedWeekdays = await getClosedWeekdays();
  const weekday = new Date(`${data.date}T00:00:00`).getDay();
  if (closedWeekdays.includes(weekday)) {
    return {
      ok: false,
      errors: { date: `The garden is closed on ${WEEKDAY_NAMES[weekday]}s.` },
    };
  }

  const rows = await sql`
    insert into bookings (
      visit_type_id, visit_type, date, time, guests, name, email, mobile,
      requests, ip, user_agent
    ) values (
      ${type.id}, ${type.name}, ${data.date}, ${data.time}, ${data.guests},
      ${data.name}, ${data.email}, ${data.mobile}, ${data.requests},
      ${data.ip ?? null}, ${data.userAgent ?? null}
    )
    returning id`;
  const id = rows[0].id;

  // Bounded (see lib/mailer.js) and never fatal: the request is already stored,
  // so the confirmation must not depend on the mail server being reachable.
  const mailed = await notifyBooking({
    id,
    created_at: new Date(),
    ...data,
    visit_type: type.name,
  });

  return {
    ok: true,
    id,
    reference: formatReference(id),
    emailed: Boolean(mailed?.visitorSent),
  };
}

// -- Admin: booking requests ---------------------------------------------

function buildFilter({ status, type, q }) {
  const sql = getSql();
  const parts = [];
  if (status && BOOKING_STATUSES.includes(status)) parts.push(sql`status = ${status}`);
  if (type) parts.push(sql`visit_type = ${type}`);
  if (q) {
    const like = `%${q}%`;
    parts.push(
      sql`(name ilike ${like} or email ilike ${like} or mobile ilike ${like} or requests ilike ${like})`,
    );
  }
  if (parts.length === 0) return sql``;
  return sql`where ${parts.reduce((acc, part) => sql`${acc} and ${part}`)}`;
}

export async function listBookings({ status, type, q, page = 1, pageSize = 20 } = {}) {
  const sql = getSql();
  const where = buildFilter({ status, type, q });
  const size = Math.min(Math.max(Number(pageSize) || 20, 1), 100);
  const current = Math.max(Number(page) || 1, 1);
  const offset = (current - 1) * size;

  const items = await sql`
    select id, visit_type, date::text as date, time, guests, name, email,
           status, created_at
    from bookings ${where}
    order by created_at desc, id desc
    limit ${size} offset ${offset}`;

  const [{ count }] = await sql`
    select count(*)::int as count from bookings ${where}`;

  return { items, total: count, page: current, pageSize: size };
}

export async function getBooking(id) {
  const rows = await getSql()`
    select id, visit_type_id, visit_type, date::text as date, time, guests,
           name, email, mobile, requests, status, note, ip, user_agent,
           created_at, updated_at
    from bookings where id = ${id} limit 1`;
  return rows[0] ?? null;
}

export async function updateBooking(id, { status, note }) {
  await getSql()`
    update bookings
    set status = ${status}, note = ${note}, updated_at = now()
    where id = ${id}`;
}

export async function getBookingCounts() {
  const rows = await getSql()`
    select status, count(*)::int as count from bookings group by status`;
  const counts = { total: 0, new: 0, confirmed: 0, completed: 0, cancelled: 0 };
  for (const row of rows) {
    if (row.status in counts) counts[row.status] = row.count;
    counts.total += row.count;
  }
  return counts;
}

export async function getBookingVisitTypes() {
  const rows = await getSql()`
    select distinct visit_type from bookings
    where visit_type is not null and visit_type <> ''
    order by visit_type`;
  return rows.map((row) => row.visit_type);
}

// -- Admin: visit types ---------------------------------------------------

export async function listBookingTypesAdmin() {
  return getSql()`
    select id, name, description, min_guests, max_guests, position, active
    from booking_types order by position asc, id asc`;
}

export async function getBookingType(id) {
  const rows = await getSql()`
    select * from booking_types where id = ${id} limit 1`;
  return rows[0] ?? null;
}

export async function createBookingType({ name, description, minGuests, maxGuests }) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from booking_types`;
  const rows = await sql`
    insert into booking_types (name, description, min_guests, max_guests, position)
    values (${name}, ${description}, ${minGuests}, ${maxGuests}, ${Number(max) + 1})
    returning id`;
  return rows[0].id;
}

export async function updateBookingType(id, { name, description, minGuests, maxGuests, active }) {
  await getSql()`
    update booking_types set
      name = ${name}, description = ${description},
      min_guests = ${minGuests}, max_guests = ${maxGuests},
      active = ${active}, updated_at = now()
    where id = ${id}`;
}

export async function deleteBookingType(id) {
  await getSql()`delete from booking_types where id = ${id}`;
}

export async function moveBookingType(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from booking_types order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update booking_types set position = ${b.position} where id = ${a.id}`;
    await tx`update booking_types set position = ${a.position} where id = ${b.id}`;
  });
}

// -- Admin: time slots ----------------------------------------------------

export async function listTimeSlotsAdmin() {
  return getSql()`
    select id, label, position, active from time_slots
    order by position asc, id asc`;
}

export async function createTimeSlot({ label }) {
  const sql = getSql();
  const [{ max }] = await sql`
    select coalesce(max(position), -1) as max from time_slots`;
  const rows = await sql`
    insert into time_slots (label, position)
    values (${label}, ${Number(max) + 1})
    returning id`;
  return rows[0].id;
}

export async function updateTimeSlot(id, { label, active }) {
  await getSql()`
    update time_slots set label = ${label}, active = ${active}, updated_at = now()
    where id = ${id}`;
}

export async function deleteTimeSlot(id) {
  await getSql()`delete from time_slots where id = ${id}`;
}

export async function moveTimeSlot(id, direction) {
  const sql = getSql();
  const rows = await sql`
    select id, position from time_slots order by position asc, id asc`;
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];
  await sql.begin(async (tx) => {
    await tx`update time_slots set position = ${b.position} where id = ${a.id}`;
    await tx`update time_slots set position = ${a.position} where id = ${b.id}`;
  });
}

// -- Admin: blocked dates -------------------------------------------------

export async function listBlockedDatesAdmin() {
  return getSql()`
    select id, date::text as date, note from blocked_dates order by date asc`;
}

export async function createBlockedDate({ date, note }) {
  await getSql()`
    insert into blocked_dates (date, note)
    values (${date}, ${note})
    on conflict (date) do update set note = excluded.note`;
}

export async function deleteBlockedDate(id) {
  await getSql()`delete from blocked_dates where id = ${id}`;
}

// -- Admin: closed weekdays ----------------------------------------------

export async function setClosedWeekdays(days) {
  const clean = [
    ...new Set(
      (Array.isArray(days) ? days : [])
        .map((day) => Number(day))
        .filter((day) => Number.isInteger(day) && day >= 0 && day <= 6),
    ),
  ].sort((a, b) => a - b);

  await getSql()`
    insert into site_settings (key, value, updated_at)
    values ('closed_weekdays', ${clean.join(",")}, now())
    on conflict (key) do update set value = excluded.value, updated_at = now()`;
  return clean;
}
