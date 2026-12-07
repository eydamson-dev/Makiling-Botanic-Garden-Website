import Link from "next/link";
import { requireUser } from "../../lib/auth";
import { getSpeciesCounts } from "../../lib/species";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const user = await requireUser();

  let species = { total: 0, published: 0, hidden: 0 };
  let dbError = false;
  try {
    species = await getSpeciesCounts();
  } catch (error) {
    console.error("dashboard counts failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="dashboard">
      <h1 className="admin-title">Dashboard</h1>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <h2 className="admin-subtitle">Species &amp; Plants</h2>
      <section className="admin-cards" aria-label="Species counts">
        <Link className="admin-stat admin-stat--link" href="/admin/map/plants">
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
        <Link className="admin-btn admin-btn--secondary" href="/admin/map">
          Manage map &amp; plants
        </Link>
      </p>
    </AdminShell>
  );
}
