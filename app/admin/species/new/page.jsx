import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import { SPECIES_CATEGORIES } from "../../../../lib/species";
import AdminShell from "../../AdminShell";
import SpeciesForm from "../../SpeciesForm";

export const dynamic = "force-dynamic";

export default async function NewSpeciesPage() {
  const user = await requireUser();

  return (
    <AdminShell user={user} active="species">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/species">
          ← Back to species
        </Link>
      </p>

      <h1 className="admin-title">Add a species</h1>

      <SpeciesForm categories={SPECIES_CATEGORIES} />
    </AdminShell>
  );
}
