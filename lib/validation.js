// Server-side validation for the public inquiry form. Kept dependency-free.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
