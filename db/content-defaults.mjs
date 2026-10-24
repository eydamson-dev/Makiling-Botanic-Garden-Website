// Default content values. Seeded into the database so the admin can edit them,
// and used as a fallback by the public pages if the database is unreachable.

export const DEFAULT_FAQS = [
  { q: "How much is the entrance fee?", a: "[Entrance fee details — to be provided by MBG]" },
  { q: "Do I need to book in advance?", a: "[Answer to be provided by MBG]" },
  { q: "Can I bring my own food and drinks?", a: "[Answer to be provided by MBG]" },
  { q: "Are guided tours available?", a: "[Answer to be provided by MBG]" },
  { q: "Is the garden suitable for kids and seniors?", a: "[Answer to be provided by MBG]" },
];

// Fixed filter categories shown as chips on /species. Species may reference any
// subset of these; the admin and the public page share this one list.
export const SPECIES_CATEGORIES = [
  "Native",
  "Endemic",
  "Orchids",
  "Vines",
  "Medicinal",
  "Endangered",
];

// The six plants from the HI-FRAME design. Seeded into the database so the admin
// can edit them, and used as a fallback if the database is unreachable.
export const DEFAULT_SPECIES = [
  {
    common_name: "Jade Vine",
    scientific_name: "Strongylodon macrobotrys",
    status_tag: "VULNERABLE",
    description:
      "Turquoise flower clusters that hang like lanterns from a woody vine.",
    categories: ["Native", "Vines"],
  },
  {
    common_name: "Rafflesia manillana",
    scientific_name: "Rafflesia manillana",
    status_tag: "RARE · PARASITIC",
    description:
      "A rare parasitic flower with no leaves, stems, or roots of its own.",
    categories: ["Native", "Endemic", "Endangered"],
  },
  {
    common_name: "Kabatete",
    scientific_name: "Woody vine",
    status_tag: "NATIVE",
    description:
      "A robust woody vine of ecological and cultural importance.",
    categories: ["Native", "Vines"],
  },
  {
    common_name: "Waling-Waling Orchid",
    scientific_name: "Vanda sanderiana",
    status_tag: "ENDANGERED",
    description:
      'The "queen of Philippine orchids," endemic to Mindanao.',
    categories: ["Endemic", "Orchids", "Endangered"],
  },
  {
    common_name: "Narra",
    scientific_name: "Pterocarpus indicus",
    status_tag: "NATIVE",
    description:
      "The national tree — saplings grow along the Native Species Trail.",
    categories: ["Native"],
  },
  {
    common_name: "Philippine Ground Orchid",
    scientific_name: "Native lowland orchid",
    status_tag: "NATIVE",
    description:
      "A hardy orchid found along the shaded lowland trails.",
    categories: ["Native", "Orchids"],
  },
];

export const DEFAULT_SETTINGS = {
  contact_facebook: "[Official MBG page]",
  contact_email: "[official email address]",
  contact_phone: "[contact number]",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  response_time: "[__] business days",
  // External booking form (Google Forms, Typeform, …). Empty means "unset":
  // every Book Now CTA falls back to /inquiries. See docs/REBRAND_PLAN.md M2.
  booking_url: "",
};
