import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import { listPlacesAdmin } from "../../../lib/nearby";
import AdminShell from "../AdminShell";
import PlaceRow from "../PlaceRow";

export const dynamic = "force-dynamic";

export default async function AdminNearbyPage() {
  const user = await requireUser();

  let places = [];
  let dbError = false;
  try {
    places = await listPlacesAdmin();
  } catch (error) {
    console.error("listPlacesAdmin failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="nearby">
      <div className="admin-head">
        <h1 className="admin-title">Nearby places</h1>
        <p className="admin-count">
          {places.length} place{places.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Shown on the public Nearby page. Reorder, edit, publish, or hide places.
        Changes appear immediately, with no redeploy.
      </p>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--primary" href="/admin/nearby/new">
          Add a place
        </Link>
      </p>

      {places.length === 0 ? (
        <p className="admin-empty">No places yet.</p>
      ) : (
        <ul className="admin-species">
          {places.map((place, index) => (
            <PlaceRow
              key={place.id}
              place={place}
              index={index}
              count={places.length}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
