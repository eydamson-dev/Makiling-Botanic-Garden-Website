import Link from "next/link";
import { requireUser } from "../../../lib/auth";
import { listSpeciesAdmin } from "../../../lib/species";
import AdminShell from "../AdminShell";
import SpeciesRow from "../SpeciesRow";

export const dynamic = "force-dynamic";

export default async function AdminSpeciesPage() {
  const user = await requireUser();

  let species = [];
  let dbError = false;
  try {
    species = await listSpeciesAdmin();
  } catch (error) {
    console.error("listSpeciesAdmin failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="species">
      <div className="admin-head">
        <h1 className="admin-title">Species &amp; Plants</h1>
        <p className="admin-count">
          {species.length} plant{species.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Shown on the public Species page. Reorder, edit, publish, or hide plants.
        Changes appear immediately, with no redeploy.
      </p>

      <p className="admin-lead">
        <Link className="admin-btn admin-btn--primary" href="/admin/species/new">
          Add a species
        </Link>
      </p>

      {species.length === 0 ? (
        <p className="admin-empty">No species yet.</p>
      ) : (
        <ul className="admin-species">
          {species.map((plant, index) => (
            <SpeciesRow
              key={plant.id}
              species={plant}
              index={index}
              count={species.length}
            />
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
