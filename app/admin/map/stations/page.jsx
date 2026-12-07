import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import {
  listMap2StationsAdmin,
  getStationSpeciesLinks,
} from "../../../../lib/map2";
import AdminShell from "../../AdminShell";
import MapPlantsTabs from "../../MapPlantsTabs";
import StationCard from "../../StationCard";

export const dynamic = "force-dynamic";

export default async function AdminStationsPage() {
  const user = await requireUser();

  let stations = [];
  let links = [];
  let dbError = false;
  try {
    [stations, links] = await Promise.all([
      listMap2StationsAdmin(),
      getStationSpeciesLinks(),
    ]);
  } catch (error) {
    console.error("listMap2StationsAdmin failed:", error.message);
    dbError = true;
  }

  const plantsByStation = new Map();
  for (const link of links) {
    const list = plantsByStation.get(link.station_id) || [];
    list.push(link);
    plantsByStation.set(link.station_id, list);
  }

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="stations" />

      <div className="admin-head">
        <div>
          <h1 className="admin-title">Places</h1>
          <p className="admin-head__subtitle">
            Numbered places on the garden map.
          </p>
        </div>
        <p className="admin-count">
          {stations.length} place{stations.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Places appear as numbered markers on the <code>/map</code> map and as
        areas on the Species page. Each number is used once. Changes appear
        immediately.
      </p>

      <p className="admin-lead">
        <Link
          className="admin-btn admin-btn--primary"
          href="/admin/map/stations/new"
        >
          Add a place
        </Link>
      </p>

      {stations.length === 0 ? (
        <p className="admin-empty">No places yet.</p>
      ) : (
        <ul className="admin-card-grid">
          {stations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              plants={plantsByStation.get(station.id) || []}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
