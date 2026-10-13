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

// Fixed filter categories shown as chips on /rentals. A rental belongs to
// exactly one; the uppercase card tag (VENUE/EQUIPMENT/SERVICE) is derived from
// it, so the two can never drift apart.
export const RENTAL_CATEGORIES = ["Venues", "Equipment", "Tours & Services"];

// The six rentals from the HI-FRAME design. Seeded into the database so the
// admin can edit them, and used as a fallback if the database is unreachable.
// `capacity` and `rate` are free text rendered as-is (placeholders for now).
export const DEFAULT_RENTALS = [
  {
    title: "Picnic Grounds & Cottages",
    category: "Venues",
    description: "Shaded spots for family and group picnics.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Function Hall / Pavilion",
    category: "Venues",
    description: "Covered space for seminars, reunions, and small events.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Event Lawn",
    category: "Venues",
    description: "Open grounds for weddings, prenups, and gatherings.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Tables, Chairs & Picnic Sets",
    category: "Equipment",
    description: "Add-on equipment for your reserved space.",
    capacity: "Capacity: Per set",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Guided Tour Package",
    category: "Tours & Services",
    description: "Trained guides walk you through trails and plants.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Photo & Video Shoot Permit",
    category: "Tours & Services",
    description: "Permit for prenup, commercial, or film shoots.",
    capacity: "Capacity: Per shoot",
    rate: "Rate: ₱ [rate]",
  },
];

// Fixed filter categories shown as chips on /nearby. A place belongs to exactly
// one. Unlike rentals, the card tag is NOT derived from the category (e.g.
// "Tours & Walks" holds both WALKING TOUR and EDU-TOUR), so it is stored freeform.
export const PLACE_CATEGORIES = ["Museums", "Tours & Walks", "Parks & Nature"];

// The five places from the HI-FRAME design. Seeded into the database so the
// admin can edit them, and used as a fallback if the database is unreachable.
// `distance` and `travel_time` are free text rendered as-is (placeholders for now).
export const DEFAULT_PLACES = [
  {
    title: "UPLB Museum of Natural History",
    tag: "MUSEUM",
    category: "Museums",
    description:
      "Natural history exhibits and a virtual museum of Philippine biodiversity.",
    distance: "Distance from MBG: [~ __ km]",
    travel_time: "Travel time: [~ __ min]",
  },
  {
    title: "PASEO UPLB Campus Heritage Walk",
    tag: "WALKING TOUR",
    category: "Tours & Walks",
    description: "A guided walk through the historic landmarks of the UPLB campus.",
    distance: "Distance from MBG: [~ __ km]",
    travel_time: "Travel time: [~ __ min]",
  },
  {
    title: "Tipaklong EduTour",
    tag: "EDU-TOUR",
    category: "Tours & Walks",
    description: "An educational tour built around biodiversity and conservation.",
    distance: "Distance from MBG: [~ __ km]",
    travel_time: "Travel time: [~ __ min]",
  },
  {
    title: "Carabao Park",
    tag: "PARK",
    category: "Parks & Nature",
    description: "A well-known green space on campus, good for a rest between stops.",
    distance: "Distance from MBG: [~ __ km]",
    travel_time: "Travel time: [~ __ min]",
  },
  {
    title: "Mt. Makiling Forest Reserve",
    tag: "NATURE",
    category: "Parks & Nature",
    description: "The forest that surrounds MBG, with trails and viewpoints.",
    distance: "Distance from MBG: [~ __ km]",
    travel_time: "Travel time: [~ __ min]",
  },
];

// Bookings (F5). Visit types and available times are admin-editable; the
// calendar additionally blocks past dates, closed weekdays and blocked dates.
// Seeded into the database and used as a fallback if it is unreachable.
export const DEFAULT_BOOKING_TYPES = [
  {
    name: "Day Visit",
    description: "Walk the trails at your own pace.",
    min_guests: 1,
    max_guests: 50,
  },
  {
    name: "Guided Tour",
    description: "Learn with a trained garden guide.",
    min_guests: 1,
    max_guests: 50,
  },
  {
    name: "Group Visit",
    description: "For groups of 10 or more.",
    min_guests: 10,
    max_guests: 100,
  },
  {
    name: "Rental",
    description: "Reserve a venue or equipment.",
    min_guests: 1,
    max_guests: 50,
  },
];

export const DEFAULT_TIME_SLOTS = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "1:00 PM",
  "2:00 PM",
];

// Weekdays the garden is closed (0 = Sunday … 6 = Saturday). Used by the
// booking calendar; stored in site_settings under `closed_weekdays`.
export const DEFAULT_CLOSED_WEEKDAYS = [1]; // Monday

export const DEFAULT_SETTINGS = {
  contact_facebook: "[Official MBG page]",
  contact_email: "[official email address]",
  contact_phone: "[contact number]",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  response_time: "[__] business days",
};
