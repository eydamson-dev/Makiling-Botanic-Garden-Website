import { requireUser } from "../../../lib/auth";
import { listFaqs } from "../../../lib/content";
import { saveFaqAction, deleteFaqAction, moveFaqAction } from "../actions";
import AdminShell from "../AdminShell";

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
          <li className="admin-faq" key={faq.id}>
            <div className="admin-faq__head">
              <span className="admin-faq__index">Question {index + 1}</span>
              <div className="admin-faq__actions">
                <form action={moveFaqAction}>
                  <input type="hidden" name="id" value={faq.id} />
                  <button
                    className="admin-btn admin-btn--icon"
                    type="submit"
                    name="direction"
                    value="up"
                    disabled={index === 0}
                    aria-label="Move up"
                  >
                    ↑
                  </button>
                  <button
                    className="admin-btn admin-btn--icon"
                    type="submit"
                    name="direction"
                    value="down"
                    disabled={index === faqs.length - 1}
                    aria-label="Move down"
                  >
                    ↓
                  </button>
                </form>
                <form action={deleteFaqAction}>
                  <input type="hidden" name="id" value={faq.id} />
                  <button className="admin-btn admin-btn--danger" type="submit">
                    Delete
                  </button>
                </form>
              </div>
            </div>

            <form action={saveFaqAction} className="admin-faq__form">
              <input type="hidden" name="id" value={faq.id} />
              <label className="admin-field">
                <span className="admin-field__label">Question</span>
                <input
                  className="admin-field__input"
                  name="question"
                  defaultValue={faq.question}
                />
              </label>
              <label className="admin-field">
                <span className="admin-field__label">Answer</span>
                <textarea
                  className="admin-field__input admin-field__input--area"
                  name="answer"
                  rows={3}
                  defaultValue={faq.answer}
                />
              </label>
              <button className="admin-btn admin-btn--primary" type="submit">
                Save
              </button>
            </form>
          </li>
        ))}
      </ul>

      <form className="admin-panel admin-faq-add" action={saveFaqAction}>
        <h2 className="admin-subtitle">Add a question</h2>
        <label className="admin-field">
          <span className="admin-field__label">Question</span>
          <input
            className="admin-field__input"
            name="question"
            placeholder="e.g. Is parking available?"
          />
        </label>
        <label className="admin-field">
          <span className="admin-field__label">Answer</span>
          <textarea
            className="admin-field__input admin-field__input--area"
            name="answer"
            rows={3}
            placeholder="The answer shown to visitors."
          />
        </label>
        <button className="admin-btn admin-btn--primary" type="submit">
          Add FAQ
        </button>
      </form>
    </AdminShell>
  );
}
