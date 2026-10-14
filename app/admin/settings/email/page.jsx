import { requireUser } from "../../../../lib/auth";
import { getMailSettingsForm } from "../../../../lib/mail-settings";
import AdminShell from "../../AdminShell";
import EmailSettingsForm from "../../EmailSettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminEmailSettingsPage() {
  const user = await requireUser();
  const settings = await getMailSettingsForm();

  return (
    <AdminShell user={user} active="email">
      <h1 className="admin-title">Email notifications</h1>
      <p className="admin-hint">
        Booking notifications are sent through your own mailbox (SMTP). Edits
        here take effect immediately — no redeploy.
      </p>
      <EmailSettingsForm settings={settings} />
    </AdminShell>
  );
}
