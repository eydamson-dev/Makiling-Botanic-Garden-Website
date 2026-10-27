import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import { getSpecies, SPECIES_CATEGORIES } from "../../../../lib/species";
import { getSpeciesModelHotspots } from "../../../../lib/map2";
import AdminShell from "../../AdminShell";
import SpeciesForm from "../../SpeciesForm";

export const dynamic = "force-dynamic";

export default async function EditSpeciesPage({ params }) {
  const user = await requireUser();

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let species = null;
  let hotspots = [];
  try {
    species = await getSpecies(numericId);
    if (species) hotspots = await getSpeciesModelHotspots(numericId);
  } catch (error) {
    console.error("getSpecies failed:", error.message);
  }
  if (!species) notFound();

  return (
    <AdminShell user={user} active="species">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/species">
          ← Back to species
        </Link>
      </p>

      <h1 className="admin-title">Edit: {species.common_name}</h1>

      <SpeciesForm
        species={species}
        categories={SPECIES_CATEGORIES}
        hotspots={hotspots}
      />
    </AdminShell>
  );
}
