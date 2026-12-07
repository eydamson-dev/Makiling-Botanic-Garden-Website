"use client";

import { useActionState } from "react";
import { saveSettingsAction } from "./actions";
import { SaveToast } from "./AdminToast";

const CONTACT_FIELDS = [
  { key: "contact_facebook", label: "Facebook Messenger", placeholder: "https://web.facebook.com/makilingbotanicgardens" },
  { key: "contact_email", label: "Email", placeholder: "mcme.uplb@up.edu.ph" },
  { key: "contact_phone", label: "Phone", placeholder: "09399845991- Viber calls only" },
  { key: "office_hours", label: "Office hours", placeholder: "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays" },
  { key: "location", label: "Location", placeholder: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
  {
    key: "booking_url",
    label: "Booking form URL",
    placeholder: "https://forms.gle/… or https://…typeform.com/…",
  },
];

// docs/analytics/A1-foundation-consent.md (S1). Instructions checked against Google
// Analytics' help pages on 2026-12-07; report set-up (A3) on 2026-12-08.
const ANALYTICS_FIELDS = [
  { key: "ga_measurement_id", label: "Google Analytics Measurement ID", placeholder: "G-XXXXXXXXXX" },
];

function Field({ field, settings, state }) {
  return (
    <label className="admin-field">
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
  );
}

export default function SettingsForm({ settings }) {
  const [state, formAction, pending] = useActionState(saveSettingsAction, {});

  return (
    <form className="admin-panel" action={formAction}>
      <h2 className="admin-subtitle">Contact &amp; hours</h2>
      <p className="admin-hint">
        Contact &amp; hours appear on the public FAQ page, where a full https://
        address and an email address become links. The booking form URL
        powers every &ldquo;Book Now&rdquo; link and opens in a new tab. Changes appear
        immediately.
      </p>

      <SaveToast state={state} />

      {CONTACT_FIELDS.map((field) => (
        <Field key={field.key} field={field} settings={settings} state={state} />
      ))}

      <h2 className="admin-subtitle admin-subtitle--spaced">Analytics</h2>
      <p className="admin-hint">
        Tracking starts only after a visitor accepts the cookie banner. Leave it blank to
        switch it off.
      </p>

      {ANALYTICS_FIELDS.map((field) => (
        <Field key={field.key} field={field} settings={settings} state={state} />
      ))}

      <details className="admin-help">
        <summary>How to get this ID</summary>

        <h3>Google Analytics</h3>
        <ol>
          <li>
            Go to analytics.google.com and sign in with the Google account that should own the
            data (an MBG account, not a personal one).
          </li>
          <li>
            Click <strong>Admin</strong> (the gear icon), then <strong>Create</strong> →{" "}
            <strong>Property</strong>. Name: Makiling Botanic Gardens; time zone: Philippines;
            currency: Philippine Peso. Click <strong>Next</strong>, answer the questions about
            the business, then <strong>Create</strong>.
          </li>
          <li>
            In <strong>Admin</strong>, under <strong>Data collection and modification</strong>,
            click <strong>Data streams</strong> → <strong>Add stream</strong> →{" "}
            <strong>Web</strong>. Website URL: makilingbotanicgardens.com; stream name: Website.
            Leave <strong>Enhanced measurement</strong> on and click{" "}
            <strong>Create stream</strong>.
          </li>
          <li>
            In <strong>Stream details</strong>, copy the <strong>Measurement ID</strong> (it
            starts with G-) and paste it into &ldquo;Google Analytics Measurement ID&rdquo; above.
          </li>
          <li>
            Required, because the privacy notice promises it: <strong>Admin</strong> →{" "}
            <strong>Data settings</strong> →{" "}
            <strong>Data retention</strong>: set <strong>Event data retention</strong> to 14
            months and Save. Under <strong>Data collection and modification</strong> →{" "}
            <strong>Data collection</strong>, leave &ldquo;Enable Google signals data
            collection&rdquo; switched off.
          </li>
          <li>
            In the stream&rsquo;s <strong>Enhanced measurement</strong>, click the gear icon,
            open the advanced settings under <strong>Page views</strong> and leave page changes
            based on browser history events switched on. The map and species pages need it.
          </li>
        </ol>

        <h3>Reports: custom dimensions and key events</h3>
        <p>
          The website sends details with its events, such as which plant or place was opened.
          Reports show them only after you register them once in each property. They appear in
          reports 24&ndash;48 hours later and only for data sent after you register them.
        </p>
        <ol>
          <li>
            In <strong>Admin</strong>, under <strong>Data display</strong>, click{" "}
            <strong>Custom definitions</strong> → <strong>Create custom dimension</strong>. For
            each line below, enter the dimension name, choose scope <strong>Event</strong>, type
            the event parameter exactly as written, and click <strong>Save</strong>.
          </li>
          <li>
            In <strong>Admin</strong>, under <strong>Data display</strong>, click{" "}
            <strong>Events</strong> → <strong>Create event</strong>. Enter{" "}
            <code>book_now_click</code>, switch on <strong>Mark as key event</strong>, choose{" "}
            <strong>Don&rsquo;t set a default key event value</strong>, choose{" "}
            <strong>Create with code</strong> and click <strong>Create</strong>. Repeat for <code>plant_view</code> and{" "}
            <code>contact_click</code>.
          </li>
        </ol>
        <ul>
          <li>Booking destination: <code>destination</code></li>
          <li>Place number: <code>place_number</code></li>
          <li>Place name: <code>place_name</code></li>
          <li>Plant ID: <code>plant_id</code></li>
          <li>Plant name: <code>plant_name</code></li>
          <li>Plant view source: <code>source</code></li>
          <li>Model surface: <code>surface</code></li>
          <li>Map 3D reason: <code>reason</code></li>
          <li>Species area: <code>area</code></li>
          <li>Species sort: <code>sort</code></li>
          <li>FAQ question: <code>question</code></li>
          <li>Contact method: <code>method</code></li>
        </ul>

        <h3>Moving to a new account</h3>
        <p>
          To move to another account (for example MBG&rsquo;s own), create the property as above
          under that account, repeat the report set-up above, replace the ID here and click Save.
          The website switches at once. Data already collected stays in the old property and is
          not moved; visitors keep the choice they made on the banner.
        </p>
      </details>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
