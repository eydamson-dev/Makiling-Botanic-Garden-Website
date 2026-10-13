import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import { getRental, RENTAL_CATEGORIES } from "../../../../lib/rentals";
import AdminShell from "../../AdminShell";
import RentalForm from "../../RentalForm";

export const dynamic = "force-dynamic";

export default async function EditRentalPage({ params }) {
  const user = await requireUser();

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let rental = null;
  try {
    rental = await getRental(numericId);
  } catch (error) {
    console.error("getRental failed:", error.message);
  }
  if (!rental) notFound();

  return (
    <AdminShell user={user} active="rentals">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/rentals">
          ← Back to rentals
        </Link>
      </p>

      <h1 className="admin-title">Edit: {rental.title}</h1>

      <RentalForm rental={rental} categories={RENTAL_CATEGORIES} />
    </AdminShell>
  );
}
