import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import { getPlace, PLACE_CATEGORIES } from "../../../../lib/nearby";
import AdminShell from "../../AdminShell";
import PlaceForm from "../../PlaceForm";

export const dynamic = "force-dynamic";

export default async function EditPlacePage({ params }) {
  const user = await requireUser();

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let place = null;
  try {
    place = await getPlace(numericId);
  } catch (error) {
    console.error("getPlace failed:", error.message);
  }
  if (!place) notFound();

  return (
    <AdminShell user={user} active="nearby">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/nearby">
          ← Back to nearby places
        </Link>
      </p>

      <h1 className="admin-title">Edit: {place.title}</h1>

      <PlaceForm place={place} categories={PLACE_CATEGORIES} />
    </AdminShell>
  );
}
