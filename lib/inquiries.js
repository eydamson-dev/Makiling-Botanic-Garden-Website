import { getSql } from "./db.js";

export const STATUSES = ["new", "read", "replied", "closed"];

export const STATUS_LABELS = {
  new: "New",
  read: "Read",
  replied: "Replied",
  closed: "Closed",
};

export function formatReference(id) {
  return `INQ-${String(id).padStart(4, "0")}`;
}

export async function createInquiry({
  name,
  email,
  phone,
  topic,
  message,
  consent,
  ip,
  userAgent,
}) {
  const rows = await getSql()`
    insert into inquiries (name, email, phone, topic, message, consent, ip, user_agent)
    values (${name}, ${email}, ${phone}, ${topic}, ${message}, ${consent}, ${ip}, ${userAgent})
    returning id`;
  return { id: rows[0].id, reference: formatReference(rows[0].id) };
}

function buildFilter({ status, topic, q }) {
  const sql = getSql();
  const parts = [];
  if (status && STATUSES.includes(status)) parts.push(sql`status = ${status}`);
  if (topic) parts.push(sql`topic = ${topic}`);
  if (q) {
    const like = `%${q}%`;
    parts.push(
      sql`(name ilike ${like} or email ilike ${like} or message ilike ${like})`,
    );
  }
  if (parts.length === 0) return sql``;
  return sql`where ${parts.reduce((acc, part) => sql`${acc} and ${part}`)}`;
}

export async function listInquiries({ status, topic, q, page = 1, pageSize = 20 } = {}) {
  const sql = getSql();
  const where = buildFilter({ status, topic, q });
  const size = Math.min(Math.max(Number(pageSize) || 20, 1), 100);
  const current = Math.max(Number(page) || 1, 1);
  const offset = (current - 1) * size;

  const items = await sql`
    select id, name, email, phone, topic, message, status, created_at
    from inquiries ${where}
    order by created_at desc, id desc
    limit ${size} offset ${offset}`;

  const [{ count }] = await sql`
    select count(*)::int as count from inquiries ${where}`;

  return { items, total: count, page: current, pageSize: size };
}

export async function getInquiry(id) {
  const rows = await getSql()`
    select * from inquiries where id = ${id} limit 1`;
  return rows[0] ?? null;
}

export async function updateInquiry(id, { status, note }) {
  await getSql()`
    update inquiries
    set status = ${status}, note = ${note}, updated_at = now()
    where id = ${id}`;
}

export async function getInquiryCounts() {
  const rows = await getSql()`
    select status, count(*)::int as count from inquiries group by status`;
  const counts = { total: 0, new: 0, read: 0, replied: 0, closed: 0 };
  for (const row of rows) {
    if (row.status in counts) counts[row.status] = row.count;
    counts.total += row.count;
  }
  return counts;
}

export async function getInquiryTopics() {
  const rows = await getSql()`
    select distinct topic from inquiries
    where topic is not null and topic <> ''
    order by topic`;
  return rows.map((row) => row.topic);
}
