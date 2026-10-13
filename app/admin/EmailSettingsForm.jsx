"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { saveMailSettingsAction, sendTestEmailAction } from "./actions";

function TextField({ name, label, hint, value, placeholder, error, type = "text" }) {
  return (
    <label className="admin-field">
      <span className="admin-field__label">{label}</span>
      <input
        className="admin-field__input"
        type={type}
        name={name}
        defaultValue={value ?? ""}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        autoComplete="off"
      />
      {hint ? <span className="admin-field__hint">{hint}</span> : null}
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
}

function Toggle({ name, label, checked, hint }) {
  return (
    <label className="admin-check">
      <input type="checkbox" name={name} defaultChecked={checked} />
      <span>
        {label}
        {hint ? <span className="admin-check__hint">{hint}</span> : null}
      </span>
    </label>
  );
}

export default function EmailSettingsForm({ settings }) {
  const [state, formAction, pending] = useActionState(saveMailSettingsAction, {});
  const [test, setTest] = useState(null);
  const [testing, startTest] = useTransition();
  const formRef = useRef(null);

  const errors = state?.errors ?? {};

  function runTest() {
    const form = formRef.current;
    if (!form) return;
    // Test exactly what is in the form (blank fields fall back to what is
    // stored on the server), so a configuration can be checked before saving.
    const values = Object.fromEntries(new FormData(form));
    setTest(null);
    startTest(async () => {
      try {
        setTest(await sendTestEmailAction(values));
      } catch (error) {
        setTest({ ok: false, message: error?.message || "Could not run the test." });
      }
    });
  }

  const sourceMessage =
    settings.activeSource === "database"
      ? null
      : settings.activeSource === "env"
        ? "No settings saved here yet — sends currently use the SMTP environment variables."
        : "Email is not configured. Bookings are stored in the admin and logged; nothing is sent.";

  return (
    <form className="admin-panel" action={formAction} ref={formRef}>
      {state?.message ? (
        <p
          className={
            state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"
          }
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      {sourceMessage ? (
        <p className="admin-alert admin-alert--info" role="status">
          {sourceMessage}
        </p>
      ) : null}

      {!settings.encryptionAvailable ? (
        <p className="admin-alert admin-alert--error" role="status">
          This server has no <code>SETTINGS_SECRET</code> set, so an app password
          cannot be stored. Set it in the app environment, then save again.
        </p>
      ) : null}

      <h2 className="admin-subtitle">Delivery (SMTP)</h2>
      <p className="admin-hint">
        Gmail: create an <strong>App password</strong> (Google Account → Security
        → 2-Step Verification → App passwords) and use{" "}
        <code>smtp.gmail.com</code>, port <code>465</code>, secure on. The app
        password is different from the Gmail account password.
      </p>

      <Toggle
        name="mail_enabled"
        label="Send email notifications"
        checked={settings.enabled}
      />

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Server</legend>
        <TextField
          name="mail_host"
          label="SMTP host"
          value={settings.host}
          placeholder="smtp.gmail.com"
          error={errors.mail_host}
        />
        <TextField
          name="mail_port"
          label="Port"
          value={settings.port}
          placeholder="465"
          error={errors.mail_port}
        />
        <Toggle
          name="mail_secure"
          label="Secure connection"
          hint="On for port 465 (implicit TLS). Off for 587 or 25 (STARTTLS)."
          checked={settings.secure}
        />
        <TextField
          name="mail_user"
          label="Mailbox address (SMTP user)"
          value={settings.user}
          placeholder="mbg@gmail.com"
          error={errors.mail_user}
        />
        <TextField
          name="mail_pass"
          label="App password"
          type="password"
          value=""
          placeholder={
            settings.hasPassword
              ? "•••••••• stored — leave blank to keep"
              : "16 characters, no spaces"
          }
          error={errors.mail_pass}
        />
        {settings.hasPassword ? (
          <Toggle
            name="mail_clear_pass"
            label="Remove the stored app password"
          />
        ) : null}
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Sender &amp; recipients</legend>
        <TextField
          name="mail_from_name"
          label="From name"
          value={settings.fromName}
          placeholder="Makiling Botanic Garden"
          error={errors.mail_from_name}
        />
        <TextField
          name="mail_from_email"
          label="From address"
          value={settings.fromEmail}
          placeholder="Leave blank to use the mailbox address"
          error={errors.mail_from_email}
        />
        <TextField
          name="mail_reply_to"
          label="Reply-to"
          value={settings.replyTo}
          placeholder="Leave blank to use the notification address"
          error={errors.mail_reply_to}
        />
        <TextField
          name="mail_notify_email"
          label="Booking notifications go to"
          value={settings.notifyEmail}
          placeholder="Leave blank to use the From address"
          error={errors.mail_notify_email}
        />
      </fieldset>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>

      <h2 className="admin-subtitle admin-subtitle--spaced">Notifications</h2>
      <p className="admin-hint">
        Which booking emails go out. Failures are logged and never block a
        booking request.
      </p>

      <div className="admin-checks admin-checks--stacked">
        <Toggle
          name="mail_notify_staff"
          label="New booking request → the garden"
          checked={settings.notifyStaff}
        />
        <Toggle
          name="mail_notify_visitor"
          label="New booking request → the visitor (acknowledgement)"
          checked={settings.notifyVisitor}
        />
        <Toggle
          name="mail_notify_status"
          label="Confirmed or cancelled → the visitor"
          checked={settings.notifyStatus}
        />
      </div>

      <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>

      <h2 className="admin-subtitle admin-subtitle--spaced">Send a test email</h2>
      <p className="admin-hint">
        Signs in with the settings above and sends one message. Save first if you
        want these values used for real bookings.
      </p>

      <TextField
        name="mail_test_to"
        label="Send the test to"
        value=""
        placeholder="Leave blank to use the notification address"
        error={errors.mail_test_to}
      />

      <button
        className="admin-btn admin-btn--secondary"
        type="button"
        onClick={runTest}
        disabled={testing}
      >
        {testing ? "Sending…" : "Send test email"}
      </button>

      {test ? (
        <p
          className={
            test.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"
          }
          role="status"
        >
          {test.message}
        </p>
      ) : null}
    </form>
  );
}
