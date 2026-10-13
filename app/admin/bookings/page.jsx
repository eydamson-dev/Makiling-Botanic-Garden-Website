import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import {
  listBookings,
  getBookingVisitTypes,
  BOOKING_STATUSES,
  BOOKING_STATUS_LABELS,
  formatReference,
} from "../../../lib/bookings";
import AdminShell from "../AdminShell";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const formatDay = (value) => {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const buildQuery = (params) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== "" && value != null) query.set(key, String(value));
  }
  const text = query.toString();
  return text ? `?${text}` : "";
};

export default async function AdminBookingsPage({ searchParams }) {
  const user = await requireUser();
  const params = await searchParams;

  const status = typeof params.status === "string" ? params.status : "";
  const type = typeof params.type === "string" ? params.type : "";
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const page = Math.max(Number(params.page) || 1, 1);

  let data = { items: [], total: 0, page, pageSize: PAGE_SIZE };
  let types = [];
  let dbError = false;
  try {
    [data, types] = await Promise.all([
      listBookings({ status, type, q, page, pageSize: PAGE_SIZE }),
      getBookingVisitTypes(),
    ]);
  } catch (error) {
    console.error("bookings list failed:", error.message);
    dbError = true;
  }

  const totalPages = Math.max(Math.ceil(data.total / PAGE_SIZE), 1);
  const baseParams = { status, type, q };

  return (
    <AdminShell user={user} active="bookings">
      <div className="admin-head">
        <h1 className="admin-title">Bookings</h1>
        <p className="admin-count">
          {data.total} request{data.total === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Booking requests from the public Book Your Visit page.{" "}
        <Link className="admin-link" href="/admin/bookings/settings">
          Configure what is bookable →
        </Link>
      </p>

      <form className="admin-filters" method="get">
        <input
          className="admin-field__input admin-filters__search"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search name, email, mobile or requests"
          aria-label="Search bookings"
        />
        <label className="admin-filters__field">
          <span className="admin-field__label">Status</span>
          <select className="admin-field__input" name="status" defaultValue={status}>
            <option value="">All</option>
            {BOOKING_STATUSES.map((item) => (
              <option key={item} value={item}>
                {BOOKING_STATUS_LABELS[item]}
              </option>
            ))}
          </select>
        </label>
        <label className="admin-filters__field">
          <span className="admin-field__label">Visit type</span>
          <select className="admin-field__input" name="type" defaultValue={type}>
            <option value="">All</option>
            {types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <button className="admin-btn admin-btn--primary" type="submit">
          Filter
        </button>
        <Link className="admin-btn admin-btn--ghost" href="/admin/bookings">
          Clear
        </Link>
      </form>

      {data.items.length === 0 ? (
        <p className="admin-empty">No bookings match these filters yet.</p>
      ) : (
        <div className="admin-tablewrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Reference</th>
                <th scope="col">Received</th>
                <th scope="col">Name</th>
                <th scope="col">Visit type</th>
                <th scope="col">Visit date</th>
                <th scope="col">Status</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td className="admin-mono">{formatReference(item.id)}</td>
                  <td>{formatDateTime(item.created_at)}</td>
                  <td>{item.name}</td>
                  <td>{item.visit_type}</td>
                  <td>
                    {formatDay(item.date)} · {item.time}
                  </td>
                  <td>
                    <span className={`admin-badge admin-badge--${item.status}`}>
                      {BOOKING_STATUS_LABELS[item.status] || item.status}
                    </span>
                  </td>
                  <td className="admin-table__action">
                    <Link className="admin-link" href={`/admin/bookings/${item.id}`}>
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
              href={`/admin/bookings${buildQuery({ ...baseParams, page: page - 1 })}`}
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
              href={`/admin/bookings${buildQuery({ ...baseParams, page: page + 1 })}`}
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
