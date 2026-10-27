import Link from "next/link";
import { requireUser } from "../../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../../lib/species";
import AdminShell from "../../../AdminShell";
import MapPlantsTabs from "../../../MapPlantsTabs";
import StationForm from "../../../StationForm";

export const dynamic = "force-dynamic";

export default async function NewStationPage() {
  const user = await requireUser();

  let species = [];
  try {
    species = await listSpeciesAdmin();
  } catch (error) {
    console.error("listSpeciesAdmin failed:", error.message);
  }

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="stations" />

      <p className="admin-back">
        <Link className="admin-link" href="/admin/map/stations">
          ← Back to stations
        </Link>
      </p>

      <h1 className="admin-title">Add a station</h1>

      <StationForm speciesOptions={species} />
    </AdminShell>
  );
}
