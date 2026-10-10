"use client";

import { useState } from "react";

const TOPICS = [
  "General inquiry",
  "Visiting",
  "Rentals",
  "Bookings",
  "Other",
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
  consent: false,
};

export default function InquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [reference, setReference] = useState("");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please tell us how we can help.";
    if (!form.consent) next.consent = "Please agree to the data privacy terms.";
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 201) {
        setReference(data.reference || "");
        setStatus("sent");
        return;
      }
      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
      } else {
        setErrors({ form: data.error || "Could not send your message. Please try again." });
      }
      setStatus("idle");
    } catch {
      setErrors({
        form: "Could not send your message. Please check your connection and try again.",
      });
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-card inquiry__success" role="status">
        <h2 className="form-card__title">Thank you!</h2>
        <p className="form-card__note">
          We&apos;ve received your message and the MBG team will get back to you
          {reference ? (
            <>
              {" "}
              — your reference is <strong>{reference}</strong>.
            </>
          ) : (
            "."
          )}
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => {
            setForm(EMPTY);
            setErrors({});
            setReference("");
            setStatus("idle");
          }}
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h2 className="form-card__title">Send us a message</h2>

      {errors.form ? (
        <p className="field__error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="field-row">
        <label className="field">
          <span className="field__label">Full name</span>
          <input
            className="field__input"
            type="text"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Juan Dela Cruz"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="field__error">{errors.name}</span> : null}
        </label>

        <label className="field">
          <span className="field__label">Email address</span>
          <input
            className="field__input"
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? (
            <span className="field__error">{errors.email}</span>
          ) : null}
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span className="field__label">Phone (optional)</span>
          <input
            className="field__input"
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="09XX XXX XXXX"
          />
        </label>

        <label className="field">
          <span className="field__label">Topic</span>
          <select
            className="field__input"
            value={form.topic}
            onChange={(event) => update("topic", event.target.value)}
          >
            <option value="">Select a topic</option>
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span className="field__label">Message</span>
        <textarea
          className="field__input field__input--area"
          rows={5}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Tell us how we can help…"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? (
          <span className="field__error">{errors.message}</span>
        ) : null}
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
        />
        <span>
          I agree to the handling of my details under the Data Privacy Act of
          2012.
        </span>
      </label>
      {errors.consent ? (
        <span className="field__error">{errors.consent}</span>
      ) : null}

      <button
        className="btn btn--primary"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
