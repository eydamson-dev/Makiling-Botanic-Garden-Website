import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../lib/species";
import { getSpeciesStationLinks } from "../../../../lib/map2";
import AdminShell from "../../AdminShell";
import MapPlantsTabs from "../../MapPlantsTabs";
import PlantCard from "../../PlantCard";

export const dynamic = "force-dynamic";

export default async function AdminPlantsPage() {
  const user = await requireUser();

  let plants = [];
  let links = [];
  let dbError = false;
  try {
    [plants, links] = await Promise.all([
      listSpeciesAdmin(),
      getSpeciesStationLinks(),
    ]);
  } catch (error) {
    console.error("listSpeciesAdmin failed:", error.message);
    dbError = true;
  }

  const stationsByPlant = new Map();
  for (const link of links) {
    const list = stationsByPlant.get(link.species_id) || [];
    list.push(link);
    stationsByPlant.set(link.species_id, list);
  }

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="plants" />

      <div className="admin-head">
        <div>
          <h1 className="admin-title">Plants</h1>
          <p className="admin-head__subtitle">
            Species, 3D models and where they grow.
          </p>
        </div>
        <p className="admin-count">
          {plants.length} plant{plants.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Every published plant appears on the public Species page. Give a plant a
        place to show it on the map and list it under that area.
      </p>

      <p className="admin-lead">
        <Link
          className="admin-btn admin-btn--primary"
          href="/admin/map/plants/new"
        >
          Add a plant
        </Link>
      </p>

      {plants.length === 0 ? (
        <p className="admin-empty">No plants yet.</p>
      ) : (
        <ul className="admin-card-grid">
          {plants.map((plant, index) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              stations={stationsByPlant.get(plant.id) || []}
              index={index}
              count={plants.length}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
