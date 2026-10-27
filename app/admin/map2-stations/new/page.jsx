import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import { listSpeciesAdmin } from "../../../../lib/species";
import AdminShell from "../../AdminShell";
import StationForm from "../../StationForm";

export const dynamic = "force-dynamic";

export default async function NewMap2StationPage() {
  const user = await requireUser();

  let species = [];
  try {
    species = await listSpeciesAdmin();
  } catch (error) {
    console.error("listSpeciesAdmin failed:", error.message);
  }

  return (
    <AdminShell user={user} active="map2">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/map2-stations">
          ← Back to Map2 stations
        </Link>
      </p>

      <h1 className="admin-title">Add a Map2 station</h1>

      <StationForm speciesOptions={species} />
    </AdminShell>
  );
}
