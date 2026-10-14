import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import {
  getBooking,
  BOOKING_STATUSES,
  BOOKING_STATUS_LABELS,
  formatReference,
} from "../../../../lib/bookings";
import { updateBookingAction } from "../../actions";
import AdminShell from "../../AdminShell";

export const dynamic = "force-dynamic";

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const formatDay = (value) => {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export default async function AdminBookingDetailPage({ params }) {
  const user = await requireUser();
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let booking = null;
  try {
    booking = await getBooking(numericId);
  } catch (error) {
    console.error("getBooking failed:", error.message);
  }
  if (!booking) notFound();

  return (
    <AdminShell user={user} active="bookings">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/bookings">
          ← Back to bookings
        </Link>
      </p>

      <div className="admin-head">
        <h1 className="admin-title">Booking {formatReference(booking.id)}</h1>
        <span className={`admin-badge admin-badge--${booking.status}`}>
          {BOOKING_STATUS_LABELS[booking.status] || booking.status}
        </span>
      </div>

      <div className="admin-detail">
        <div className="admin-detail__main">
          <dl className="admin-dl">
            <div>
              <dt>Received</dt>
              <dd>{formatDateTime(booking.created_at)}</dd>
            </div>
            <div>
              <dt>Visit type</dt>
              <dd>{booking.visit_type}</dd>
            </div>
            <div>
              <dt>Visit date</dt>
              <dd>{formatDay(booking.date)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{booking.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a className="admin-link" href={`mailto:${booking.email}`}>
                  {booking.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Mobile</dt>
              <dd>{booking.mobile || "—"}</dd>
            </div>
          </dl>

          <div className="admin-message">
            <h2 className="admin-subtitle">Special requests</h2>
            <p className="admin-message__body">{booking.requests || "—"}</p>
          </div>

          <p className="admin-meta">
            IP {booking.ip || "unknown"} · {booking.user_agent || "unknown agent"}
          </p>
        </div>

        <aside className="admin-detail__side">
          <form action={updateBookingAction} className="admin-panel">
            <input type="hidden" name="id" value={booking.id} />
            <h2 className="admin-subtitle">Update</h2>

            <label className="admin-field">
              <span className="admin-field__label">Status</span>
              <select
                className="admin-field__input"
                name="status"
                defaultValue={booking.status}
              >
                {BOOKING_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {BOOKING_STATUS_LABELS[item]}
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-field">
              <span className="admin-field__label">Internal note</span>
              <textarea
                className="admin-field__input admin-field__input--area"
                name="note"
                rows={4}
                defaultValue={booking.note || ""}
                placeholder="Notes visible only to staff"
              />
            </label>

            <button className="admin-btn admin-btn--primary" type="submit">
              Save
            </button>
          </form>

          <div className="admin-panel">
            <h2 className="admin-subtitle">Reply</h2>
            <p className="admin-hint">
              Replying opens your email client. Setting the status to “Confirmed”
              or “Cancelled” also emails the visitor automatically (see Email
              settings).
            </p>
            <a
              className="admin-btn admin-btn--secondary"
              href={`mailto:${booking.email}?subject=${encodeURIComponent(
                `Your booking at Makiling Botanic Gardens (${formatReference(booking.id)})`,
              )}`}
            >
              Email {booking.name}
            </a>
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
