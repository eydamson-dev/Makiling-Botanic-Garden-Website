"use client";

import { useMemo, useState } from "react";

const VISIT_TYPES = [
  { name: "Day Visit", description: "Walk the trails at your own pace." },
  { name: "Guided Tour", description: "Learn with a trained garden guide." },
  { name: "Group Visit", description: "For groups of 10 or more." },
  { name: "Rental", description: "Reserve a venue or equipment." },
];

const TIMES = ["8:00 AM", "9:00 AM", "10:00 AM", "1:00 PM", "2:00 PM"];
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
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

const isMonday = (date) => date.getDay() === 1;

const formatLong = (date) =>
  date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function BookingForm() {
  const today = useMemo(startOfToday, []);
  const [monthCursor, setMonthCursor] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [visitType, setVisitType] = useState("");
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
  const [confirmed, setConfirmed] = useState(null);

  const minGuests = visitType === "Group Visit" ? 10 : 1;
  const maxGuests = 50;

  const detailsValid =
    details.name.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) &&
    details.mobile.trim() !== "";

  const progress = confirmed
    ? 4
    : visitType
      ? date && time
        ? detailsValid
          ? 4
          : 3
        : 2
      : 1;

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

  const selectDate = (value) => {
    if (value < today || isMonday(value)) return;
    setDate(value);
  };

  const changeGuests = (delta) => {
    setGuests((prev) => {
      const next = prev + delta;
      if (next < minGuests || next > maxGuests) return prev;
      return next;
    });
  };

  const confirm = () => {
    const next = {};
    if (!details.name.trim()) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
      next.email = "Please enter a valid email address.";
    if (!details.mobile.trim()) next.mobile = "Please enter your mobile number.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    if (!visitType || !date || !time) return;

    setConfirmed({
      reference: `MBG-${Math.floor(1000 + Math.random() * 9000)}`,
      visitType,
      date,
      time,
      guests,
    });
  };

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
              A confirmation has been sent to your email. Please bring a valid ID
              and your reference number. (This demo does not send real email.)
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

      <section className="section" aria-label="Booking form">
        <div className="shell booking-layout">
          <div className="booking-form">
            <fieldset className="booking-group">
              <legend className="booking-group__legend">
                1&nbsp;&nbsp;&nbsp;Choose your visit type
              </legend>
              <div className="type-options">
                {VISIT_TYPES.map((type) => (
                  <button
                    key={type.name}
                    type="button"
                    className="type-option"
                    aria-pressed={visitType === type.name}
                    onClick={() => {
                      setVisitType(type.name);
                      if (type.name === "Group Visit") {
                        setGuests((prev) => Math.max(prev, 10));
                      }
                    }}
                  >
                    <span className="type-option__name">{type.name}</span>
                    <span className="type-option__desc">{type.description}</span>
                  </button>
                ))}
              </div>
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
                      const disabled = cell < today || isMonday(cell);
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
                    {TIMES.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className="chip"
                        aria-pressed={time === slot}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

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
                  <p className="booking-hint">
                    Mondays are closed for maintenance.
                  </p>
                </div>
              </div>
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
                    onChange={(event) =>
                      setDetails((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Juan Dela Cruz"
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
                    onChange={(event) =>
                      setDetails((prev) => ({
                        ...prev,
                        email: event.target.value,
                      }))
                    }
                    placeholder="you@example.com"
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
                    onChange={(event) =>
                      setDetails((prev) => ({
                        ...prev,
                        mobile: event.target.value,
                      }))
                    }
                    placeholder="09XX XXX XXXX"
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
                    onChange={(event) =>
                      setDetails((prev) => ({
                        ...prev,
                        requests: event.target.value,
                      }))
                    }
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
                <dd>{visitType || "[select a visit type]"}</dd>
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
            <button
              type="button"
              className="btn btn--primary"
              onClick={confirm}
              disabled={!visitType || !date || !time}
            >
              Confirm Booking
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
