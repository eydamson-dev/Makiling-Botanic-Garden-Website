"use client";

import { useActionState, useEffect, useRef } from "react";
import { addBlockedDateAction, deleteBlockedDateAction } from "./actions";

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const formatDate = (value) => {
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function BlockedDateManager({ blockedDates = [] }) {
  const [state, formAction, pending] = useActionState(addBlockedDateAction, {});
  const formRef = useRef(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <>
      {blockedDates.length === 0 ? (
        <p className="admin-empty">No blocked dates.</p>
      ) : (
        <ul className="admin-species">
          {blockedDates.map((item) => (
            <li className="admin-species-row" key={item.id}>
              <div className="admin-species-row__body">
                <div className="admin-species-row__top">
                  <span className="admin-species-row__name">
                    {formatDate(item.date)}
                  </span>
                </div>
                <p className="admin-species-row__meta">
                  {item.note || WEEKDAY_NAMES[new Date(item.date).getDay()]}
                </p>
              </div>
              <div className="admin-species-row__actions">
                <form action={deleteBlockedDateAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <button className="admin-btn admin-btn--danger" type="submit">
                    Remove
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form className="admin-panel admin-faq-add" action={formAction} ref={formRef}>
        <h2 className="admin-subtitle">Block a date</h2>

        {state?.message ? (
          <p
            className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
            role="status"
          >
            {state.message}
          </p>
        ) : null}

        <div className="admin-form-grid">
          <label className="admin-field">
            <span className="admin-field__label">Date</span>
            <input className="admin-field__input" name="date" type="date" />
          </label>
          <label className="admin-field">
            <span className="admin-field__label">Note (optional)</span>
            <input
              className="admin-field__input"
              name="note"
              placeholder="e.g. Public holiday"
            />
          </label>
        </div>

        <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
          {pending ? "Adding…" : "Block date"}
        </button>
      </form>
    </>
  );
}
