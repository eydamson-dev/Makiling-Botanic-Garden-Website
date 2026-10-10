import { requireUser } from "../../../lib/auth";
import { getSiteSettings } from "../../../lib/content";
import AdminShell from "../AdminShell";
import SettingsForm from "../SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const user = await requireUser();
  const settings = await getSiteSettings();

  return (
    <AdminShell user={user} active="settings">
      <h1 className="admin-title">Contact &amp; hours</h1>
      <SettingsForm settings={settings} />
    </AdminShell>
  );
}
