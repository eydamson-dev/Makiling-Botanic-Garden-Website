"use client";

import { useActionState } from "react";
import { saveFaqAction, deleteFaqAction, moveFaqAction } from "./actions";

export default function FaqRow({ faq, index, count }) {
  const [state, formAction, pending] = useActionState(saveFaqAction, {});

  return (
    <li className="admin-faq">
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
              disabled={index === count - 1}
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

      <form action={formAction} className="admin-faq__form">
        <input type="hidden" name="id" value={faq.id} />
        <label className="admin-field">
          <span className="admin-field__label">Question</span>
          <input className="admin-field__input" name="question" defaultValue={faq.question} />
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
        <div className="admin-faq__save">
          <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save"}
          </button>
          {state?.message ? (
            <span
              className={state.ok ? "admin-saved" : "field__error"}
              role="status"
            >
              {state.message}
            </span>
          ) : null}
        </div>
      </form>
    </li>
  );
}
