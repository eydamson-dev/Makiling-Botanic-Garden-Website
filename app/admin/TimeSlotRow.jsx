"use client";

import { useActionState } from "react";
import {
  saveTimeSlotAction,
  deleteTimeSlotAction,
  moveTimeSlotAction,
} from "./actions";

export default function TimeSlotRow({ slot, index, count }) {
  const [state, formAction, pending] = useActionState(saveTimeSlotAction, {});

  return (
    <li className="admin-faq">
      <div className="admin-faq__head">
        <span className="admin-faq__index">
          Time {index + 1}
          {!slot.active ? (
            <span className="admin-badge" style={{ marginLeft: 8 }}>
              Hidden
            </span>
          ) : null}
        </span>
        <div className="admin-faq__actions">
          <form action={moveTimeSlotAction}>
            <input type="hidden" name="id" value={slot.id} />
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
          <form action={deleteTimeSlotAction}>
            <input type="hidden" name="id" value={slot.id} />
            <button className="admin-btn admin-btn--danger" type="submit">
              Delete
            </button>
          </form>
        </div>
      </div>

      <form action={formAction} className="admin-faq__form">
        <input type="hidden" name="id" value={slot.id} />
        <label className="admin-field">
          <span className="admin-field__label">Label</span>
          <input className="admin-field__input" name="label" defaultValue={slot.label} />
        </label>
        <label className="admin-check">
          <input type="checkbox" name="active" defaultChecked={slot.active} />
          <span>Active</span>
        </label>
        <div className="admin-faq__save">
          <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save"}
          </button>
          {state?.message ? (
            <span className={state.ok ? "admin-saved" : "field__error"} role="status">
              {state.message}
            </span>
          ) : null}
        </div>
      </form>
    </li>
  );
}
