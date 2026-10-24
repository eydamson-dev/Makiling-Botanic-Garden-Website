"use client";

import { useActionState } from "react";
import { updateInquiryAction } from "./actions";
import { SaveToast } from "./AdminToast";

// The status/note panel of an inquiry. `statusOptions` is passed in from the
// (server) page so this client component never imports the database module.
export default function InquiryUpdateForm({ inquiry, statusOptions }) {
  const [state, formAction, pending] = useActionState(updateInquiryAction, {});

  return (
    <form action={formAction} className="admin-panel">
      <input type="hidden" name="id" value={inquiry.id} />
      <h2 className="admin-subtitle">Update</h2>

      <SaveToast state={state} />

      <label className="admin-field">
        <span className="admin-field__label">Status</span>
        <select
          className="admin-field__input"
          name="status"
          defaultValue={inquiry.status}
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="admin-field">
        <span className="admin-field__label">Internal note</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="note"
          rows={4}
          defaultValue={inquiry.note || ""}
          placeholder="Notes visible only to staff"
        />
      </label>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
