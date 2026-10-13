import Link from "next/link";
import { requireUser } from "../../lib/auth";
import { getInquiryCounts } from "../../lib/inquiries";
import { getSpeciesCounts } from "../../lib/species";
import { getRentalsCounts } from "../../lib/rentals";
import { getPlacesCounts } from "../../lib/nearby";
import { getBookingCounts } from "../../lib/bookings";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const user = await requireUser();

  let counts = { total: 0, new: 0, read: 0, replied: 0, closed: 0 };
  let species = { total: 0, published: 0, hidden: 0 };
  let rentals = { total: 0, published: 0, hidden: 0 };
  let places = { total: 0, published: 0, hidden: 0 };
  let bookings = { total: 0, new: 0, confirmed: 0, completed: 0, cancelled: 0 };
  let dbError = false;
  try {
    [counts, species, rentals, places, bookings] = await Promise.all([
      getInquiryCounts(),
      getSpeciesCounts(),
      getRentalsCounts(),
      getPlacesCounts(),
      getBookingCounts(),
    ]);
  } catch (error) {
    console.error("dashboard counts failed:", error.message);
    dbError = true;
  }

  const cards = [
    { label: "New", value: counts.new, status: "new" },
    { label: "Read", value: counts.read, status: "read" },
    { label: "Replied", value: counts.replied, status: "replied" },
    { label: "Closed", value: counts.closed, status: "closed" },
  ];

  return (
    <AdminShell user={user} active="dashboard">
      <h1 className="admin-title">Dashboard</h1>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <section className="admin-cards" aria-label="Inquiry counts">
        <div className="admin-stat">
          <span className="admin-stat__value">{counts.total}</span>
          <span className="admin-stat__label">Total inquiries</span>
        </div>
        {cards.map((card) => (
          <Link
            className="admin-stat admin-stat--link"
            key={card.status}
            href={`/admin/inquiries?status=${card.status}`}
          >
            <span className="admin-stat__value">{card.value}</span>
            <span className="admin-stat__label">{card.label}</span>
          </Link>
        ))}
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--primary" href="/admin/inquiries">
          Open the inquiries inbox
        </Link>
      </p>

      <h2 className="admin-subtitle">Species &amp; Plants</h2>
      <section className="admin-cards" aria-label="Species counts">
        <Link className="admin-stat admin-stat--link" href="/admin/species">
          <span className="admin-stat__value">{species.total}</span>
          <span className="admin-stat__label">Total species</span>
        </Link>
        <div className="admin-stat">
          <span className="admin-stat__value">{species.published}</span>
          <span className="admin-stat__label">Published</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__value">{species.hidden}</span>
          <span className="admin-stat__label">Hidden</span>
        </div>
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--secondary" href="/admin/species">
          Manage species &amp; plants
        </Link>
      </p>

      <h2 className="admin-subtitle">Rentals</h2>
      <section className="admin-cards" aria-label="Rental counts">
        <Link className="admin-stat admin-stat--link" href="/admin/rentals">
          <span className="admin-stat__value">{rentals.total}</span>
          <span className="admin-stat__label">Total rentals</span>
        </Link>
        <div className="admin-stat">
          <span className="admin-stat__value">{rentals.published}</span>
          <span className="admin-stat__label">Published</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__value">{rentals.hidden}</span>
          <span className="admin-stat__label">Hidden</span>
        </div>
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--secondary" href="/admin/rentals">
          Manage rentals
        </Link>
      </p>

      <h2 className="admin-subtitle">Nearby places</h2>
      <section className="admin-cards" aria-label="Nearby place counts">
        <Link className="admin-stat admin-stat--link" href="/admin/nearby">
          <span className="admin-stat__value">{places.total}</span>
          <span className="admin-stat__label">Total places</span>
        </Link>
        <div className="admin-stat">
          <span className="admin-stat__value">{places.published}</span>
          <span className="admin-stat__label">Published</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__value">{places.hidden}</span>
          <span className="admin-stat__label">Hidden</span>
        </div>
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--secondary" href="/admin/nearby">
          Manage nearby places
        </Link>
      </p>

      <h2 className="admin-subtitle">Bookings</h2>
      <section className="admin-cards" aria-label="Booking counts">
        <Link className="admin-stat admin-stat--link" href="/admin/bookings">
          <span className="admin-stat__value">{bookings.total}</span>
          <span className="admin-stat__label">Total requests</span>
        </Link>
        <Link
          className="admin-stat admin-stat--link"
          href="/admin/bookings?status=new"
        >
          <span className="admin-stat__value">{bookings.new}</span>
          <span className="admin-stat__label">New</span>
        </Link>
        <Link
          className="admin-stat admin-stat--link"
          href="/admin/bookings?status=confirmed"
        >
          <span className="admin-stat__value">{bookings.confirmed}</span>
          <span className="admin-stat__label">Confirmed</span>
        </Link>
        <Link
          className="admin-stat admin-stat--link"
          href="/admin/bookings?status=completed"
        >
          <span className="admin-stat__value">{bookings.completed}</span>
          <span className="admin-stat__label">Completed</span>
        </Link>
        <Link
          className="admin-stat admin-stat--link"
          href="/admin/bookings?status=cancelled"
        >
          <span className="admin-stat__value">{bookings.cancelled}</span>
          <span className="admin-stat__label">Cancelled</span>
        </Link>
      </section>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--primary" href="/admin/bookings">
          Open the bookings inbox
        </Link>
        <Link
          className="admin-btn admin-btn--secondary"
          href="/admin/bookings/settings"
        >
          Booking settings
        </Link>
      </p>
    </AdminShell>
  );
}
