// Default content values. Seeded into the database so the admin can edit them,
// and used as a fallback by the public pages if the database is unreachable.

export const DEFAULT_FAQS = [
  { q: "How much is the entrance fee?", a: "[Entrance fee details — to be provided by MBG]" },
  { q: "Do I need to book in advance?", a: "[Answer to be provided by MBG]" },
  { q: "Can I bring my own food and drinks?", a: "[Answer to be provided by MBG]" },
  { q: "Are guided tours available?", a: "[Answer to be provided by MBG]" },
  { q: "Is the garden suitable for kids and seniors?", a: "[Answer to be provided by MBG]" },
];

export const DEFAULT_SETTINGS = {
  contact_facebook: "[Official MBG page]",
  contact_email: "[official email address]",
  contact_phone: "[contact number]",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  response_time: "[__] business days",
};
