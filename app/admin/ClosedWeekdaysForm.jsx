"use client";

import { useActionState } from "react";
import { saveClosedWeekdaysAction } from "./actions";

const DAYS = [
  { value: 0, label: "Sunday" },
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
];

export default function ClosedWeekdaysForm({ closedWeekdays = [] }) {
  const [state, formAction, pending] = useActionState(saveClosedWeekdaysAction, {});
  const closed = new Set(closedWeekdays);

  return (
    <form className="admin-panel" action={formAction}>
      {state?.message ? (
        <p
          className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <p className="admin-hint">
        Days the garden is closed. These are disabled in the public booking calendar.
      </p>

      <div className="admin-checks">
        {DAYS.map((day) => (
          <label className="admin-check" key={day.value}>
            <input
              type="checkbox"
              name="weekdays"
              value={day.value}
              defaultChecked={closed.has(day.value)}
            />
            <span>{day.label}</span>
          </label>
        ))}
      </div>

      <div className="admin-form-actions">
        <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save closed days"}
        </button>
        {state?.ok && state?.message ? (
          <span className="admin-saved" role="status">
            {state.message}
          </span>
        ) : null}
      </div>
    </form>
  );
}
