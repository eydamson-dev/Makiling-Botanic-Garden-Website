"use client";

import { useMemo, useState } from "react";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

// Local YYYY-MM-DD (matches the `date` column the API expects).
const toISODate = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

const formatLong = (date) =>
  date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function BookingForm({
  types = [],
  slots = [],
  blockedDates = [],
  closedWeekdays = [],
}) {
  const today = useMemo(startOfToday, []);
  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);
  const closedSet = useMemo(() => new Set(closedWeekdays), [closedWeekdays]);

  const [monthCursor, setMonthCursor] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [typeId, setTypeId] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [details, setDetails] = useState({
    name: "",
    email: "",
    mobile: "",
    requests: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending
  const [confirmed, setConfirmed] = useState(null);

  const selectedType = types.find((type) => type.id === typeId) || null;
  const minGuests = selectedType?.minGuests ?? 1;
  const maxGuests = selectedType?.maxGuests ?? 50;

  const progress = confirmed
    ? 4
    : selectedType
      ? date && time
        ? detailsValid()
          ? 4
          : 3
        : 2
      : 1;

  function detailsValid() {
    return (
      details.name.trim() !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) &&
      details.mobile.trim() !== ""
    );
  }

  const isClosedDate = (value) =>
    value < today ||
    closedSet.has(value.getDay()) ||
    blockedSet.has(toISODate(value));

  const cells = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list = [];
    for (let i = 0; i < firstDay; i += 1) list.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      list.push(new Date(year, month, day));
    }
    return list;
  }, [monthCursor]);

  const shiftMonth = (delta) => {
    setMonthCursor(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  };

  const selectType = (type) => {
    setTypeId(type.id);
    setGuests((prev) => Math.min(Math.max(prev, type.minGuests), type.maxGuests));
    setErrors((prev) => ({ ...prev, visit_type: undefined, guests: undefined }));
  };

  const selectDate = (value) => {
    if (isClosedDate(value)) return;
    setDate(value);
    setErrors((prev) => ({ ...prev, date: undefined }));
  };

  const changeGuests = (delta) => {
    setGuests((prev) => {
      const next = prev + delta;
      if (next < minGuests || next > maxGuests) return prev;
      return next;
    });
  };

  const update = (key, value) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  async function confirm() {
    const next = {};
    if (!selectedType) next.visit_type = "Please choose a visit type.";
    if (!date) next.date = "Please select a date.";
    if (!time) next.time = "Please select a time.";
    if (!details.name.trim()) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
      next.email = "Please enter a valid email address.";
    if (!details.mobile.trim()) next.mobile = "Please enter your mobile number.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visit_type_id: selectedType.id,
          visit_type: selectedType.name,
          date: toISODate(date),
          time,
          guests,
          ...details,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 201) {
        setConfirmed({
          reference: data.reference || "",
          visitType: selectedType.name,
          date,
          time,
          guests,
          emailed: Boolean(data.emailed),
        });
        setStatus("idle");
        return;
      }
      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
      } else {
        setErrors({
          form: data.error || "Could not send your booking. Please try again.",
        });
      }
      setStatus("idle");
    } catch {
      setErrors({
        form: "Could not send your booking. Please check your connection and try again.",
      });
      setStatus("idle");
    }
  }

  const addToCalendar = () => {
    if (!confirmed) return;
    const y = confirmed.date.getFullYear();
    const m = String(confirmed.date.getMonth() + 1).padStart(2, "0");
    const d = String(confirmed.date.getDate()).padStart(2, "0");
    const stamp = `${y}${m}${d}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Makiling Botanic Gardens//Booking//EN",
      "BEGIN:VEVENT",
      `UID:${confirmed.reference}@makilingbotanicgardens.com`,
      `DTSTAMP:${stamp}T000000Z`,
      `DTSTART;VALUE=DATE:${stamp}`,
      `DTEND;VALUE=DATE:${stamp}`,
      `SUMMARY:MBG visit — ${confirmed.visitType} (${confirmed.guests} guest${
        confirmed.guests === 1 ? "" : "s"
      })`,
      `DESCRIPTION:Time: ${confirmed.time}. Reference ${confirmed.reference}.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${confirmed.reference}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (confirmed) {
    return (
      <section className="section" aria-label="Booking confirmation">
        <div className="shell">
          <div className="confirm" role="status">
            <span className="confirm__icon" aria-hidden="true">
              ✓
            </span>
            <h2 className="confirm__title">You&apos;re booked!</h2>
            <p className="confirm__summary">
              {formatLong(confirmed.date)} · {confirmed.time} ·{" "}
              {confirmed.guests} guest
              {confirmed.guests === 1 ? "" : "s"}
              <br />
              Reference no. {confirmed.reference}
            </p>
            <p className="confirm__note">
              {confirmed.emailed
                ? "A confirmation has been sent to your email. Please bring a valid ID and your reference number."
                : "Please bring a valid ID and your reference number. The MBG office will confirm your booking."}
            </p>
            <div className="confirm__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={addToCalendar}
              >
                Add to calendar
              </button>
              <a className="btn btn--secondary" href="/">
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const closedNames = closedWeekdays
    .slice()
    .sort((a, b) => a - b)
    .map((day) => `${WEEKDAY_NAMES[day]}s`);
  const closedLabel =
    closedNames.length <= 1
      ? closedNames.join("")
      : closedNames.length === 2
        ? `${closedNames[0]} and ${closedNames[1]}`
        : `${closedNames.slice(0, -1).join(", ")} and ${closedNames[closedNames.length - 1]}`;

  return (
    <>
      <section className="booking-stepper" aria-label="Booking progress">
        <div className="shell booking-stepper__inner">
          {[
            { n: 1, label: "Visit type" },
            { n: 2, label: "Date & time" },
            { n: 3, label: "Your details" },
            { n: 4, label: "Confirm" },
          ].map((step, index, all) => (
            <div className="booking-stepper__group" key={step.n}>
              <div
                className={
                  progress >= step.n
                    ? "stepper__step stepper__step--active"
                    : "stepper__step"
                }
              >
                <span className="stepper__num" aria-hidden="true">
                  {step.n}
                </span>
                <span className="stepper__label">{step.label}</span>
              </div>
              {index < all.length - 1 ? (
                <span className="stepper__line" aria-hidden="true" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tint" aria-label="Booking form">
        <div className="shell booking-layout">
          <div className="booking-form">
            <fieldset className="booking-group">
              <legend className="booking-group__legend">
                1&nbsp;&nbsp;&nbsp;Choose your visit type
              </legend>
              <div className="type-options">
                {types.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className="type-option"
                    aria-pressed={typeId === type.id}
                    onClick={() => selectType(type)}
                  >
                    <span className="type-option__name">{type.name}</span>
                    <span className="type-option__desc">{type.description}</span>
                  </button>
                ))}
              </div>
              {errors.visit_type ? (
                <span className="field__error">{errors.visit_type}</span>
              ) : null}
            </fieldset>

            <fieldset className="booking-group">
              <legend className="booking-group__legend">
                2&nbsp;&nbsp;&nbsp;Pick a date and time
              </legend>
              <div className="date-time">
                <div className="cal">
                  <div className="cal__head">
                    <button
                      type="button"
                      className="cal__nav"
                      aria-label="Previous month"
                      onClick={() => shiftMonth(-1)}
                      disabled={
                        monthCursor.getFullYear() === today.getFullYear() &&
                        monthCursor.getMonth() === today.getMonth()
                      }
                    >
                      ‹
                    </button>
                    <span className="cal__month">
                      {MONTHS[monthCursor.getMonth()]}{" "}
                      {monthCursor.getFullYear()}
                    </span>
                    <button
                      type="button"
                      className="cal__nav"
                      aria-label="Next month"
                      onClick={() => shiftMonth(1)}
                    >
                      ›
                    </button>
                  </div>
                  <div className="cal__grid">
                    {WEEKDAYS.map((day, index) => (
                      <span className="cal__dow" key={`${day}-${index}`}>
                        {day}
                      </span>
                    ))}
                    {cells.map((cell, index) => {
                      if (!cell)
                        return (
                          <span
                            className="cal__day cal__day--empty"
                            key={`empty-${index}`}
                            aria-hidden="true"
                          />
                        );
                      const disabled = isClosedDate(cell);
                      const selected =
                        date && cell.getTime() === date.getTime();
                      return (
                        <button
                          type="button"
                          key={cell.toISOString()}
                          className={
                            selected
                              ? "cal__day cal__day--selected"
                              : "cal__day"
                          }
                          disabled={disabled}
                          aria-pressed={Boolean(selected)}
                          onClick={() => selectDate(cell)}
                        >
                          {cell.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="time-guests">
                  <p className="booking-subhead">AVAILABLE TIMES</p>
                  <div className="chip-row">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className="chip"
                        aria-pressed={time === slot}
                        onClick={() => {
                          setTime(slot);
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time ? (
                    <span className="field__error">{errors.time}</span>
                  ) : null}

                  <p className="booking-subhead">GUESTS</p>
                  <div className="guest-stepper">
                    <button
                      type="button"
                      aria-label="Fewer guests"
                      onClick={() => changeGuests(-1)}
                    >
                      −
                    </button>
                    <span>{guests}</span>
                    <button
                      type="button"
                      aria-label="More guests"
                      onClick={() => changeGuests(1)}
                    >
                      +
                    </button>
                  </div>
                  {errors.guests ? (
                    <span className="field__error">{errors.guests}</span>
                  ) : null}
                  {closedLabel ? (
                    <p className="booking-hint">
                      {closedLabel} are closed for maintenance.
                    </p>
                  ) : null}
                </div>
              </div>
              {errors.date ? (
                <span className="field__error">{errors.date}</span>
              ) : null}
            </fieldset>

            <fieldset className="booking-group">
              <legend className="booking-group__legend">
                3&nbsp;&nbsp;&nbsp;Your details
              </legend>
              <div className="field-row">
                <label className="field">
                  <span className="field__label">Full name</span>
                  <input
                    className="field__input"
                    type="text"
                    value={details.name}
                    onChange={(event) => update("name", event.target.value)}
                    placeholder="Juan Dela Cruz"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name ? (
                    <span className="field__error">{errors.name}</span>
                  ) : null}
                </label>
                <label className="field">
                  <span className="field__label">Email address</span>
                  <input
                    className="field__input"
                    type="email"
                    value={details.email}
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
                  <span className="field__label">Mobile number</span>
                  <input
                    className="field__input"
                    type="tel"
                    value={details.mobile}
                    onChange={(event) => update("mobile", event.target.value)}
                    placeholder="09XX XXX XXXX"
                    aria-invalid={Boolean(errors.mobile)}
                  />
                  {errors.mobile ? (
                    <span className="field__error">{errors.mobile}</span>
                  ) : null}
                </label>
                <label className="field">
                  <span className="field__label">
                    Special requests (optional)
                  </span>
                  <input
                    className="field__input"
                    type="text"
                    value={details.requests}
                    onChange={(event) => update("requests", event.target.value)}
                    placeholder="e.g. wheelchair access"
                  />
                </label>
              </div>
            </fieldset>
          </div>

          <aside className="booking-summary" aria-label="Booking summary">
            <h2 className="booking-summary__title">Booking summary</h2>
            <dl className="booking-summary__list">
              <div className="booking-summary__row">
                <dt>Visit type</dt>
                <dd>{selectedType?.name || "[select a visit type]"}</dd>
              </div>
              <div className="booking-summary__row">
                <dt>Date</dt>
                <dd>{date ? formatLong(date) : "[select a date]"}</dd>
              </div>
              <div className="booking-summary__row">
                <dt>Time</dt>
                <dd>{time || "[select a time]"}</dd>
              </div>
              <div className="booking-summary__row">
                <dt>Guests</dt>
                <dd>{guests}</dd>
              </div>
            </dl>
            <hr className="booking-summary__divider" />
            <div className="booking-summary__total">
              <span>Estimated total</span>
              <span>₱ [amount]</span>
            </div>

            {errors.form ? (
              <p className="field__error" role="alert">
                {errors.form}
              </p>
            ) : null}

            <button
              type="button"
              className="btn btn--primary"
              onClick={confirm}
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Confirm Booking"}
            </button>
            <p className="booking-summary__note">
              You will receive a confirmation by email. Cancellation policy: [to
              be provided by MBG].
            </p>
            <a className="booking-summary__link" href="/dos-and-donts">
              Read the Do&apos;s &amp; Don&apos;ts →
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
