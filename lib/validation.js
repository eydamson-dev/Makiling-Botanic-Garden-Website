// Server-side validation for the public inquiry form. Kept dependency-free.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shared by the public forms and the admin (SMTP settings) validation.
export const isEmail = (value) => EMAIL_RE.test(String(value ?? "").trim());

export const TOPICS = [
  "General inquiry",
  "Visiting",
  "Rentals",
  "Bookings",
  "Other",
];

const MAX = { name: 120, email: 200, phone: 40, topic: 60, message: 5000 };

const str = (value) => (typeof value === "string" ? value.trim() : "");

export function validateInquiry(input = {}) {
  const errors = {};

  const name = str(input.name);
  const email = str(input.email).toLowerCase();
  const phone = str(input.phone);
  const topic = str(input.topic);
  const message = str(input.message);
  const consent =
    input.consent === true ||
    input.consent === "true" ||
    input.consent === "on";

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length > MAX.name) errors.name = "Name is too long.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > MAX.email || !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";

  if (phone.length > MAX.phone) errors.phone = "Phone number is too long.";

  if (topic && !TOPICS.includes(topic))
    errors.topic = "Please choose a valid topic.";

  if (!message) errors.message = "Please tell us how we can help.";
  else if (message.length > MAX.message) errors.message = "Message is too long.";

  if (!consent) errors.consent = "Please agree to the data privacy terms.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phone || null,
      topic: topic || null,
      message,
      consent,
    },
  };
}

// Server-side validation for the public booking form. Field/format checks only;
// schedule checks (slot active, date not blocked/closed, guest limits) live in
// lib/bookings.js because they need the database.
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const BOOKING_MAX = {
  name: 120,
  email: 200,
  mobile: 40,
  time: 40,
  visit_type: 80,
  visit_type_id: 20,
  guests: 20,
  requests: 1000,
};

export function validateBooking(input = {}) {
  const errors = {};

  const name = str(input.name);
  const email = str(input.email).toLowerCase();
  const mobile = str(input.mobile);
  const requests = str(input.requests);
  const date = str(input.date);
  const time = str(input.time);
  const visitType = str(input.visit_type);
  const typeId = String(input.visit_type_id ?? "").trim();
  const guests = Number(input.guests);

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length > BOOKING_MAX.name) errors.name = "Name is too long.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > BOOKING_MAX.email || !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";

  if (!mobile) errors.mobile = "Please enter your mobile number.";
  else if (mobile.length > BOOKING_MAX.mobile)
    errors.mobile = "Mobile number is too long.";

  if (!visitType) errors.visit_type = "Please choose a visit type.";
  else if (visitType.length > BOOKING_MAX.visit_type)
    errors.visit_type = "That visit type is invalid.";

  if (!typeId || !Number.isInteger(Number(typeId)) || Number(typeId) <= 0)
    errors.visit_type = errors.visit_type || "Please choose a visit type.";

  if (!date) errors.date = "Please select a date.";
  else if (!DATE_RE.test(date)) errors.date = "Please select a valid date.";

  if (!time) errors.time = "Please select a time.";

  if (!Number.isInteger(guests) || guests < 1 || guests > 500)
    errors.guests = "Please choose a valid number of guests.";

  if (requests.length > BOOKING_MAX.requests)
    errors.requests = "That note is too long.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      mobile,
      requests: requests || null,
      date,
      time,
      visit_type: visitType,
      visit_type_id: Number(typeId),
      guests,
    },
  };
}
