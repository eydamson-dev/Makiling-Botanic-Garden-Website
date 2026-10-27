import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import { listMap2StationsAdmin } from "../../../lib/map2";
import AdminShell from "../AdminShell";
import StationRow from "../StationRow";

export const dynamic = "force-dynamic";

export default async function AdminMap2StationsPage() {
  const user = await requireUser();

  let stations = [];
  let dbError = false;
  try {
    stations = await listMap2StationsAdmin();
  } catch (error) {
    console.error("listMap2StationsAdmin failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="map2">
      <div className="admin-head">
        <h1 className="admin-title">Map2 Stations</h1>
        <p className="admin-count">
          {stations.length} station{stations.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Stations appear on the <code>/map2</code> map. Place pins visually, link
        species, and attach 3D models. Changes appear immediately.
      </p>

      <p className="admin-lead">
        <Link
          className="admin-btn admin-btn--primary"
          href="/admin/map2-stations/new"
        >
          Add a station
        </Link>
      </p>

      {stations.length === 0 ? (
        <p className="admin-empty">No Map2 stations yet.</p>
      ) : (
        <ul className="admin-species">
          {stations.map((station, index) => (
            <StationRow
              key={station.id}
              station={station}
              index={index}
              count={stations.length}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
