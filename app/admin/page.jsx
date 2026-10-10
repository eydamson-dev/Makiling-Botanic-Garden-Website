import Link from "next/link";
import { requireUser } from "../../lib/auth";
import { getInquiryCounts } from "../../lib/inquiries";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const user = await requireUser();

  let counts = { total: 0, new: 0, read: 0, replied: 0, closed: 0 };
  let dbError = false;
  try {
    counts = await getInquiryCounts();
  } catch (error) {
    console.error("getInquiryCounts failed:", error.message);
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
    </AdminShell>
  );
}
