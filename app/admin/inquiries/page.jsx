import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import {
  listInquiries,
  getInquiryTopics,
  STATUSES,
  STATUS_LABELS,
  formatReference,
} from "../../../lib/inquiries";
import AdminShell from "../AdminShell";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;

const formatDate = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const buildQuery = (params) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== "" && value != null) query.set(key, String(value));
  }
  const text = query.toString();
  return text ? `?${text}` : "";
};

export default async function AdminInquiriesPage({ searchParams }) {
  const user = await requireUser();
  const params = await searchParams;

  const status = typeof params.status === "string" ? params.status : "";
  const topic = typeof params.topic === "string" ? params.topic : "";
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const page = Math.max(Number(params.page) || 1, 1);

  let data = { items: [], total: 0, page, pageSize: PAGE_SIZE };
  let topics = [];
  let dbError = false;
  try {
    [data, topics] = await Promise.all([
      listInquiries({ status, topic, q, page, pageSize: PAGE_SIZE }),
      getInquiryTopics(),
    ]);
  } catch (error) {
    console.error("inquiries list failed:", error.message);
    dbError = true;
  }

  const totalPages = Math.max(Math.ceil(data.total / PAGE_SIZE), 1);
  const baseParams = { status, topic, q };

  return (
    <AdminShell user={user} active="inquiries">
      <div className="admin-head">
        <h1 className="admin-title">Inquiries</h1>
        <p className="admin-count">
          {data.total} message{data.total === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <form className="admin-filters" method="get">
        <input
          className="admin-field__input admin-filters__search"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search name, email or message"
          aria-label="Search inquiries"
        />
        <label className="admin-filters__field">
          <span className="admin-field__label">Status</span>
          <select className="admin-field__input" name="status" defaultValue={status}>
            <option value="">All</option>
            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {STATUS_LABELS[item]}
              </option>
            ))}
          </select>
        </label>
        <label className="admin-filters__field">
          <span className="admin-field__label">Topic</span>
          <select className="admin-field__input" name="topic" defaultValue={topic}>
            <option value="">All</option>
            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <button className="admin-btn admin-btn--primary" type="submit">
          Filter
        </button>
        <Link className="admin-btn admin-btn--ghost" href="/admin/inquiries">
          Clear
        </Link>
      </form>

      {data.items.length === 0 ? (
        <p className="admin-empty">No inquiries match these filters yet.</p>
      ) : (
        <div className="admin-tablewrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Reference</th>
                <th scope="col">Received</th>
                <th scope="col">Name</th>
                <th scope="col">Topic</th>
                <th scope="col">Status</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td className="admin-mono">{formatReference(item.id)}</td>
                  <td>{formatDate(item.created_at)}</td>
                  <td>{item.name}</td>
                  <td>{item.topic || "—"}</td>
                  <td>
                    <span className={`admin-badge admin-badge--${item.status}`}>
                      {STATUS_LABELS[item.status] || item.status}
                    </span>
                  </td>
                  <td className="admin-table__action">
                    <Link className="admin-link" href={`/admin/inquiries/${item.id}`}>
                      Open →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 ? (
        <nav className="admin-pager" aria-label="Pagination">
          {page > 1 ? (
            <Link
              className="admin-btn admin-btn--ghost"
              href={`/admin/inquiries${buildQuery({ ...baseParams, page: page - 1 })}`}
            >
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="admin-pager__info">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              className="admin-btn admin-btn--ghost"
              href={`/admin/inquiries${buildQuery({ ...baseParams, page: page + 1 })}`}
            >
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
    </AdminShell>
  );
}
