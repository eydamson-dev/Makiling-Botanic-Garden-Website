"use client";

import { useActionState, useEffect, useRef } from "react";
import { saveBookingTypeAction } from "./actions";

export default function BookingTypeAddForm() {
  const [state, formAction, pending] = useActionState(saveBookingTypeAction, {});
  const formRef = useRef(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form className="admin-panel admin-faq-add" action={formAction} ref={formRef}>
      <h2 className="admin-subtitle">Add a visit type</h2>

      {state?.message ? (
        <p
          className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <label className="admin-field">
        <span className="admin-field__label">Name</span>
        <input className="admin-field__input" name="name" placeholder="e.g. Birdwatching Walk" />
      </label>
      <label className="admin-field">
        <span className="admin-field__label">Description</span>
        <input
          className="admin-field__input"
          name="description"
          placeholder="A short line shown under the name."
        />
      </label>
      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Minimum guests</span>
          <input
            className="admin-field__input"
            name="min_guests"
            type="number"
            min="1"
            max="500"
            defaultValue={1}
          />
        </label>
        <label className="admin-field">
          <span className="admin-field__label">Maximum guests</span>
          <input
            className="admin-field__input"
            name="max_guests"
            type="number"
            min="1"
            max="500"
            defaultValue={50}
          />
        </label>
      </div>
      <label className="admin-check">
        <input type="checkbox" name="active" defaultChecked />
        <span>Active (shown on the public booking form)</span>
      </label>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add visit type"}
      </button>
    </form>
  );
}
