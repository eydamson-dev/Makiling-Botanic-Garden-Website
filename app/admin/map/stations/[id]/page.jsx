import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../../lib/species";
import {
  getMap2Station,
  getMap2StationSpecies,
  listPlacePins,
  listSpeciesPlaces,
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
  let otherPins = [];
  let places = [];
  try {
    [station, species, linked, otherPins, places] = await Promise.all([
      getMap2Station(numericId),
      listSpeciesAdmin(),
      getMap2StationSpecies(numericId),
      listPlacePins(numericId),
      listSpeciesPlaces(),
    ]);
  } catch (error) {
    console.error("getMap2Station failed:", error.message);
  }
  if (!station) notFound();

  // Which place each plant is at, so the picker can say it will be moved.
  const placeByPlant = new Map(places.map((row) => [row.species_id, row]));
  const speciesOptions = species.map((plant) => {
    const place = placeByPlant.get(plant.id);
    return {
      ...plant,
      place_id: place?.station_id ?? null,
      place_number: place?.number ?? null,
      place_title: place?.title ?? null,
    };
  });

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="stations" />

      <p className="admin-back">
        <Link className="admin-link" href="/admin/map/stations">
          ← Back to places
        </Link>
      </p>

      <h1 className="admin-title">
        Edit place #{station.number}: {station.title}
      </h1>

      <StationForm
        station={station}
        speciesOptions={speciesOptions}
        linkedSpeciesIds={linked.map((row) => row.id)}
        featuredSpeciesId={linked.find((row) => row.is_featured)?.id ?? null}
        otherPins={otherPins}
      />
    </AdminShell>
  );
}
