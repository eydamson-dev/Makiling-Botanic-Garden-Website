import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import { PLACE_CATEGORIES } from "../../../../lib/nearby";
import AdminShell from "../../AdminShell";
import PlaceForm from "../../PlaceForm";

export const dynamic = "force-dynamic";

export default async function NewPlacePage() {
  const user = await requireUser();

  return (
    <AdminShell user={user} active="nearby">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/nearby">
          ← Back to nearby places
        </Link>
      </p>

      <h1 className="admin-title">Add a place</h1>

      <PlaceForm categories={PLACE_CATEGORIES} />
    </AdminShell>
  );
}
