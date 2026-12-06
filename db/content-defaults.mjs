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
    model_path: "/models/plants/red-jade-vine.glb",
    model_poster_path: "/models/plants/red-jade-vine-poster.webp",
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
    model_path: "/models/plants/rafflesia.glb",
    model_poster_path: "/models/plants/rafflesia-poster.webp",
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
  {
    // R1 D6: sample model from assets/source/jadevine-house.blend (object "world").
    common_name: "Jade Vine",
    scientific_name: "Strongylodon macrobotrys",
    status_tag: "VULNERABLE",
    description:
      "Turquoise flower clusters that hang like lanterns from a woody vine.",
    categories: ["Native", "Vines"],
    model_path: "/models/plants/jade-vine.glb",
    model_poster_path: "/models/plants/jade-vine-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: sample model from assets/source/sample-plants-multiple.blend (object "world.002").
    common_name: "Medinilla",
    scientific_name: "Medinilla magnifica",
    status_tag: "ENDEMIC",
    description:
      "Pink flower clusters that hang like chandeliers below broad leaves. Endemic to the Philippines.",
    categories: ["Endemic"],
    model_path: "/models/plants/medinilla.glb",
    model_poster_path: "/models/plants/medinilla-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/jadevine-house.blend (object "Mesh.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 1",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-1.glb",
    model_poster_path: "/models/plants/sample-plant-1-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 2",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-2.glb",
    model_poster_path: "/models/plants/sample-plant-2-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 3",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-3.glb",
    model_poster_path: "/models/plants/sample-plant-3-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 4",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-4.glb",
    model_poster_path: "/models/plants/sample-plant-4-poster.webp",
    hotspots: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world.001").
    // Hidden until MBG names the plant and publishes it in /admin/map/plants.
    common_name: "Sample plant 5",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-5.glb",
    model_poster_path: "/models/plants/sample-plant-5-poster.webp",
    hotspots: [],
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
    species: "Waling-Waling Orchid",
  },
];

