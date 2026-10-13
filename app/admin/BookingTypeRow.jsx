"use client";

import { useActionState } from "react";
import {
  saveBookingTypeAction,
  deleteBookingTypeAction,
  moveBookingTypeAction,
} from "./actions";

export default function BookingTypeRow({ type, index, count }) {
  const [state, formAction, pending] = useActionState(saveBookingTypeAction, {});

  return (
    <li className="admin-faq">
      <div className="admin-faq__head">
        <span className="admin-faq__index">
          Visit type {index + 1}
          {!type.active ? (
            <span className="admin-badge" style={{ marginLeft: 8 }}>
              Hidden
            </span>
          ) : null}
        </span>
        <div className="admin-faq__actions">
          <form action={moveBookingTypeAction}>
            <input type="hidden" name="id" value={type.id} />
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
          <form action={deleteBookingTypeAction}>
            <input type="hidden" name="id" value={type.id} />
            <button className="admin-btn admin-btn--danger" type="submit">
              Delete
            </button>
          </form>
        </div>
      </div>

      <form action={formAction} className="admin-faq__form">
        <input type="hidden" name="id" value={type.id} />

        <label className="admin-field">
          <span className="admin-field__label">Name</span>
          <input
            className="admin-field__input"
            name="name"
            defaultValue={type.name}
            aria-invalid={Boolean(state?.errors?.name)}
          />
          {state?.errors?.name ? (
            <span className="field__error">{state.errors.name}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Description</span>
          <input
            className="admin-field__input"
            name="description"
            defaultValue={type.description || ""}
            aria-invalid={Boolean(state?.errors?.description)}
          />
          {state?.errors?.description ? (
            <span className="field__error">{state.errors.description}</span>
          ) : null}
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
              defaultValue={type.min_guests}
              aria-invalid={Boolean(state?.errors?.min_guests)}
            />
            {state?.errors?.min_guests ? (
              <span className="field__error">{state.errors.min_guests}</span>
            ) : null}
          </label>

          <label className="admin-field">
            <span className="admin-field__label">Maximum guests</span>
            <input
              className="admin-field__input"
              name="max_guests"
              type="number"
              min="1"
              max="500"
              defaultValue={type.max_guests}
              aria-invalid={Boolean(state?.errors?.max_guests)}
            />
            {state?.errors?.max_guests ? (
              <span className="field__error">{state.errors.max_guests}</span>
            ) : null}
          </label>
        </div>

        <label className="admin-check">
          <input type="checkbox" name="active" defaultChecked={type.active} />
          <span>Active (shown on the public booking form)</span>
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
