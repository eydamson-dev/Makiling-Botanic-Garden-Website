import Link from "next/link";
import { requireUser } from "../../../../../lib/auth";
import { SPECIES_CATEGORIES } from "../../../../../lib/species";
import { listMap2StationsAdmin } from "../../../../../lib/map2";
import AdminShell from "../../../AdminShell";
import MapPlantsTabs from "../../../MapPlantsTabs";
import SpeciesForm from "../../../SpeciesForm";

export const dynamic = "force-dynamic";

export default async function NewPlantPage() {
  const user = await requireUser();

  let stations = [];
  try {
    stations = await listMap2StationsAdmin();
  } catch (error) {
    console.error("listMap2StationsAdmin failed:", error.message);
  }

  return (
    <AdminShell user={user} active="map">
      <MapPlantsTabs active="plants" />

      <p className="admin-back">
        <Link className="admin-link" href="/admin/map/plants">
          ← Back to plants
        </Link>
      </p>

      <h1 className="admin-title">Add a plant</h1>

      <SpeciesForm categories={SPECIES_CATEGORIES} stations={stations} />
    </AdminShell>
  );
}
