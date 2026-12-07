import Link from "next/link";
import { requireUser } from "../../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../../lib/species";
import {
  getNextPlaceNumber,
  listPlacePins,
  listSpeciesPlaces,
} from "../../../../../lib/map2";
import AdminShell from "../../../AdminShell";
import MapPlantsTabs from "../../../MapPlantsTabs";
import StationForm from "../../../StationForm";

export const dynamic = "force-dynamic";

export default async function NewStationPage() {
  const user = await requireUser();

  let species = [];
  let nextNumber = 1;
  let otherPins = [];
  let places = [];
  try {
    [species, nextNumber, otherPins, places] = await Promise.all([
      listSpeciesAdmin(),
      getNextPlaceNumber(),
      listPlacePins(),
      listSpeciesPlaces(),
    ]);
  } catch (error) {
    console.error("listSpeciesAdmin failed:", error.message);
  }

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

      <h1 className="admin-title">Add a place</h1>

      <StationForm
        speciesOptions={speciesOptions}
        nextNumber={nextNumber}
        otherPins={otherPins}
      />
    </AdminShell>
  );
}
