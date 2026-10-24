"use client";

import { useActionState } from "react";
import { saveSettingsAction } from "./actions";

const FIELDS = [
  { key: "contact_facebook", label: "Facebook Messenger", placeholder: "[Official MBG page]" },
  { key: "contact_email", label: "Email", placeholder: "[official email address]" },
  { key: "contact_phone", label: "Phone", placeholder: "[contact number]" },
  { key: "office_hours", label: "Office hours", placeholder: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays" },
  { key: "location", label: "Location", placeholder: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
  { key: "response_time", label: "Response time", placeholder: "[__] business days" },
  {
    key: "booking_url",
    label: "Booking form URL",
    placeholder: "https://forms.gle/… or https://…typeform.com/…",
  },
];

export default function SettingsForm({ settings }) {
  const [state, formAction, pending] = useActionState(saveSettingsAction, {});

  return (
    <form className="admin-panel" action={formAction}>
      <h2 className="admin-subtitle">Contact &amp; hours</h2>
      <p className="admin-hint">
        Contact &amp; hours appear on the public Inquiries page. The booking form URL
        powers every &ldquo;Book Now&rdquo; link and opens in a new tab. Changes appear
        immediately.
      </p>

      {state?.message ? (
        <p
          className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      {FIELDS.map((field) => (
        <label className="admin-field" key={field.key}>
          <span className="admin-field__label">{field.label}</span>
          <input
            className="admin-field__input"
            name={field.key}
            defaultValue={settings[field.key] ?? ""}
            placeholder={field.placeholder}
            aria-invalid={Boolean(state?.errors?.[field.key])}
          />
          {state?.errors?.[field.key] ? (
            <span className="field__error">{state.errors[field.key]}</span>
          ) : null}
        </label>
      ))}

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
