import { requireUser } from "../../../lib/auth";
import { listFaqs } from "../../../lib/content";
import AdminShell from "../AdminShell";
import FaqRow from "../FaqRow";
import FaqAddForm from "../FaqAddForm";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const user = await requireUser();

  let faqs = [];
  let dbError = false;
  try {
    faqs = await listFaqs();
  } catch (error) {
    console.error("listFaqs failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="faqs">
      <div className="admin-head">
        <h1 className="admin-title">FAQs</h1>
        <p className="admin-count">
          {faqs.length} question{faqs.length === 1 ? "" : "s"}
        </p>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        Shown in the FAQ accordion on the public Inquiries page. Changes appear
        immediately.
      </p>

      <ul className="admin-faqs">
        {faqs.map((faq, index) => (
          <FaqRow key={faq.id} faq={faq} index={index} count={faqs.length} />
        ))}
      </ul>

      <FaqAddForm />
    </AdminShell>
  );
}
