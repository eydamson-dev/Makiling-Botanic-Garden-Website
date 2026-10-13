import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import { RENTAL_CATEGORIES } from "../../../../lib/rentals";
import AdminShell from "../../AdminShell";
import RentalForm from "../../RentalForm";

export const dynamic = "force-dynamic";

export default async function NewRentalPage() {
  const user = await requireUser();

  return (
    <AdminShell user={user} active="rentals">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/rentals">
          ← Back to rentals
        </Link>
      </p>

      <h1 className="admin-title">Add a rental</h1>

      <RentalForm categories={RENTAL_CATEGORIES} />
    </AdminShell>
  );
}
