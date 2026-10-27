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

// Map2 seed content (2026-10-27). Temporary but editable in /admin: five stations
// positioned on the station map, each linked to the 3D model exported from
// Assets/Models/3dMBG.blend. Station 5 is a pavilion landmark with its own model.
export const DEFAULT_MAP2_SPECIES = [
  {
    common_name: "Red Jade Vine",
    scientific_name: "Mucuna bennettii",
    status_tag: "NATIVE · VINE",
    description:
      "A vigorous vine with cascading scarlet blooms. In the garden it scrambles over the pergola beside the Philippine Plants Row, flowering most of the year.",
    categories: ["Native", "Vines"],
    bloom_season: "Year-round",
    conservation_status: "Least concern",
    model_path: "/models/map2/red-bloom.glb",
    model_poster_path: "/models/map2/red-bloom-poster.webp",
    hotspots: [
      {
        label: "Flower cluster",
        description:
          "Scarlet petals open in loose hanging clusters that attract sunbirds and large bees.",
        x: 0.5,
        y: 0.62,
        z: 0.5,
      },
      {
        label: "Buds",
        description:
          "Round, dark buds sit behind the open blooms; each one opens over a few days.",
        x: 0.28,
        y: 0.55,
        z: 0.5,
      },
    ],
  },
  {
    common_name: "Philippine Tree Fern",
    scientific_name: "",
    status_tag: "NATIVE",
    description:
      "A tall tree fern with arching fronds, planted along the shaded edge of Tree World as a living screen for smaller understory plants.",
    categories: ["Native"],
    bloom_season: "Summer",
    conservation_status: "Not assessed",
    model_path: "/models/map2/palm.glb",
    model_poster_path: "/models/map2/palm-poster.webp",
    hotspots: [
      {
        label: "Frond crown",
        description:
          "Fan-shaped fronds spread from the crown, shedding rain away from the growing tip.",
        x: 0.5,
        y: 0.78,
        z: 0.5,
      },
      {
        label: "Leaf scars",
        description:
          "The slender trunk keeps a ladder of leaf scars from fronds that have dropped.",
        x: 0.5,
        y: 0.35,
        z: 0.5,
      },
    ],
  },
  {
    common_name: "Vanilla Orchid",
    scientific_name: "Vanilla planifolia",
    status_tag: "ORCHID · VINE",
    description:
      "A climbing orchid grown on posts in the Bambusetum. Its long green pods are the source of natural vanilla, pollinated by hand in cultivation.",
    categories: ["Orchids", "Vines"],
    bloom_season: "Spring",
    conservation_status: "Least concern",
    model_path: "/models/map2/vanilla.glb",
    model_poster_path: "/models/map2/vanilla-poster.webp",
    hotspots: [
      {
        label: "Seed pod",
        description:
          "The cured pods develop their fragrance after harvest; green pods are nearly scentless.",
        x: 0.5,
        y: 0.55,
        z: 0.5,
      },
      {
        label: "Climbing stem",
        description:
          "The vine grips its support with aerial roots and can climb several metres.",
        x: 0.5,
        y: 0.18,
        z: 0.5,
      },
    ],
  },
  {
    common_name: "Rafflesia manillana",
    scientific_name: "Rafflesia manillana",
    status_tag: "RARE · PARASITIC",
    description:
      "One of the world's largest flowers, with no leaves or stem of its own. It lives inside a host vine and appears only as a short-lived bloom on the forest floor.",
    categories: ["Native", "Endemic", "Endangered"],
    bloom_season: "Rainy season",
    conservation_status: "Endangered",
    model_path: "/models/map2/rafflesia.glb",
    model_poster_path: "/models/map2/rafflesia-poster.webp",
    hotspots: [
      {
        label: "Bloom",
        description:
          "The fleshy disc can span nearly a metre and warms slightly to spread its scent.",
        x: 0.5,
        y: 0.55,
        z: 0.5,
      },
      {
        label: "Spotted petals",
        description:
          "The pale spots on the petals help distinguish Rafflesia species in the field.",
        x: 0.72,
        y: 0.5,
        z: 0.5,
      },
    ],
  },
];

export const DEFAULT_MAP2_STATIONS = [
  {
    eyebrow: "STATION 1",
    title: "Philippine Plants Row",
    description:
      "A walk-through collection of native Philippine species planted along the Molawin creek — flowering vines, fan palms, and understory orchids.",
    photo_path: "/images/map2/stations/station-1.webp",
    photo_alt: "Illustrated map detail of the Philippine Plants Row",
    map_x: 0.2453,
    map_y: 0.6786,
    species: "Red Jade Vine",
  },
  {
    eyebrow: "STATION 2",
    title: "Tree World",
    description:
      "Giant native trees frame a quiet clearing. Look up for epiphytes and orchids perched on the branches, and down for seedlings in the leaf litter.",
    photo_path: "/images/map2/stations/station-2.webp",
    photo_alt: "Illustrated map detail of Tree World",
    map_x: 0.2036,
    map_y: 0.7742,
    species: "Philippine Tree Fern",
  },
  {
    eyebrow: "STATION 3",
    title: "Bambusetum",
    description:
      "The garden's bamboo collection, planted in dense clumps that screen the trail. Vanilla orchids climb the shaded posts between the groves.",
    photo_path: "/images/map2/stations/station-3.webp",
    photo_alt: "Illustrated map detail of the Bambusetum",
    map_x: 0.2565,
    map_y: 0.3137,
    species: "Vanilla Orchid",
  },
  {
    eyebrow: "STATION 4",
    title: "Molave Forest",
    description:
      "A stand of molave and other hardwoods on the upper slope. The forest floor shelters rare parasitic plants, including Rafflesia.",
    photo_path: "/images/map2/stations/station-4.webp",
    photo_alt: "Illustrated map detail of the Molave Forest",
    map_x: 0.4632,
    map_y: 0.2725,
    species: "Rafflesia manillana",
  },
  {
    eyebrow: "STATION 5",
    title: "Forest Pavilion",
    description:
      "A timber pavilion at the edge of the natural forest — a shaded rest stop with a view over the creek and the canopy beyond.",
    photo_path: "/images/map2/stations/station-5.webp",
    photo_alt: "Illustrated map detail of the forest pavilion",
    map_x: 0.6938,
    map_y: 0.2387,
    model_path: "/models/map2/pavilion.glb",
    model_poster_path: "/models/map2/pavilion-poster.webp",
    hotspots: [
      {
        label: "Roof",
        description:
          "The broad pitched roof sheds monsoon rain and keeps the deck dry.",
        x: 0.5,
        y: 0.82,
        z: 0.5,
      },
      {
        label: "Deck",
        description:
          "An open timber deck provides seating and a lookout over the forest edge.",
        x: 0.5,
        y: 0.18,
        z: 0.5,
      },
    ],
    species: "Waling-Waling Orchid",
  },
];

export const DEFAULT_SETTINGS = {  contact_facebook: "[Official MBG page]",
  contact_email: "[official email address]",
  contact_phone: "[contact number]",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  response_time: "[__] business days",
  // External booking form (Google Forms, Typeform, …). Empty means "unset":
  // every Book Now CTA falls back to /inquiries. See docs/REBRAND_PLAN.md M2.
  booking_url: "",
};
