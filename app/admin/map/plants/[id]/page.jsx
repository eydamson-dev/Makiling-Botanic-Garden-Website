import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../../lib/auth";
import {
  getSpecies,
  getSpeciesPhotos,
  SPECIES_CATEGORIES,
} from "../../../../../lib/species";
import {
  getSpeciesModelHotspots,
  getSpeciesPlaceId,
  listMap2StationsAdmin,
} from "../../../../../lib/map2";
import AdminShell from "../../../AdminShell";
import MapPlantsTabs from "../../../MapPlantsTabs";
import SpeciesForm from "../../../SpeciesForm";

export const dynamic = "force-dynamic";

export default async function EditPlantPage({ params }) {
  const user = await requireUser();

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let species = null;
  let stations = [];
  let hotspots = [];
  let photos = [];
  let linkedStationIds = [];
  try {
    [species, stations] = await Promise.all([
      getSpecies(numericId),
      listMap2StationsAdmin(),
    ]);
    if (species) {
      let placeId;
      [hotspots, placeId, photos] = await Promise.all([
        getSpeciesModelHotspots(numericId),
        getSpeciesPlaceId(numericId),
        getSpeciesPhotos(numericId),
      ]);
      // R1: one place per plant (T4 turns the picker into a single select).
      linkedStationIds = placeId == null ? [] : [placeId];
    }
  } catch (error) {
    console.error("getSpecies failed:", error.message);
  }
  if (!species) notFound();

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="plants" />

      <p className="admin-back">
        <Link className="admin-link" href="/admin/map/plants">
          ← Back to plants
        </Link>
      </p>

      <h1 className="admin-title">Edit: {species.common_name}</h1>

      <SpeciesForm
        species={species}
        categories={SPECIES_CATEGORIES}
        hotspots={hotspots}
        stations={stations}
        linkedStationIds={linkedStationIds}
        photos={photos.map(({ path, alt }) => ({ path, alt: alt || "" }))}
      />
    </AdminShell>
  );
}
