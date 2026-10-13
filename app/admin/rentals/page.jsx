import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import { listRentalsAdmin } from "../../../lib/rentals";
import AdminShell from "../AdminShell";
import RentalRow from "../RentalRow";

export const dynamic = "force-dynamic";

export default async function AdminRentalsPage() {
  const user = await requireUser();

  let rentals = [];
  let dbError = false;
  try {
    rentals = await listRentalsAdmin();
  } catch (error) {
    console.error("listRentalsAdmin failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="rentals">
      <div className="admin-head">
        <h1 className="admin-title">Rentals</h1>
        <p className="admin-count">
          {rentals.length} rental{rentals.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Shown on the public Rentals page. Reorder, edit, publish, or hide rentals.
        Changes appear immediately, with no redeploy.
      </p>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--primary" href="/admin/rentals/new">
          Add a rental
        </Link>
      </p>

      {rentals.length === 0 ? (
        <p className="admin-empty">No rentals yet.</p>
      ) : (
        <ul className="admin-species">
          {rentals.map((rental, index) => (
            <RentalRow
              key={rental.id}
              rental={rental}
              index={index}
              count={rentals.length}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
