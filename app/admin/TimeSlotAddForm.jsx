"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveTimeSlotAction } from "./actions";

export default function TimeSlotAddForm() {
  const [state, formAction, pending] = useActionState(saveTimeSlotAction, {});
  const formRef = useRef(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form className="admin-panel admin-faq-add" action={formAction} ref={formRef}>
      <h2 className="admin-subtitle">Add a time slot</h2>

      {state?.message ? (
        <p
          className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <label className="admin-field">
        <span className="admin-field__label">Label</span>
        <input className="admin-field__input" name="label" placeholder="e.g. 3:00 PM" />
      </label>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add time slot"}
      </button>
    </form>
  );
}