// R1 (docs/redesign/R1-map-3d.md D11): the 30 places of the Figma legend, numbered as in Figma,
// at the positions of their Figma pins on the 3D map frame (normalized 0..1: x = right, y = down;
// D10), each with a one-sentence description (D30). Seeded when map2_stations is empty and used
// as the fallback when the database is unreachable. MBG corrects names, numbers, descriptions and
// positions in /admin/map/stations.
export const DEFAULT_PLACES = [
  {
    number: 1,
    title: "Entrance/ Ticket booth",
    description: "Start here: tickets, visitor information and the garden map.",
    map_x: 0.1709,
    map_y: 0.6509,
  },
  {
    number: 2,
    title: "MBG Offices",
    description: "Administration offices of the Makiling Botanic Gardens.",
    map_x: 0.1808,
    map_y: 0.66,
  },
  {
    number: 3,
    title: "Toyota Environment Education Theater",
    description: "Venue for talks, films and environmental education programs.",
    map_x: 0.1924,
    map_y: 0.6658,
  },
  {
    number: 4,
    title: "Water Cascade/ Location Map",
    description: "A small cascade beside the large map of the garden grounds.",
    map_x: 0.2123,
    map_y: 0.6689,
  },
  {
    number: 5,
    title: "Tree World",
    description: "Giant native trees, with epiphytes and orchids on their branches.",
    map_x: 0.1758,
    map_y: 0.7137,
  },
  {
    number: 6,
    title: "MBG Circle",
    description: "A central circle where the main garden paths meet.",
    map_x: 0.2455,
    map_y: 0.7374,
  },
  {
    number: 7,
    title: "Pavillion",
    description: "A shaded pavilion for resting and group gatherings.",
    map_x: 0.2223,
    map_y: 0.7868,
  },
  {
    number: 8,
    title: "Flora Filipiniana",
    description: "A collection of plants native to the Philippines.",
    map_x: 0.1941,
    map_y: 0.8269,
  },
  {
    number: 9,
    title: "Butterfly Garden",
    description: "Nectar and host plants that attract butterflies.",
    map_x: 0.2504,
    map_y: 0.7985,
  },
  {
    number: 10,
    title: "Fructus",
    description: "Fruit-bearing trees and plants.",
    map_x: 0.2321,
    map_y: 0.8359,
  },
  {
    number: 11,
    title: "Flora Medica",
    description: "Medicinal plants and their traditional uses.",
    map_x: 0.2984,
    map_y: 0.7226,
  },
  {
    number: 12,
    title: "Viewing deck",
    description: "A raised deck with a view over the garden.",
    map_x: 0.3082,
    map_y: 0.7867,
  },
  {
    number: 13,
    title: "Medinilla Garden",
    description: "Medinilla and other flowering shrubs of the Philippine forests.",
    map_x: 0.3331,
    map_y: 0.7539,
  },
  {
    number: 14,
    title: "Hardin ni Maria",
    description: "A quiet garden for rest and reflection.",
    map_x: 0.3564,
    map_y: 0.724,
  },
  {
    number: 15,
    title: "Philippinesis Row",
    description: "A row of native Philippine species, from flowering vines to understory plants.",
    map_x: 0.391,
    map_y: 0.6824,
  },
  {
    number: 16,
    title: "Zingiber Garden",
    description: "Gingers and their relatives (Zingiberaceae).",
    map_x: 0.2984,
    map_y: 0.5929,
  },
  {
    number: 17,
    title: "Palmetum",
    description: "The garden's collection of palms.",
    map_x: 0.315,
    map_y: 0.4483,
  },
  {
    number: 18,
    title: "Dipterocarp Arboretum",
    description: "Dipterocarps, the tall hardwood trees of Philippine lowland forests.",
    map_x: 0.3198,
    map_y: 0.3589,
  },
  {
    number: 19,
    title: "Bambusetum",
    description: "The garden's bamboo collection.",
    map_x: 0.4969,
    map_y: 0.2053,
  },
  {
    number: 20,
    title: "MBG Natural Forest",
    description: "A stretch of natural forest on the slopes of Mount Makiling.",
    map_x: 0.772,
    map_y: 0.104,
  },
  {
    number: 21,
    title: "MBG Nursery",
    description: "Where the garden propagates and grows its plants.",
    map_x: 0.5733,
    map_y: 0.3112,
  },
  {
    number: 22,
    title: "Toyota Palm Garden",
    description: "A palm collection along the garden trail.",
    map_x: 0.5269,
    map_y: 0.2843,
  },
  {
    number: 23,
    title: "Myrtles",
    description: "Trees and shrubs of the myrtle family (Myrtaceae).",
    map_x: 0.4954,
    map_y: 0.3648,
  },
  {
    number: 24,
    title: "Ficus and Breadfruits",
    description: "Figs, breadfruit and their relatives (Moraceae).",
    map_x: 0.3977,
    map_y: 0.4258,
  },
  {
    number: 25,
    title: "Molave Forest",
    description: "A stand of molave and other hardwoods on the upper slope.",
    map_x: 0.4673,
    map_y: 0.472,
  },
  {
    number: 26,
    title: "Birds of Mount Makiling",
    description: "Learn about the birds of Mount Makiling and where to spot them.",
    map_x: 0.3811,
    map_y: 0.6435,
  },
  {
    number: 27,
    title: "Mini falls",
    description: "A small waterfall along the creek.",
    map_x: 0.325,
    map_y: 0.8344,
  },
  {
    number: 28,
    title: "Natural pool",
    description: "A natural pool fed by the creek.",
    map_x: 0.348,
    map_y: 0.8538,
  },
  {
    number: 29,
    title: "Boardwalk",
    description: "A raised walkway through the garden.",
    map_x: 0.3331,
    map_y: 0.6898,
  },
  {
    number: 30,
    title: "MBG Cafe and Souvenir Shop",
    description: "Snacks, drinks and souvenirs.",
    map_x: 0.2751,
    map_y: 0.6555,
  },
];

// R1 D12: which seeded plant grows at which place (demo content; MBG re-assigns in the admin).
// One place per plant; `featured` marks the plant the map's hover card shows.
export const DEFAULT_PLACE_PLANTS = [
  { plant: "Philippine Tree Fern", place: 5, featured: true },
  { plant: "Waling-Waling Orchid", place: 7, featured: true },
  { plant: "Medinilla", place: 13, featured: true },
  { plant: "Red Jade Vine", place: 15, featured: true },
  { plant: "Jade Vine", place: 15, featured: false },
  { plant: "Vanilla Orchid", place: 19, featured: true },
  { plant: "Rafflesia manillana", place: 25, featured: true },
];

// Contact values from the RESULT FAQ frame (Figma 358:270, R5 D2). MBG edits them in
// /admin/settings; migration 0008 swaps the old placeholders for them.
export const DEFAULT_SETTINGS = {
  contact_facebook: "https://web.facebook.com/makilingbotanicgardens",
  contact_email: "mcme.uplb@up.edu.ph",
  contact_phone: "09399845991- Viber calls only",
  office_hours: "Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays",
  location: "Makiling Botanic Garden, UPLB, Los Baños, Laguna",
  // External booking form (Google Forms, Typeform, …). Empty means "unset":
  // every Book Now CTA falls back to /faq. See docs/REBRAND_PLAN.md M2.
  booking_url: "",
};
