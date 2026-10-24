"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveFaqAction } from "./actions";
import { SaveToast } from "./AdminToast";

export default function FaqAddForm() {
  const [state, formAction, pending] = useActionState(saveFaqAction, {});
  const formRef = useRef(null);

  // Clear the fields after a successful add.
  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form className="admin-panel admin-faq-add" action={formAction} ref={formRef}>
      <h2 className="admin-subtitle">Add a question</h2>

      <SaveToast state={state} />

      <label className="admin-field">
        <span className="admin-field__label">Question</span>
        <input className="admin-field__input" name="question" placeholder="e.g. Is parking available?" />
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

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add FAQ"}
      </button>
    </form>
  );
}
