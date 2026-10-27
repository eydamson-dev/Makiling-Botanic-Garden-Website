import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../../lib/species";
import {
  getMap2Station,
  getMap2StationSpecies,
} from "../../../../../lib/map2";
import AdminShell from "../../../AdminShell";
import MapPlantsTabs from "../../../MapPlantsTabs";
import StationForm from "../../../StationForm";

export const dynamic = "force-dynamic";

export default async function EditStationPage({ params }) {
  const user = await requireUser();

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let station = null;
  let species = [];
  let linked = [];
  try {
    [station, species, linked] = await Promise.all([
      getMap2Station(numericId),
      listSpeciesAdmin(),
      getMap2StationSpecies(numericId),
    ]);
  } catch (error) {
    console.error("getMap2Station failed:", error.message);
  }
  if (!station) notFound();

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="stations" />

      <p className="admin-back">
        <Link className="admin-link" href="/admin/map/stations">
          ← Back to stations
        </Link>
      </p>

      <h1 className="admin-title">Edit station: {station.title}</h1>

      <StationForm
        station={station}
        speciesOptions={species}
        linkedSpeciesIds={linked.map((row) => row.id)}
      />
    </AdminShell>
  );
}
