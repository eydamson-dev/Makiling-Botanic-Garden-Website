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

// C1 (docs/redesign/C1-content-seed.md D8): every default plant, in display order. Seeded into
// an empty `species` table (D9) and used as the fallback when the database is unreachable.
// `place` is the number of the place it grows at (null = unplaced), `featured` marks the plant
// the map's hover card shows for that place, and `photos` ([{ src, alt, credit }]) is the gallery
// (the first is the cover). `uses` and `references` are lists of lines; the photo credits follow
// the references in the stored `plant_references` (see toPlantRow). Entries with a
// `model_path` carry their 3D model and hotspots.
export const DEFAULT_PLANTS = [
  // 1
  {
    common_name: "Doña Aurora",
    scientific_name: "Mussaenda philippica",
    place: 1,
    featured: true,
    published: true,
    family: "Rubiaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Least Concern",
    categories: ["Native", "Endemic", "Medicinal"],
    description:
      "A shrub or small tree, 3 to 5 metres tall, with glossy, dark green leaves in opposite pairs. What look like large white petals are enlarged calyx lobes, framing small, tube-shaped yellow-orange flowers. The wild species grows in thickets and secondary forests at low and medium altitudes on almost every Philippine island, and the white form is planted in towns and cities across the country.",
    uses: [
      "Planted across the Philippines as an ornamental shrub.",
      "Parent of the garden hybrids 'Doña Luz' and 'Doña Alicia'.",
      "Crushed leaves are used in folk medicine on cuts and insect bites.",
    ],
    trivia:
      "This white form was first found near Mount Makiling in 1915, as a natural mutation of the wild species. It is named after Aurora Quezon, wife of President Manuel L. Quezon.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:756770-1",
      "https://www.stuartxchange.org/Kahoi-dalaga.html",
      "https://en.wikipedia.org/wiki/Mussaenda_philippica",
    ],
    photos: [
      {
        src: "/images/plants/dona-aurora-1.webp",
        alt: "Doña Aurora: a shrub covered in white calyx lobes",
        credit: "Photo: M108t, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Mussaenda_philippica_in_Southeast_Botanical_Garden,_Okinawa_1.jpg",
      },
      {
        src: "/images/plants/dona-aurora-2.webp",
        alt: "Doña Aurora: flowers with white calyx lobes and a small yellow flower",
        credit: "Photo: M108t, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Mussaenda_philippica_%27Aurora%27_in_Tropical_Dream_Center,_Motobu,_Okinawa.jpg",
      },
    ],
  },
  // 2
  {
    common_name: "Kamuning",
    scientific_name: "Murraya paniculata",
    place: 2,
    featured: true,
    published: true,
    family: "Rutaceae",
    origin: "Native to tropical Asia and Australia",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "A smooth-barked shrub or small tree, usually 3 to 8 metres tall, with leaves made of several glossy leaflets. Small white flowers with a strong, sweet scent appear through the year, followed by oval red berries about a centimetre long. In the wild it grows in thickets and secondary forests at low and medium altitudes throughout the Philippines.",
    uses: [
      "Planted as a hedge or a small ornamental tree.",
      "Its hard yellow wood is made into canes and kris handles.",
      "Flowers are used to scent tea, and leaves to flavour curries.",
    ],
    trivia:
      "In English it is called orange jasmine or China box. Its flowers draw bees, and small birds eat its berries.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:774441-1",
      "https://www.stuartxchange.org/Kamuning.html",
      "https://en.wikipedia.org/wiki/Murraya_paniculata",
    ],
    photos: [
      {
        src: "/images/plants/kamuning-1.webp",
        alt: "Kamuning: a flowering shrub",
        credit: "Photo: Vijayanrajapuram, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Murraya_paniculata_at_Madikai_Ambalathukara_02.jpg",
      },
      {
        src: "/images/plants/kamuning-2.webp",
        alt: "Kamuning: white, scented flowers",
        credit: "Photo: Vijayanrajapuram, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Murraya_paniculata_flower_captured_by_Vijayanrajapuram.jpg",
      },
    ],
  },
  // 3
  {
    common_name: "Ilang-ilang",
    scientific_name: "Cananga odorata",
    place: 3,
    featured: true,
    published: true,
    family: "Annonaceae",
    origin: "Native to Southeast Asia to northern Australia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A fast-growing tree, 10 to 30 metres tall, with long, drooping branches and dark green leaves up to 20 centimetres long. Its flowers hang in clusters, each with six long, twisted petals that turn from green to yellow as they mature and give off a strong, sweet scent. Small black fruits, like olives, follow in clusters.",
    uses: [
      "Flowers are distilled into ylang-ylang oil for perfumes and soaps.",
      "The oil is also used in cosmetics and aromatherapy.",
      "In folk medicine, a bark decoction is used for fevers and rheumatism.",
    ],
    trivia:
      "\"Ylang-ylang\", the name the perfume trade uses worldwide, is the Spanish spelling of the Tagalog name ilang-ilang.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:72580-1",
      "https://www.stuartxchange.org/IlangIlang.html",
      "https://en.wikipedia.org/wiki/Cananga_odorata",
    ],
    photos: [
      {
        src: "/images/plants/ilang-ilang-1.webp",
        alt: "Ilang-ilang: a mature tree",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Cananga_odorata_SF26077-01.jpg",
      },
      {
        src: "/images/plants/ilang-ilang-2.webp",
        alt: "Ilang-ilang: a yellow flower",
        credit: "Photo: Prenn, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Cananga_odorata_02.JPG",
      },
    ],
  },
  // 4
  {
    common_name: "Bird's-nest Fern",
    scientific_name: "Asplenium nidus",
    place: 4,
    featured: true,
    published: true,
    family: "Aspleniaceae",
    origin: "Native to Southeast Asia and the western Pacific",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "A large fern that usually grows perched on tree trunks and branches, though it can also root in the ground. Its broad, glossy, strap-shaped fronds, 40 to 120 centimetres long, rise from the centre in a rosette that looks like a bird's nest. The rosette catches water and fallen debris, which builds up as humus around it. It is common throughout the Philippines at low and medium altitudes.",
    uses: [
      "Grown as a hanging or landscaping plant.",
      "Widely sold as a houseplant in cooler countries.",
      "In Malaysia and Taiwan, leaves are used in folk remedies for fever.",
    ],
    trivia:
      "Many plants sold as bird's-nest fern are really a close relative, Asplenium australasicum.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:17048040-1",
      "https://www.stuartxchange.org/Pakpak-Lauin.html",
      "https://en.wikipedia.org/wiki/Asplenium_nidus",
    ],
    photos: [
      {
        src: "/images/plants/bird-s-nest-fern-1.webp",
        alt: "Bird's-nest Fern: a fern rosette on the forest floor",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Asplenium-nidus-SF24082-01.jpg",
      },
      {
        src: "/images/plants/bird-s-nest-fern-2.webp",
        alt: "Bird's-nest Fern: a glossy green rosette of fronds",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Asplenium-nidus-SF24240-01.jpg",
      },
    ],
  },
  // 5
  {
    common_name: "Narra",
    scientific_name: "Pterocarpus indicus",
    place: 5,
    featured: true,
    published: true,
    family: "Fabaceae",
    origin: "Native to Southeast Asia and the western Pacific",
    status_tag: "ENDANGERED",
    conservation_status: "Endangered",
    categories: ["Native", "Medicinal", "Endangered"],
    description:
      "A large tree that can grow to more than 30 metres, with an irregular, fluted trunk up to 2 metres across. Its leaves carry 7 to 11 leaflets, and from February to May it bears sprays of fragrant yellow flowers. Each seed sits in a flat, round pod with a papery wing that the wind carries away. It grows in forests at low and medium altitudes throughout the Philippines.",
    uses: [
      "Prized timber for floors, furniture, carvings and musical instruments.",
      "Its flowers are a source of honey.",
      "Bark decoctions are used in folk medicine for diarrhoea and sore throats.",
    ],
    trivia:
      "Narra was declared the national tree of the Philippines in 1934, by Proclamation No. 652. Many wild populations are now threatened, and the IUCN lists it as Endangered.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:516487-1",
      "https://www.iucnredlist.org/species/33241/2835450",
      "https://www.stuartxchange.org/Narra.html",
    ],
    photos: [
      {
        src: "/images/plants/narra-1.webp",
        alt: "Narra: a tree in yellow bloom",
        credit: "Photo: Zarate123, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Pterocarpus_indicus_in_the_Philippines.jpg",
      },
      {
        src: "/images/plants/narra-2.webp",
        alt: "Narra: a mature tree in a garden",
        credit: "Photo: Richard N Horne, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Pterocarpus_indicus,_Burmese_rose_wood_tree_in_the_Penang_Botanic_Garden.jpg",
      },
    ],
  },
  {
    common_name: "Kalumpang",
    scientific_name: "Sterculia foetida",
    place: 5,
    featured: false,
    published: true,
    family: "Malvaceae",
    origin: "Native to South and Southeast Asia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A tall tree that reaches 20 metres or more, with smooth grey bark and branches that spread out flat in tiers. Its leaves are split like a hand into 7 to 9 leaflets and crowd at the branch tips. The dull, purplish flowers smell foul, and the large red fruits, about 10 centimetres long, hold 10 to 15 black seeds. It grows along seashores and in open forests at low and medium altitudes.",
    uses: [
      "Its oily seeds taste like cacao but can be slightly poisonous fresh.",
      "Seed oil was once burned in lamps.",
      "Bark fibre is twisted into cord, and the soft wood makes boxes.",
    ],
    trivia:
      "The plant explorer David Fairchild, who sniffed many of the world's worst-smelling flowers, judged this one the worst. One of its English names is skunk tree.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:825227-1",
      "https://www.stuartxchange.org/Kalumpang.html",
      "https://en.wikipedia.org/wiki/Sterculia_foetida",
    ],
    photos: [
      {
        src: "/images/plants/kalumpang-1.webp",
        alt: "Kalumpang: a spreading tree",
        credit: "Photo: Wendy Cutler, CC BY-SA 2.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sterculia-foetida-feuillage-15878689963_49f32da077_o.jpg",
      },
      {
        src: "/images/plants/kalumpang-2.webp",
        alt: "Kalumpang: a canopy with orange-brown foliage",
        credit: "Photo: Sunil D'Monte, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sterculia_foetida_112877016.jpg",
      },
    ],
  },
  // 6
  {
    common_name: "Banaba",
    scientific_name: "Lagerstroemia speciosa",
    place: 6,
    featured: true,
    published: true,
    family: "Lythraceae",
    origin: "Native to India to New Guinea",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A tree usually 5 to 10 metres tall, sometimes 20, with smooth grey to cream bark that peels off in flakes. It sheds its large leaves early in the year. Upright sprays up to 40 centimetres long carry crinkled mauve to purple flowers, 5 to 7.5 centimetres across. It grows mostly in secondary forests at low and medium altitudes, from the Batan Islands to the Sulu Archipelago.",
    uses: [
      "Leaves and fruits are brewed into herbal tea.",
      "Leaf decoctions are a traditional Philippine remedy for diabetes.",
      "Planted as an avenue tree; its timber resists termites.",
    ],
    trivia:
      "In English it is called queen's flower or queen crape myrtle. It has long been planted in Manila for its flowers.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:553618-1",
      "https://www.stuartxchange.org/Banaba.html",
    ],
    photos: [
      {
        src: "/images/plants/banaba-1.webp",
        alt: "Banaba: a tree in pink bloom",
        credit: "Photo: A. J. T. Johnsingh, WWF-India and NCF, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Lagerstroemia_speciosa,_Pride_of_India,_AJT_Johnsingh._P1010651.jpg",
      },
      {
        src: "/images/plants/banaba-2.webp",
        alt: "Banaba: a purple flower",
        credit: "Photo: Vinayaraj, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Lagerstroemia_speciosa_27.JPG",
      },
    ],
  },
  // 7
  {
    common_name: "Waling-Waling Orchid",
    scientific_name: "Vanda sanderiana",
    place: 7,
    featured: true,
    published: true,
    family: "Orchidaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Not assessed",
    categories: ["Native", "Endemic", "Orchids"],
    description:
      "A large orchid that grows on the trunks of forest trees instead of in soil. Its trough-shaped leaves are 15 to 30 centimetres long, and its flat flowers, up to about 10 centimetres tall, are lavender with yellow tints and a network of dull purple spots and veins. In the wild it lives mainly in Mindanao, on dipterocarp trunks below about 500 metres. Over-collecting has made it rare in the wild, and the Philippine government lists it as Critically Endangered.",
    uses: [
      "A parent of many Vanda hybrids grown around the world.",
      "Revered as a diwata, a spirit, by the Bagobo people.",
      "Propagated by tissue culture to keep it in cultivation.",
    ],
    trivia:
      "It is called the \"Queen of Philippine Orchids\", and the Philippine Orchid Society carries its image in its logo.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:661063-1",
      "https://www.stuartxchange.org/WalingWaling.html",
      "https://www.philippineplants.org/Families/Orchidaceae.html",
    ],
    photos: [
      {
        src: "/images/plants/waling-waling-orchid-1.webp",
        alt: "Waling-Waling Orchid: flowers with white petals and a brown-red lip",
        credit: "Photo: NasserHalaweh, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Orchidaceae_Vanda_sanderiana_1.1.jpg",
      },
      {
        src: "/images/plants/waling-waling-orchid-2.webp",
        alt: "Waling-Waling Orchid: a flowering plant against a dark background",
        credit: "Photo: Motohiro Sunouchi, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Vanda_sanderiana_(Rchb.f.)_Rchb.f.-_Gard._Chron.-_n.s.-_17-_588_(1882)._20241201_153841.jpg",
      },
    ],
  },
  {
    common_name: "Red Jade Vine",
    scientific_name: "Mucuna bennettii",
    place: 7,
    featured: false,
    published: true,
    family: "Fabaceae",
    origin: "Introduced from New Guinea",
    status_tag: "INTRODUCED",
    conservation_status: "Least Concern",
    categories: ["Vines"],
    description:
      "A large, fast-growing woody climber with glossy green leaves, each made of three oval leaflets. Long, cascading clusters of hooked, claw-shaped flowers in fiery red hang from its stems, and an older vine covers more ground and flowers more heavily. In the wild it grows from Sulawesi to Vanuatu, with New Guinea at the heart of its range.",
    uses: [
      "Grown in tropical gardens for its showy red flowers.",
      "Trained over pergolas and arbours, or up large trees.",
      "Gardeners propagate it from stem cuttings.",
    ],
    trivia:
      "Despite its name, it is not a close relative of the jade vine: it belongs to a different genus, Mucuna. It is named after the British botanist A. W. Bennett.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:509147-1",
      "https://www.nparks.gov.sg/florafaunaweb/flora/1/4/1457",
      "https://en.wikipedia.org/wiki/Mucuna_bennettii",
    ],
    model_path: "/models/plants/red-jade-vine.glb",
    model_poster_path: "/models/plants/red-jade-vine-poster.webp",
    hotspots: [
      {
        label: "Flower cluster",
        description: "Hooked, claw-shaped red flowers hang in long, cascading clusters.",
        x: 0.5,
        y: 0.62,
        z: 0.5,
      },
      {
        label: "Buds",
        description: "Flowers that have not opened yet, still tightly closed.",
        x: 0.28,
        y: 0.55,
        z: 0.5,
      },
    ],
    photos: [
      {
        src: "/images/plants/red-jade-vine-1.webp",
        alt: "Red Jade Vine: a hanging cluster of orange-red flowers",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Mucuna_bennettii_SF25268-01.jpg",
      },
      {
        src: "/images/plants/red-jade-vine-2.webp",
        alt: "Red Jade Vine: flower clusters hanging in the canopy",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Mucuna-bennettii-SF24228-01.jpg",
      },
    ],
  },
  // 8
  {
    // R1 D6: sample model from assets/source/jadevine-house.blend (object "world").
    common_name: "Jade Vine",
    scientific_name: "Strongylodon macrobotrys",
    place: 8,
    featured: true,
    published: true,
    family: "Fabaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Not assessed",
    categories: ["Native", "Endemic", "Vines"],
    description:
      "A woody vine whose stems, up to 2 centimetres thick and 18 metres long, twine through trees to reach the canopy. Each leaf has three leaflets, and mature vines hang out clusters of 75 or more claw-shaped, blue-green flowers that can reach 3 metres long. It grows beside streams in damp forests and ravines, up to about 1,000 metres, and flowers from January to June. The Philippine government lists it as Endangered.",
    uses: [
      "Grown in botanic gardens and conservatories around the world.",
      "Pollinated by bats, which hang upside down to drink its nectar.",
      "Hand-pollinated in greenhouses so that it sets fruit.",
    ],
    trivia:
      "The first specimens known to science were collected on the slopes of Mount Makiling in 1841, by the United States Exploring Expedition.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:519595-1",
      "https://www.philippineplants.org/Families/Fabaceae.html",
      "https://en.wikipedia.org/wiki/Strongylodon_macrobotrys",
    ],
    model_path: "/models/plants/jade-vine.glb",
    model_poster_path: "/models/plants/jade-vine-poster.webp",
    hotspots: [],
    photos: [
      {
        src: "/images/plants/jade-vine-1.webp",
        alt: "Jade Vine: a hanging cluster of turquoise flowers",
        credit: "Photo: Rhododendrites, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Jade_vine_(70200).jpg",
      },
      {
        src: "/images/plants/jade-vine-2.webp",
        alt: "Jade Vine: turquoise flower clusters",
        credit: "Photo: Photograph by Mike Peel (www.mikepeel.net)., CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:At_Royal_Botanic_Gardens,_Kew_2024_204.jpg",
      },
    ],
  },
  {
    common_name: "Philippine Ground Orchid",
    scientific_name: "Spathoglottis plicata",
    place: 8,
    featured: false,
    published: true,
    family: "Orchidaceae",
    origin: "Native to tropical Asia and the Pacific",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Orchids"],
    description:
      "An orchid that grows in the ground, forming tall clumps of crowded pseudobulbs, each with three or four long, pleated leaves. A hairy flowering stem 50 to 100 centimetres tall carries up to forty pink to purple flowers. It grows in sunny, moist places near streams and seepages, and has been found in almost every Philippine province, up to about 1,500 metres.",
    uses: [
      "A hardy, fast-growing orchid for tropical gardens.",
      "Breeders cross it with mountain species that are harder to grow.",
      "Selected forms have mauve, pale mauve or pure white flowers.",
    ],
    trivia:
      "Its name plicata is Latin for \"folded\". The first Spathoglottis hybrid, 'Primrose', was made from it in 1932 by the botanist R. E. Holttum.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:658073-1",
      "https://www.philippineplants.org/Families/Orchidaceae.html",
      "https://en.wikipedia.org/wiki/Spathoglottis_plicata",
    ],
    photos: [
      {
        src: "/images/plants/philippine-ground-orchid-1.webp",
        alt: "Philippine Ground Orchid: a plant with pink-purple flowers",
        credit: "Photo: Obsidian Soul, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Spathoglottis_plicata_(Philippine_ground_orchid)_1.jpg",
      },
      {
        src: "/images/plants/philippine-ground-orchid-2.webp",
        alt: "Philippine Ground Orchid: a pink flower close up",
        credit: "Photo: Filo gèn', CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Spathoglottis_plicata,_flower.jpg",
      },
    ],
  },
  // 9
  {
    common_name: "Philippine Dutchman's Pipe",
    scientific_name: "Aristolochia acuminata",
    place: 9,
    featured: true,
    published: true,
    family: "Aristolochiaceae",
    origin: "Native to tropical Asia and northern Australia",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Vines"],
    description:
      "A slender, partly woody vine with pointed leaves, 6 to 25 centimetres long, that are heart-shaped at the base. Its curved, pipe-shaped flowers are purplish, with a swollen base and a slanting yellow-and-purple mouth. The seed capsules hang from long stalks. It climbs over shrubs and trees in thickets and lowland forests throughout the Philippines.",
    uses: [
      "Caterpillars of the common birdwing butterfly feed on its leaves.",
      "Also a food plant of the common rose butterfly.",
      "Used in folk remedies, but Aristolochia plants can damage the kidneys.",
    ],
    trivia:
      "It is still widely known by its old name, Aristolochia tagala; botanists now treat it as Aristolochia acuminata.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:92718-1",
      "https://www.stuartxchange.org/Timbangan.html",
      "https://en.wikipedia.org/wiki/Aristolochia_tagala",
    ],
    photos: [
      {
        src: "/images/plants/philippine-dutchman-s-pipe-1.webp",
        alt: "Philippine Dutchman's Pipe: a vine climbing a trellis",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Aristolochia-acuminata-SF24182-01.jpg",
      },
      {
        src: "/images/plants/philippine-dutchman-s-pipe-2.webp",
        alt: "Philippine Dutchman's Pipe: the hooked flower",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Aristolochia-acuminata-SF25058-02.jpg",
      },
    ],
  },
  {
    common_name: "Kapal-kapal",
    scientific_name: "Calotropis gigantea",
    place: 9,
    featured: false,
    published: true,
    family: "Apocynaceae",
    origin: "Introduced from tropical Asia",
    status_tag: "INTRODUCED",
    conservation_status: "Not assessed",
    categories: ["Medicinal"],
    description:
      "A large shrub, 2 to 4 metres tall, with thick, pale leaves that are cottony underneath and an acrid, milky sap. Its waxy white or lilac flowers have five pointed petals around a small raised crown in the centre. The curved pods release seeds with tufts of silky white hair that float away on the wind. In the Philippines it is grown around homes for its flowers.",
    uses: [
      "Its flowers host many insects and butterflies.",
      "Flowers are strung into rosaries.",
      "Bark fibre was made into bowstrings, nets and fishing lines.",
    ],
    trivia:
      "Its English name, crown flower, matches the small crown that rises from the centre of each bloom.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:95173-1",
      "https://www.stuartxchange.org/Kapal-kapal.html",
      "https://en.wikipedia.org/wiki/Calotropis_gigantea",
    ],
    photos: [
      {
        src: "/images/plants/kapal-kapal-1.webp",
        alt: "Kapal-kapal: a shrub with a flower cluster",
        credit: "Photo: Vengolis, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Calotropis_gigantea_3137.jpg",
      },
      {
        src: "/images/plants/kapal-kapal-2.webp",
        alt: "Kapal-kapal: a flower seen close up",
        credit: "Photo: Sandipoutsider, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:The_side_view_of_Giant_Milkweed_(Calotropis_gigantea)_(%E0%A6%86%E0%A6%95%E0%A6%A8%E0%A7%8D%E0%A6%A6)_flower_WLB_DSC_0255.jpg",
      },
    ],
  },
  // 10
  {
    common_name: "Santol",
    scientific_name: "Sandoricum koetjape",
    place: 10,
    featured: true,
    published: true,
    family: "Meliaceae",
    origin: "Native to Malaya through New Guinea",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A tree up to 20 metres tall whose leaves are each made of three large leaflets, softly hairy when young. Small greenish-yellow flowers are followed by round, slightly flattened fruits, 4 to 6 centimetres across, that turn yellow-orange when ripe. Inside, large seeds are wrapped in a sweet, translucent pulp. It is planted throughout the Philippines and grows wild in secondary forests.",
    uses: [
      "Fruit is eaten fresh, spiced, or cooked into preserves.",
      "Unripe fruit gives sinigang, the Filipino sour soup, its sourness.",
      "Its light hardwood is used for joinery, tool handles and carvings.",
    ],
    trivia:
      "In English it is called cotton fruit or lolly fruit. The Ayta of Porac, Pampanga, rub its mashed leaves on the skin to keep biting insects away.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:579210-1",
      "https://www.stuartxchange.org/Santol.html",
    ],
    photos: [
      {
        src: "/images/plants/santol-1.webp",
        alt: "Santol: foliage with young fruit",
        credit: "Photo: Татьяна Максимова, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sandoricum_koetjape_251714778.jpg",
      },
      {
        src: "/images/plants/santol-2.webp",
        alt: "Santol: ripe yellow fruit",
        credit: "Photo: portioid, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sandoricum_koetjape_296681664.jpg",
      },
    ],
  },
  {
    common_name: "Lanzones",
    scientific_name: "Lansium domesticum",
    place: 10,
    featured: false,
    published: true,
    family: "Meliaceae",
    origin: "Native to Southeast Asia",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "A tree usually 4 to 15 metres tall, with leaves of 5 to 7 pointed leaflets. Small yellow flowers grow in spikes straight from the trunk and larger branches, and the round, yellowish fruits hang in bunches. Under a thin, tough skin with milky sap, the translucent flesh splits into five segments around bitter seeds. It is grown for its fruit in Luzon, especially in Laguna and Quezon, and grows wild in Mindanao and Basilan.",
    uses: [
      "Fruit is eaten fresh, candied, or preserved in syrup.",
      "Dried peels are burned to give off a smoke that repels mosquitoes.",
      "Its tough, durable wood is used for tools and handles.",
    ],
    trivia:
      "It was long sold under the name Lansium parasiticum, a name that botanists found belongs to a different tree. Its accepted name is Lansium domesticum.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:578879-1",
      "https://www.stuartxchange.org/Lansones.html",
      "https://en.wikipedia.org/wiki/Lansium_domesticum",
    ],
    photos: [
      {
        src: "/images/plants/lanzones-1.webp",
        alt: "Lanzones: fruit clusters hanging from a branch",
        credit: "Photo: Mike Gonzalez (TheCoffee), CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Lanzones.jpg",
      },
      {
        src: "/images/plants/lanzones-2.webp",
        alt: "Lanzones: a bunch of harvested fruit",
        credit: "Photo: Dr. Alexey Yakovlev, CC BY-SA 2.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Lansium_domesticum_(Meliaceae)_%E2%80%93_langsat_(49970785386).jpg",
      },
    ],
  },
  // 11
  {
    common_name: "Lagundi",
    scientific_name: "Vitex negundo",
    place: 11,
    featured: true,
    published: true,
    family: "Lamiaceae",
    origin: "Introduced from mainland Asia and East Africa",
    status_tag: "INTRODUCED",
    conservation_status: "Least Concern",
    categories: ["Medicinal"],
    description:
      "An upright, branching shrub or small tree, 2 to 5 metres tall, with leaves split like a hand into five pointed leaflets, sometimes three. Long sprays of small blue to lavender flowers appear at the branch tips through most of the year, followed by small black fruits. It is common across the Philippines in thickets and waste places at low and medium altitudes.",
    uses: [
      "Approved by the Department of Health as a herbal cough remedy.",
      "Leaves are placed among clothes and books to keep insects away.",
      "Young stems are woven into baskets.",
    ],
    trivia:
      "In India, where it is called nirgundi, it is held sacred and used in religious rites.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:865894-1",
      "https://www.stuartxchange.org/Lagundi.html",
      "https://en.wikipedia.org/wiki/Vitex_negundo",
    ],
    photos: [
      {
        src: "/images/plants/lagundi-1.webp",
        alt: "Lagundi: a plant with pale blue flowers",
        credit: "Photo: Alex Abair, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Vitex_negundo_306708062.jpg",
      },
      {
        src: "/images/plants/lagundi-2.webp",
        alt: "Lagundi: compound leaves with five leaflets",
        credit: "Photo: Alex Abair, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Vitex_negundo_415168109.jpg",
      },
    ],
  },
  {
    common_name: "Sambong",
    scientific_name: "Blumea balsamifera",
    place: 11,
    featured: false,
    published: true,
    family: "Asteraceae",
    origin: "Native to tropical Asia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A half-woody shrub, 1 to 4 metres tall, covered in soft hairs and strongly aromatic. Its long, toothed leaves are 7 to 20 centimetres long, and from February to April it bears loose sprays of small yellow flower heads. It grows in open fields, grasslands and waste ground at low and medium altitudes throughout the Philippines.",
    uses: [
      "Promoted by the health department as a diuretic and for kidney stones.",
      "Leaf tea is a traditional remedy for colds and coughs.",
      "Leaves are burned or hung indoors to repel biting insects.",
    ],
    trivia:
      "In English it is called ngai camphor or blumea camphor. In the Visayas it is known as bukadkad or gabon.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:185502-1",
      "https://www.stuartxchange.org/Sambong.html",
      "https://en.wikipedia.org/wiki/Blumea_balsamifera",
    ],
    photos: [
      {
        src: "/images/plants/sambong-1.webp",
        alt: "Sambong: a leafy plant",
        credit: "Photo: Daramlagon, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Lakad-bulan_-_Blumea_balsamifera_(Philippines).jpg",
      },
      {
        src: "/images/plants/sambong-2.webp",
        alt: "Sambong: leaves and flower heads",
        credit: "Photo: David E Mead, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sambong_(Blumea_balsamifera).jpg",
      },
    ],
  },
  {
    common_name: "Akapulko",
    scientific_name: "Senna alata",
    place: 11,
    featured: false,
    published: true,
    family: "Fabaceae",
    origin: "Introduced from tropical America",
    status_tag: "INTRODUCED",
    conservation_status: "Least Concern",
    categories: ["Medicinal"],
    description:
      "A coarse, branching shrub, 1.5 to 3 metres tall, with large leaves of 16 to 28 rounded leaflets on an orange stalk. Upright spikes of golden-yellow flowers rise above the leaves, and the dark, winged pods each hold 50 to 60 flat seeds. It is common in settled areas at low and medium altitudes throughout the Philippines.",
    uses: [
      "Leaf juice is a traditional remedy for ringworm and itchy skin.",
      "Leaf and flower decoctions are used in folk medicine for coughs.",
      "Planted as an ornamental for its yellow flower spikes.",
    ],
    trivia: "Its English names include ringworm bush, candle bush and emperor's candlesticks.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:1192167-2",
      "https://www.stuartxchange.org/Akapulko.html",
      "https://en.wikipedia.org/wiki/Senna_alata",
    ],
    photos: [
      {
        src: "/images/plants/akapulko-1.webp",
        alt: "Akapulko: a tall yellow flower spike",
        credit: "Photo: Ajaykuyiloor (talk), CC BY 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Senna_alata_01.jpg",
      },
      {
        src: "/images/plants/akapulko-2.webp",
        alt: "Akapulko: a plant with pinnate leaves",
        credit: "Photo: Nativeplants garden, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Senna_alata_8.jpg",
      },
    ],
  },
  // 12
  {
    common_name: "Dao",
    scientific_name: "Dracontomelon dao",
    place: 12,
    featured: true,
    published: true,
    family: "Anacardiaceae",
    origin: "Native to tropical Asia and the western Pacific",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A large forest tree that grows 30 metres or taller, with a trunk a metre or more across. Its leaves are made of 5 to 7 pairs of smooth leaflets, and small, fragrant white flowers hang in loose sprays. The round fruits, 2 to 3 centimetres across, turn from green to yellow. Once common in forests throughout the Philippines, it is now becoming rare.",
    uses: [
      "Also called paldao, its wood is used for veneer and furniture.",
      "Its sour fruit is eaten fresh or cooked; the seed kernel too.",
      "Planted as a shade tree and along roads.",
    ],
    trivia: "In English it is called Pacific walnut. The Ayta call it lamyo.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:69546-1",
      "https://www.stuartxchange.org/Dao.html",
    ],
    photos: [
      {
        src: "/images/plants/dao-1.webp",
        alt: "Dao: a young tree with a fan of pinnate leaves",
        credit: "Photo: Bibamwen, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Dracontomelon_dao_jeune_plan.jpg",
      },
      {
        src: "/images/plants/dao-2.webp",
        alt: "Dao: the buttress at the base of a mature trunk",
        credit: "Photo: Bibamwen, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Dracontomelon_dao_racines_palettes_Laos.jpg",
      },
    ],
  },
  // 13
  {
    // R1 D6: sample model from assets/source/sample-plants-multiple.blend (object "world.002").
    common_name: "Medinilla",
    scientific_name: "Medinilla magnifica",
    place: 13,
    featured: true,
    published: true,
    family: "Melastomataceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Not assessed",
    categories: ["Native", "Endemic"],
    description:
      "A shrub up to 3 metres tall that usually grows perched in the forks of large trees, rooting in the leaf litter and moss that collect there. Its firm, leathery leaves are 20 to 30 centimetres long. Hanging flower sprays up to 50 centimetres long carry large pink bracts and small pink to violet flowers, followed by violet berries. It grows in lowland to montane forests from about 300 to 1,800 metres, and the Philippine government lists it as Critically Endangered.",
    uses: [
      "A popular ornamental, grown as a houseplant in cooler countries.",
      "Parent of many cultivars and hybrids prized by plant collectors.",
      "Holds the Royal Horticultural Society's Award of Garden Merit.",
    ],
    trivia:
      "King Baudouin of Belgium grew it in his royal greenhouses, and it appeared on the Belgian 10,000-franc banknote.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:570289-1",
      "https://www.philippineplants.org/Families/Melastomataceae.html",
      "https://en.wikipedia.org/wiki/Medinilla_magnifica",
    ],
    model_path: "/models/plants/medinilla.glb",
    model_poster_path: "/models/plants/medinilla-poster.webp",
    hotspots: [],
    photos: [
      {
        src: "/images/plants/medinilla-1.webp",
        alt: "Medinilla: a hanging flower cluster with pink bracts",
        credit: "Photo: Rhododendrites, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Medinilla_magnifica_(70487).jpg",
      },
      {
        src: "/images/plants/medinilla-2.webp",
        alt: "Medinilla: a plant in bloom in a greenhouse",
        credit: "Photo: Mokkie, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Rose_Grape_(Medinilla_magnifica)_3.jpg",
      },
    ],
  },
  // 14
  {
    common_name: "Sampaguita",
    scientific_name: "Jasminum sambac",
    place: 14,
    featured: true,
    published: true,
    family: "Oleaceae",
    origin: "Introduced from India and the eastern Himalaya",
    status_tag: "INTRODUCED",
    conservation_status: "Not assessed",
    categories: ["Medicinal"],
    description:
      "A sprawling evergreen shrub, usually under 2 metres tall, with glossy, oval leaves 6 to 12 centimetres long. Its pure white flowers open singly or in threes and are strongly fragrant. A double-flowered form, called kampupot, is less fragrant. It is grown throughout the Philippines but does not grow wild here.",
    uses: [
      "Flowers are used to make jasmine tea.",
      "A fragrant ingredient in perfumes.",
      "Flower or leaf decoctions are a folk remedy for fever and cough.",
    ],
    trivia:
      "Sampaguita is the national flower of the Philippines and one of Indonesia's three national flowers. Its name is said to come from sumpa kita, \"I promise you\".",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:609755-1",
      "https://www.stuartxchange.org/Sampaguita.html",
      "https://en.wikipedia.org/wiki/Jasminum_sambac",
    ],
    photos: [
      {
        src: "/images/plants/sampaguita-1.webp",
        alt: "Sampaguita: double white flowers",
        credit: "Photo: Taken by Fanghong, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:JasminumSambac.jpg",
      },
      {
        src: "/images/plants/sampaguita-2.webp",
        alt: "Sampaguita: a potted shrub with white flowers",
        credit: "Photo: Dinkun Chen, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Jasminum_sambac_in_China.jpg",
      },
    ],
  },
  {
    common_name: "Santan",
    scientific_name: "Ixora coccinea",
    place: 14,
    featured: false,
    published: true,
    family: "Rubiaceae",
    origin: "Introduced from South Asia and Indochina",
    status_tag: "INTRODUCED",
    conservation_status: "Not assessed",
    categories: ["Medicinal"],
    description:
      "An upright, smooth shrub, 2 to 3 metres tall, with stiff, oblong leaves on very short stalks. Dense heads of small red or pink flowers, each a slender tube with spreading lobes, sit at the branch tips. Small, round reddish fruits follow. In the Philippines it is grown for ornament and hedges and does not grow wild.",
    uses: [
      "Planted as a flowering hedge and in garden beds.",
      "Root decoctions are a Philippine folk remedy for nausea and hiccups.",
      "The plant yields a natural dye.",
    ],
    trivia:
      "In English it is called jungle flame or red ixora. Garden santan also comes in yellow, pink and orange forms, some of them dwarfs.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:753844-1",
      "https://www.stuartxchange.org/Santan.html",
      "https://en.wikipedia.org/wiki/Ixora_coccinea",
    ],
    photos: [
      {
        src: "/images/plants/santan-1.webp",
        alt: "Santan: a cluster of red flowers",
        credit: "Photo: Challiyan at Malayalam Wikipedia, CC BY-SA 2.5, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:%E0%B4%9A%E0%B5%86%E0%B4%A4%E0%B5%8D%E0%B4%A4%E0%B4%BF%E0%B4%AA%E0%B5%8D%E0%B4%AA%E0%B5%82.jpg",
      },
      {
        src: "/images/plants/santan-2.webp",
        alt: "Santan: pink-red flower heads above glossy leaves",
        credit: "Photo: Wilfredo Rodríguez (Wilfredor), CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ixora_coccinea_(Rubiaceae).jpg",
      },
    ],
  },
  // 15
  {
    common_name: "Kamagong",
    scientific_name: "Diospyros blancoi",
    place: 15,
    featured: true,
    published: true,
    family: "Ebenaceae",
    origin: "Native to the Philippines, Taiwan and Borneo",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "An evergreen tree, usually 7 to 15 metres tall and sometimes 20, with a cone-shaped crown. Its leathery, oblong leaves are glossy dark green above and silvery-hairy below, and the young leaves are pink. The round fruit, up to 10 centimetres across, is covered in velvety reddish-brown hairs over creamy flesh. It grows in forests at low and medium altitudes and is planted along roads and in parks.",
    uses: [
      "Its very hard, dark wood is used for furniture and carving.",
      "Made into eskrima sticks and other martial arts training weapons.",
      "The fruit is eaten once its hairy skin is rubbed off.",
    ],
    trivia:
      "The fruit, called mabolo or velvet apple, has a scent and taste likened to peaches. The wood is so dense that it is sometimes called ironwood.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:322146-1",
      "https://www.stuartxchange.org/Mabolo.html",
      "https://en.wikipedia.org/wiki/Diospyros_blancoi",
    ],
    photos: [
      {
        src: "/images/plants/kamagong-1.webp",
        alt: "Kamagong: a fruit held in the hand",
        credit: "Photo: Symoum Syfullah Priyo, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Diospyros_blancoi_or_Velvet_apple.jpg",
      },
      {
        src: "/images/plants/kamagong-2.webp",
        alt: "Kamagong: glossy green leaves",
        credit: "Photo: Sus scrofa, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Diospyros_blancoi_412876949.jpg",
      },
    ],
  },
  {
    common_name: "Philippine Teak",
    scientific_name: "Tectona philippinensis",
    place: 15,
    featured: false,
    published: true,
    family: "Lamiaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDANGERED",
    conservation_status: "Endangered",
    categories: ["Native", "Endemic", "Endangered"],
    description:
      "A deciduous tree up to 15 metres tall, with thin, flaky bark. Its oval leaves, 8 to 15 centimetres long, are smooth above and white and warty underneath, and in summer it bears masses of bluish to lilac flowers. It grows only in a few lowland thickets and secondary forests: around San Juan and Lobo in Batangas, on Ilin Island off Mindoro, and on Negros.",
    uses: [
      "Its wood is used for heavy construction.",
      "Planted in native-tree gardens for its lilac summer flowers.",
      "A conservation priority, with a very small wild range.",
    ],
    trivia:
      "Its folk name malabayabas refers to its flaky bark, which looks like a guava's. The genus name Tectona comes from the Greek word for carpenter.",
    references: [
      "https://www.philippineplants.org/Families/Lamiaceae.html",
      "https://uses.plantnet-project.org/en/Tectona_philippinensis_(PROSEA)",
      "https://theatercomplex.upd.edu.ph/washingtonsycip/philippine-teak/",
    ],
    photos: [
      {
        src: "/images/plants/philippine-teak-1.webp",
        alt: "Philippine Teak: a tree in its forest setting",
        credit: "Photo: Paul Christian B. Yang-ed, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Philippine_Teak_(Tectona_philippinensis)--an_endangered_and_endemic_tree_01.jpg",
      },
      {
        src: "/images/plants/philippine-teak-2.webp",
        alt: "Philippine Teak: a slender trunk and canopy",
        credit: "Photo: Paul Christian B. Yang-ed, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Philippine_Teak_(Tectona_philippinensis)--an_endangered_and_endemic_tree_02.jpg",
      },
    ],
  },
  // 16
  {
    common_name: "Torch Ginger",
    scientific_name: "Etlingera elatior",
    place: 16,
    featured: true,
    published: true,
    family: "Zingiberaceae",
    origin: "Introduced from Thailand, Malaysia and Indonesia",
    status_tag: "INTRODUCED",
    conservation_status: "Data Deficient",
    categories: ["Medicinal"],
    description:
      "A large, clumping ginger whose leafy shoots grow 3 to 6 metres tall from an underground rhizome, with leathery leaves up to 85 centimetres long. The flower heads rise on separate, leafless stalks straight from the ground. Each opens into a torch of waxy pink to red bracts up to 25 centimetres across. In the Philippines it is grown as an ornamental and has run wild in a few places in Mindanao.",
    uses: [
      "Its flower buds are a cooking ingredient across Southeast Asia.",
      "The showy flower heads are used in cut-flower arrangements.",
      "In Malaysia, the fruit is a folk remedy for earache.",
    ],
    trivia:
      "Its many names include Philippine wax flower, porcelain rose and, in Malay, bunga kantan.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:942355-1",
      "https://www.stuartxchange.org/TorchGinger.html",
      "https://en.wikipedia.org/wiki/Etlingera_elatior",
    ],
    photos: [
      {
        src: "/images/plants/torch-ginger-1.webp",
        alt: "Torch Ginger: a red-pink torch flower head",
        credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Etlingera_elatior_kz01.jpg",
      },
      {
        src: "/images/plants/torch-ginger-2.webp",
        alt: "Torch Ginger: flower heads among tall leafy stems",
        credit: "Photo: Moon rabbit 365, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Etlingera_elatior_in_St.Lucia_(by_Moon_rabbit_365).jpg",
      },
    ],
  },
  {
    common_name: "Luya",
    scientific_name: "Zingiber officinale",
    place: 16,
    featured: false,
    published: true,
    family: "Zingiberaceae",
    origin: "Introduced from the eastern Himalaya and China",
    status_tag: "INTRODUCED",
    conservation_status: "Data Deficient",
    categories: ["Medicinal"],
    description:
      "An upright herb, 40 centimetres to 1 metre tall, that grows from a thick, strongly aromatic underground stem, the rhizome. Its narrow leaves, 15 to 25 centimetres long, sit in two rows along the leafy stems. Separate flowering stalks carry a cone-shaped spike of pale green bracts with small greenish-yellow flowers marked with purple. It is grown throughout the Philippines but rarely runs wild.",
    uses: [
      "The rhizome is a common spice, used fresh or dried.",
      "Brewed into salabat, a ginger tea traditionally taken for sore throats.",
      "Pounded rhizome is a folk remedy rubbed on rheumatic joints.",
    ],
    trivia:
      "Ginger, or luya, gives its name to its family, Zingiberaceae, which also includes turmeric, cardamom and galangal.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:798372-1",
      "https://www.stuartxchange.org/Luya.html",
      "https://en.wikipedia.org/wiki/Ginger",
    ],
    photos: [
      {
        src: "/images/plants/luya-1.webp",
        alt: "Luya: a clump of leafy stems above the rhizomes",
        credit: "Photo: Steffen Bauer (www.saatpilot.de), CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Zingiber_officinale_(ginger),_ginger_clump_with_leafy_stems_and_a_pale_rhizome_visible_at_the_soil_surface_(SaatPilot).jpg",
      },
      {
        src: "/images/plants/luya-2.webp",
        alt: "Luya: upright leafy shoots",
        credit: "Photo: Steffen Bauer (www.saatpilot.de), CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Zingiber_officinale_(ginger),_clump_of_upright_leafy_shoots_with_narrow_leaves_(SaatPilot).jpg",
      },
    ],
  },
  // 17
  {
    common_name: "Pugahan",
    scientific_name: "Caryota cumingii",
    place: 17,
    featured: true,
    published: true,
    family: "Arecaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Least Concern",
    categories: ["Native", "Endemic"],
    description:
      "A fishtail palm, whose leaves are divided twice and end in jagged, wedge-shaped leaflets that look like a fish's tail. It grows wild only in the Philippines, from Luzon to Palawan, Mindanao and Tawi-Tawi. Its home is forest from sea level up to about 900 metres, and it is sometimes planted as an ornamental.",
    uses: [
      "Planted as an ornamental palm in gardens and parks.",
      "Its trunk wood is counted among Southeast Asia's palm timbers.",
      "Related fishtail palms are tapped for sugar sap and sago.",
    ],
    trivia:
      "Fishtail palms are among the few palms with leaves divided twice. Pugahan seeds are slow starters: they may take ten months to begin germinating.",
    references: [
      "https://www.philippineplants.org/Families/Arecaceae.html",
      "https://uses.plantnet-project.org/en/Caryota_(PROSEA)",
      "https://en.wikipedia.org/wiki/Caryota",
    ],
    photos: [
      {
        src: "/images/plants/pugahan-1.webp",
        alt: "Pugahan: a dense cluster of fruits",
        credit: "Photo: ANNE LOTTE, CC BY 2.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Natur_(15450133435).jpg",
      },
    ],
  },
  {
    common_name: "Kaong",
    scientific_name: "Arenga pinnata",
    place: 17,
    featured: false,
    published: true,
    family: "Arecaceae",
    origin: "Native to Southeast Asia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A single-trunked feather palm, 12 to 20 metres tall, with a trunk about 40 centimetres thick. Its leaves reach 6 to 8.5 metres long, with 100 or more narrow leaflets on each side that are pale underneath, and the leaf bases are wrapped in coarse black fibre. Long hanging flower clusters give way to round fruits about 5 centimetres across. It grows near towns and in some forests, never far from where people live.",
    uses: [
      "Young seeds are boiled with sugar into the sweet called kaong.",
      "Sap from the flower stalk makes palm sugar, vinegar and drinks.",
      "Black fibre from the leaf bases makes rope and thatch.",
    ],
    trivia:
      "In English it is called sugar palm. Its black leaf-base fibre, kabo-negro, holds up in salt water, so it was used for ships' rope and fishing nets.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:664261-1",
      "https://www.stuartxchange.org/Kaong.html",
    ],
    photos: [
      {
        src: "/images/plants/kaong-1.webp",
        alt: "Kaong: the trunk of the palm",
        credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Arenga_pinnata_kz01.jpg",
      },
      {
        src: "/images/plants/kaong-2.webp",
        alt: "Kaong: a palm above a coastal hillside",
        credit: "Photo: Oleg Kosterin, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Arenga_pinnata_103590492.jpg",
      },
    ],
  },
  // 18
  {
    common_name: "Apitong",
    scientific_name: "Dipterocarpus grandiflorus",
    place: 18,
    featured: true,
    published: true,
    family: "Dipterocarpaceae",
    origin: "Native to South and Southeast Asia",
    status_tag: "ENDANGERED",
    conservation_status: "Endangered",
    categories: ["Native", "Medicinal", "Endangered"],
    description:
      "A large, resinous forest tree about 40 metres tall or more, with a straight, round trunk that can stay free of branches for 30 metres. Its leathery, oval leaves are 10 to 20 centimetres long, and its large, fragrant flowers are rose-coloured. Each fruit carries two long wings. In the Philippines it is often a dominant tree of lowland dipterocarp forests up to about 700 metres.",
    uses: [
      "Its timber, sold as keruing, goes into construction, flooring and plywood.",
      "Its oily resin waterproofs boats and baskets and varnishes walls.",
      "Bark decoctions are a folk remedy for rheumatism.",
    ],
    trivia:
      "Its genus name, Dipterocarpus, is Greek for \"two-winged fruit\", and grandiflorus is Latin for \"large flowers\".",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:320683-1",
      "https://www.stuartxchange.org/Apitong.html",
      "https://en.wikipedia.org/wiki/Dipterocarpus_grandiflorus",
    ],
    photos: [
      {
        src: "/images/plants/apitong-1.webp",
        alt: "Apitong: a fallen pink flower held in the hand",
        credit: "Photo: amkamal12 (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/74020673",
      },
      {
        src: "/images/plants/apitong-2.webp",
        alt: "Apitong: a winged fruit on the ground",
        credit: "Photo: pjeganathan (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/347467916",
      },
    ],
  },
  {
    common_name: "White Lauan",
    scientific_name: "Pentacme contorta",
    place: 18,
    featured: false,
    published: true,
    family: "Dipterocarpaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Least Concern",
    categories: ["Native", "Endemic"],
    description:
      "A very large forest tree, up to 50 metres tall and nearly 2 metres across, with a flat, open, irregular crown. Its smooth, pointed oval leaves are 10 to 14.5 centimetres long. Each nut-like fruit carries five wings of different lengths, the longest up to 13 centimetres. It grows only in the Philippines, from the Babuyan Islands to Mindanao, in lowland forests up to about 985 metres, and the Philippine government lists it as Vulnerable.",
    uses: [
      "Its light, soft wood is made into plywood and veneer.",
      "Used for furniture, interior joinery, boxes and crates.",
      "Also processed into particle board and fibreboard.",
    ],
    trivia:
      "In Tagalog it is lauan-puti, \"white lauan\". It was long known as Shorea contorta; botanists now place it in the genus Pentacme.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:321151-1",
      "https://www.philippineplants.org/Families/Dipterocarpaceae.html",
      "https://www.stuartxchange.org/LauanPuti.html",
    ],
    photos: [
      {
        src: "/images/plants/white-lauan-1.webp",
        alt: "White Lauan: a young seedling in the nursery",
        credit: "Photo: JDipterocarpus, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Shorea_contorta333.jpg",
      },
      {
        src: "/images/plants/white-lauan-2.webp",
        alt: "White Lauan: seedlings in the nursery with a name label",
        credit: "Photo: JDipterocarpus, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Shorea_contorta68.jpg",
      },
    ],
  },
  // 19
  {
    common_name: "Kawayan Tinik",
    scientific_name: "Bambusa spinosa",
    place: 19,
    featured: true,
    published: true,
    family: "Poaceae",
    origin: "Native to the Malay Archipelago",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "A tall, clumping bamboo whose stems reach 10 to 25 metres high and 8 to 15 centimetres across, arching at the top. The base of each clump is guarded by a dense tangle of stiff, spiny side branches. It flowers only rarely, mostly after a clump has been damaged by fire or heavy cutting. It is the most common bamboo of settled lowlands across the Philippines.",
    uses: [
      "The most widely used bamboo for houses, furniture and utensils.",
      "Young shoots are boiled and eaten as a vegetable.",
      "Planted as a living fence and to protect riverbanks from erosion.",
    ],
    trivia:
      "It is the only spiny bamboo in the Philippines, hence its English name, thorny bamboo. It is also known by an older scientific name, Bambusa blumeana.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:1043127-2",
      "https://www.stuartxchange.org/Kauayan.html",
      "https://en.wikipedia.org/wiki/Bambusa_spinosa",
    ],
    photos: [
      {
        src: "/images/plants/kawayan-tinik-1.webp",
        alt: "Kawayan Tinik: a clump of thorny bamboo beside water",
        credit: "Photo: BreakdownDiode, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Bambusa_blumeana.jpg",
      },
      {
        src: "/images/plants/kawayan-tinik-2.webp",
        alt: "Kawayan Tinik: dense foliage of the clump",
        credit: "Photo: Wibowo Djatmiko (Wie146), CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Bambus_blumean_160603-59102_ponr.JPG",
      },
    ],
  },
  {
    common_name: "Giant Bamboo",
    scientific_name: "Dendrocalamus asper",
    place: 19,
    featured: false,
    published: true,
    family: "Poaceae",
    origin: "Native to tropical Asia",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native"],
    description:
      "A massive clumping bamboo with upright stems 20 to 30 metres tall and 8 to 20 centimetres thick, nodding at the tips. Young stems are covered in fine, velvety golden-brown hairs, and the lowest nodes sprout aerial roots. Its stem walls are up to 3.6 centimetres thick and sometimes almost solid at the base. In the Philippines it is planted and grows wild from the lowlands up to 1,500 metres.",
    uses: [
      "Its strong, thick-walled stems are used to build houses and bridges.",
      "Tender young shoots are eaten as a vegetable.",
      "Stem sections serve as water containers and cooking pots.",
    ],
    trivia:
      "In the Philippines it is called bukawe in Tagalog, botong in Bikol and butong in the Visayas. In China it is known as dragon bamboo.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:397862-1",
      "https://uses.plantnet-project.org/en/Dendrocalamus_asper_(PROSEA)",
      "https://en.wikipedia.org/wiki/Dendrocalamus_asper",
    ],
    photos: [
      {
        src: "/images/plants/giant-bamboo-1.webp",
        alt: "Giant Bamboo: thick culms at the base of a clump",
        credit: "Photo: Daderot, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Dendrocalamus_asper_-_McKee_Botanical_Garden_-_Vero_Beach,_Florida_-_DSC03214.jpg",
      },
      {
        src: "/images/plants/giant-bamboo-2.webp",
        alt: "Giant Bamboo: a tall clump along a path",
        credit: "Photo: Daderot, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Dendrocalamus_asper_%27Betung_Hitam%27_-_Marie_Selby_Botanical_Gardens_-_Sarasota,_Florida_-_DSC01212.jpg",
      },
    ],
  },
  // 20
  {
    common_name: "Rafflesia",
    scientific_name: "Rafflesia lagascae",
    place: 20,
    featured: true,
    published: true,
    family: "Rafflesiaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Not assessed",
    categories: ["Native", "Endemic"],
    description:
      "A parasitic plant with no stem, leaves or roots of its own. It lives hidden inside the stems and roots of Tetrastigma vines and shows itself only when its buds break through. Its fleshy flower is 11 to 24 centimetres across, small for a Rafflesia. It grows only on Luzon, in lowland and hill forests from 50 to about 1,100 metres, and the Philippine government lists it as Vulnerable.",
    uses: [
      "Draws hikers up Mount Makiling hoping to see it bloom.",
      "Its flowers attract blowflies, which carry its pollen.",
      "The most common Rafflesia species in the Philippines.",
    ],
    trivia:
      "Before 2013 it was often recorded as Rafflesia manillana, a species now known only from Samar. Locally it is called malaboô.",
    references: [
      "https://www.philippineplants.org/Families/Rafflesiaceae.html",
      "https://en.wikipedia.org/wiki/Rafflesia_lagascae",
    ],
    model_path: "/models/plants/rafflesia.glb",
    model_poster_path: "/models/plants/rafflesia-poster.webp",
    hotspots: [
      {
        label: "Bloom",
        description: "The flower is 11 to 24 centimetres across, small for a Rafflesia.",
        x: 0.5,
        y: 0.55,
        z: 0.5,
      },
      {
        label: "Host vine",
        description: "It lives hidden inside a Tetrastigma vine until its buds break through.",
        x: 0.72,
        y: 0.5,
        z: 0.5,
      },
    ],
    photos: [
      {
        src: "/images/plants/rafflesia-1.webp",
        alt: "Rafflesia: old, blackened flowers on the forest floor",
        credit: "Photo: Pauline Carmel Joy Eje, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Rafflesia_lagascae_17310263.jpg",
      },
    ],
  },
  {
    common_name: "Tuai",
    scientific_name: "Bischofia javanica",
    place: 20,
    featured: false,
    published: true,
    family: "Phyllanthaceae",
    origin: "Native to tropical Asia and the Pacific",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A fast-growing tree, 12 to 50 metres tall, with a dense, rounded crown and a straight, stout trunk. Its leaves are split into three finely toothed leaflets, and its cut bark oozes a red sap. Small greenish flowers hang in loose sprays. It is a pioneer tree found throughout the Philippines, often along streams, up to about 1,500 metres.",
    uses: [
      "Its bark yields a red dye for rattan baskets and bamboo mats.",
      "Its wood is used for beams, posts, bridges and flooring.",
      "Fresh bark is a folk remedy for stomachache.",
    ],
    trivia:
      "Freshly cut tuai wood smells of vinegar. It has been introduced to places such as Florida and Hawaii, and some countries consider it invasive.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:339921-1",
      "https://www.stuartxchange.org/Tuai.html",
      "https://www.philippineplants.org/Families/Phyllanthaceae.html",
    ],
    photos: [
      {
        src: "/images/plants/tuai-1.webp",
        alt: "Tuai: a mature tree with a rounded crown",
        credit: "Photo: Geographer, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Bischofia_javanica.jpg",
      },
      {
        src: "/images/plants/tuai-2.webp",
        alt: "Tuai: leaves made of three leaflets",
        credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Bischofia_javanica_kz03.jpg",
      },
    ],
  },
  // 21
  {
    common_name: "Vanilla Orchid",
    scientific_name: "Vanilla planifolia",
    place: 21,
    featured: true,
    published: true,
    family: "Orchidaceae",
    origin: "Introduced from Mexico and Central America",
    status_tag: "ENDANGERED",
    conservation_status: "Endangered",
    categories: ["Orchids", "Vines", "Endangered"],
    description:
      "A fleshy climbing orchid that grips trees with long, whitish aerial roots and climbs 10 to 15 metres. Its thick green stems carry flat, succulent leaves 8 to 25 centimetres long. Its greenish-yellow flowers, about 5 centimetres across, open in the morning and fade the same day. A pollinated flower becomes a long green pod that ripens 7 to 9 months later.",
    uses: [
      "Its cured pods are the source of natural vanilla.",
      "Flavours chocolate, biscuits, ice cream and sweets.",
      "On farms, workers pollinate each flower by hand.",
    ],
    trivia:
      "Vanilla is the second most expensive spice in the world, after saffron. The Aztecs used its pods to flavour cocoa.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:262578-2",
      "https://uses.plantnet-project.org/en/Vanilla_planifolia_(PROSEA)",
      "https://en.wikipedia.org/wiki/Vanilla_planifolia",
    ],
    model_path: "/models/map2/vanilla.glb",
    model_poster_path: "/models/map2/vanilla-poster.webp",
    hotspots: [
      {
        label: "Seed pod",
        description: "Pods are picked green, 7 to 9 months after flowering; curing brings out the flavour.",
        x: 0.5,
        y: 0.55,
        z: 0.5,
      },
      {
        label: "Climbing stem",
        description: "The vine grips its support with aerial roots and can climb 10 to 15 metres.",
        x: 0.5,
        y: 0.18,
        z: 0.5,
      },
    ],
    photos: [
      {
        src: "/images/plants/vanilla-orchid-1.webp",
        alt: "Vanilla Orchid: a vine climbing a tree trunk",
        credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Vanilla_planifolia_kz02.jpg",
      },
      {
        src: "/images/plants/vanilla-orchid-2.webp",
        alt: "Vanilla Orchid: cured vanilla pods in a basket",
        credit: "Photo: Diego Delso, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Vainilla_(Vanilla_planifolia),_Ampasipohy,_Nosy_Be,_Madagascar,_2025-09-21,_DD_25.jpg",
      },
    ],
  },
  // 22
  {
    common_name: "Anahaw",
    scientific_name: "Saribus rotundifolius",
    place: 22,
    featured: true,
    published: true,
    family: "Arecaceae",
    origin: "Native to the Philippines to New Guinea",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A tall fan palm with a single slender trunk, usually 15 to 25 metres high and marked with leaf scars. Its round, glossy leaves are split into many stiff, narrow lobes and held on spiny stalks about 2 metres long. Sprays of cream flowers are followed by round fruits that ripen from orange-red to black. It grows wild in lowland forests and is a popular landscape palm.",
    uses: [
      "Its leaves make fans, hats, thatch and food wrappers.",
      "Trunks are used as fishpond posts and walking sticks.",
      "In Benguet, crushed leaves are applied to fresh wounds.",
    ],
    trivia:
      "It is also called the round-leaf fountain palm. Several kinds of bats use its leaves as tents.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:669832-1",
      "https://www.stuartxchange.org/Anahaw.html",
      "https://www.philippineplants.org/Families/Arecaceae.html",
    ],
    photos: [
      {
        src: "/images/plants/anahaw-1.webp",
        alt: "Anahaw: a fan palm with a shaggy trunk",
        credit: "Photo: Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Saribus_rotundifolius_kz02.jpg",
      },
      {
        src: "/images/plants/anahaw-2.webp",
        alt: "Anahaw: a tall fan palm",
        credit: "Photo: Kumar83, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Livistonia_Rotundifolia.jpg",
      },
    ],
  },
  {
    common_name: "Buri",
    scientific_name: "Corypha utan",
    place: 22,
    featured: false,
    published: true,
    family: "Arecaceae",
    origin: "Native to tropical Asia and northern Australia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "The largest Philippine palm, with a straight trunk up to 20 metres tall and 1 metre thick. Its huge fan-shaped leaves, up to 3 metres long, sit on stout stalks edged with black spines. At the top of the trunk it raises a pyramid-shaped flower cluster up to 7 metres high, with countless small greenish-white flowers. It is common in open places at low and medium elevations across the Philippines.",
    uses: [
      "Leaf-stalk fibre, buntal, is woven into Baliuag and Lucban hats.",
      "Strips of young leaves are woven into mats, baskets and hats.",
      "Its hard seeds are made into rosary beads and buttons.",
    ],
    trivia:
      "Buri flowers only once, at the end of its life, producing up to a million flowers before the palm dies.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:666349-1",
      "https://www.stuartxchange.org/Buri.html",
      "https://en.wikipedia.org/wiki/Corypha_utan",
    ],
    photos: [
      {
        src: "/images/plants/buri-1.webp",
        alt: "Buri: palms along a track",
        credit: "Photo: coenobita, CC BY 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Corypha_utan_26137844.jpg",
      },
      {
        src: "/images/plants/buri-2.webp",
        alt: "Buri: a tall palm at the end of its life, topped with flower stalks",
        credit: "Photo: Bruceanthro at English Wikipedia, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:CabbagePalm01.jpg",
      },
    ],
  },
  // 23
  {
    common_name: "Bagras",
    scientific_name: "Eucalyptus deglupta",
    place: 23,
    featured: true,
    published: true,
    family: "Myrtaceae",
    origin: "Native to the Philippines to New Guinea",
    status_tag: "VULNERABLE",
    conservation_status: "Vulnerable",
    categories: ["Native", "Endangered"],
    description:
      "A huge, fast-growing evergreen tree that can pass 50 metres, with a trunk up to 2.5 metres across and buttresses 3 to 4 metres high. Its smooth bark peels away in strips, showing streaks of green, red, orange, grey and purplish brown. Small white to pale yellow flowers grow in clusters at the branch tips. It is one of the few eucalyptus trees of the rainforest, growing wild in the lowland forests of Mindanao.",
    uses: [
      "Grown in plantations, mostly for paper pulp.",
      "Its wood is used for furniture, flooring, boats and plywood.",
      "Planted in parks and gardens for its multicoloured bark.",
    ],
    trivia:
      "It is also called rainbow eucalyptus or Mindanao gum, and it is one of the few eucalyptus species whose natural range reaches north of the equator.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:592872-1",
      "https://www.stuartxchange.org/EucalyptusDeglupta.html",
      "https://en.wikipedia.org/wiki/Eucalyptus_deglupta",
    ],
    photos: [
      {
        src: "/images/plants/bagras-1.webp",
        alt: "Bagras: a tall trunk with smooth pale bark",
        credit: "Photo: Photo by David J. Stang, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Eucalyptus_deglupta_8zz.jpg",
      },
      {
        src: "/images/plants/bagras-2.webp",
        alt: "Bagras: peeling bark on a young trunk",
        credit: "Photo: Photo by David J. Stang, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Eucalyptus_deglupta_12zz.jpg",
      },
    ],
  },
  {
    common_name: "Duhat",
    scientific_name: "Syzygium cumini",
    place: 23,
    featured: false,
    published: true,
    family: "Myrtaceae",
    origin: "Introduced from South and Southeast Asia",
    status_tag: "INTRODUCED",
    conservation_status: "Least Concern",
    categories: ["Medicinal"],
    description:
      "A smooth-barked tree, 8 to 15 metres tall, with whitish branchlets and reddish young shoots. Its shiny, leathery leaves are 6 to 12 centimetres long, and small, scented pink or white flowers grow in clusters below the leaves. The oval fruits, 1.5 to 3.5 centimetres long, ripen dark purple to almost black, with sweet, astringent flesh around one large seed. Probably brought to the Philippines in prehistoric times, it now grows planted and wild throughout the islands.",
    uses: [
      "Ripe fruits are eaten fresh or made into wine and juice.",
      "Bark decoctions are a folk remedy for dysentery and mouth sores.",
      "Its leaves are used as fodder for livestock.",
    ],
    trivia:
      "In English it is called Java plum. Many Hindus call it \"fruit of the gods\", because Lord Rama is said to have lived on it during his exile.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:601603-1",
      "https://www.stuartxchange.org/Duhat.html",
      "https://www.philippineplants.org/Families/Myrtaceae.html",
    ],
    photos: [
      {
        src: "/images/plants/duhat-1.webp",
        alt: "Duhat: a plate of ripe dark purple fruits",
        credit: "Photo: Khả Vân Đại Hãn, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Syzygium_cumini_(black_plum).jpg",
      },
      {
        src: "/images/plants/duhat-2.webp",
        alt: "Duhat: glossy green leaves",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Syzygium-cumini-SF24280-05.jpg",
      },
    ],
  },
  // 24
  {
    common_name: "Balete",
    scientific_name: "Ficus balete",
    place: 24,
    featured: true,
    published: true,
    family: "Moraceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Least Concern",
    categories: ["Native", "Endemic"],
    description:
      "A fig tree found only in the Philippines, one of several Philippine figs known as balete. It grows wild in forests at low and medium elevations on Luzon, Mindoro and Panay. Many baletes are strangler figs: they start life high on another tree and send down roots that slowly enclose their host.",
    uses: [
      "Baletes are planted as shade trees along city avenues.",
      "Several balete species are trained as bonsai.",
      "Balete wood is soft and light, of little value as timber.",
    ],
    trivia:
      "In Philippine folklore, balete trees are home to spirits such as the kapre and tikbalang. Balete Drive in Quezon City, named after a giant balete, is said to be haunted.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:583231-1",
      "https://www.philippineplants.org/Families/Moraceae.html",
      "https://en.wikipedia.org/wiki/Balete_tree",
    ],
    photos: [],
  },
  {
    common_name: "Rimas",
    scientific_name: "Artocarpus altilis",
    place: 24,
    featured: false,
    published: true,
    family: "Moraceae",
    origin: "Introduced from the Pacific islands",
    status_tag: "INTRODUCED",
    conservation_status: "Data Deficient",
    categories: ["Medicinal"],
    description:
      "A large tree, up to 15 metres tall, with milky sap and big, leathery leaves up to 50 centimetres long that are deeply cut into lobes. Its round to oval fruits, 12 to 20 centimetres wide, have a green to yellowish rind patterned with small many-sided faces. The form grown here is seedless. It is planted around towns for its fruit and sometimes as an ornamental in parks.",
    uses: [
      "The starchy fruit is boiled, fried or cooked as a vegetable.",
      "Sliced and cooked with coconut and sugar as a sweet.",
      "In the Visayas, bark decoctions are a folk remedy for dysentery.",
    ],
    trivia:
      "In English it is breadfruit. Seedless breadfruit was bred in Polynesia from a seeded wild ancestor, the breadnut, and HMS Bounty sailed to collect its plants for the Caribbean.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:582598-1",
      "https://www.stuartxchange.org/Rimas.html",
      "https://en.wikipedia.org/wiki/Breadfruit",
    ],
    photos: [
      {
        src: "/images/plants/rimas-1.webp",
        alt: "Rimas: a green fruit among deeply lobed leaves",
        credit: "Photo: Forest & Kim Starr, CC BY 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Starr_031209-0031_Artocarpus_altilis.jpg",
      },
      {
        src: "/images/plants/rimas-2.webp",
        alt: "Rimas: a large lobed leaf",
        credit: "Photo: Manojk, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Artocarpus_altilis_%E0%B4%95%E0%B4%9F%E0%B4%AA%E0%B5%8D%E0%B4%B2%E0%B4%BE%E0%B4%B5%E0%B5%8D.jpg",
      },
    ],
  },
  {
    common_name: "Antipolo",
    scientific_name: "Artocarpus blancoi",
    place: 24,
    featured: false,
    published: true,
    family: "Moraceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Least Concern",
    categories: ["Native", "Endemic", "Medicinal"],
    description:
      "A large tree up to 30 metres tall, closely resembling its relative the breadfruit. Its leaves are spirally arranged, with one to three pairs of lobes, on hairy stalks about 8 centimetres long. The oval fruit, about 10 centimetres long, ripens yellow to orange-brown and is covered in short, spiny points. It grows in thickets and forests at low and medium elevations throughout the Philippines.",
    uses: [
      "Its wood is used for carving and light construction.",
      "The Ayta burn its dry leaves to keep mosquitoes away.",
      "Its sticky sap was smeared on branches to catch small birds.",
    ],
    trivia:
      "The city of Antipolo in Rizal is named after this tree, which once grew there in abundance. It is also called tipolo.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:582604-1",
      "https://www.stuartxchange.org/Antipolo.html",
      "https://en.wikipedia.org/wiki/Antipolo",
    ],
    photos: [],
  },
  // 25
  {
    common_name: "Molave",
    scientific_name: "Vitex parviflora",
    place: 25,
    featured: true,
    published: true,
    family: "Lamiaceae",
    origin: "Native to the Philippines and eastern Indonesia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native"],
    description:
      "A hardwood tree found on most islands of the Philippines, and also in Sulawesi, the Moluccas and the Lesser Sunda Islands. It grows in primary and secondary forests at low elevations, on clay loam, volcanic soils or limestone. It flowers from April to December and bears fruit all year round. Heavy logging for its prized timber made it scarce, and the Philippine government lists it as Endangered.",
    uses: [
      "Its dense, durable wood built Manila galleons, houses and furniture.",
      "The wood resists decay and termites.",
      "Protected by law: cutting it is restricted in the Philippines.",
    ],
    trivia:
      "The name molave comes through Spanish from mulawin, the Tagalog name for the tree. In the Visayas it is called tugas.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:865916-1",
      "https://www.philippineplants.org/Families/Lamiaceae.html",
      "https://en.wikipedia.org/wiki/Vitex_parviflora",
    ],
    photos: [
      {
        src: "/images/plants/molave-1.webp",
        alt: "Molave: a tree with a rounded crown",
        credit: "Photo: Judgefloro, CC0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:0546jfIba_Ibayo_Schools_Roads_Trees_Hagonoy,_Bulacanfvf_23.jpg",
      },
      {
        src: "/images/plants/molave-2.webp",
        alt: "Molave: flowers and leaves",
        credit: "Photo: Forest and Kim Starr, CC BY 3.0 us, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Starr-091104-9126-Vitex_parviflora-flowers_and_leaves-Kahanu_Gardens_NTBG_Kaeleku_Hana-Maui_(24895355111).jpg",
      },
    ],
  },
  // 26
  {
    common_name: "Hauili",
    scientific_name: "Ficus septica",
    place: 26,
    featured: true,
    published: true,
    family: "Moraceae",
    origin: "Native to Southeast Asia and the western Pacific",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A small tree or shrub, usually 3 to 8 metres tall, with smooth, glossy oval leaves 10 to 20 centimetres long and a yellow sap. Its ribbed figs, 1.5 to 2 centimetres across, grow from the leaf bases, singly or in pairs. Ripe figs are dotted with white to yellowish spots. It is common in thickets at low and medium elevations throughout the Philippines.",
    uses: [
      "Root decoctions are a folk diuretic; root poultices treat boils.",
      "Leaves bruised in oil are a folk remedy for headaches.",
      "Ifugao healers use it for cough and stomach problems.",
    ],
    trivia:
      "It was once named Ficus hauili, after its Filipino name.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:853688-1",
      "https://www.stuartxchange.org/Hauili.html",
    ],
    photos: [
      {
        src: "/images/plants/hauili-1.webp",
        alt: "Hauili: a leafy shrub",
        credit: "Photo: Steve Fitzgerald, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ficus-septica-SF26038-01.jpg",
      },
      {
        src: "/images/plants/hauili-2.webp",
        alt: "Hauili: small figs on a branch",
        credit: "Photo: Junglenut, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Ficus-septica-SF23312-02.jpg",
      },
    ],
  },
  // 27
  {
    common_name: "Philippine Tree Fern",
    scientific_name: "Sphaeropteris glauca",
    place: 27,
    featured: true,
    published: true,
    family: "Cyatheaceae",
    origin: "Native to tropical Asia",
    status_tag: "NATIVE",
    conservation_status: "Least Concern",
    categories: ["Native", "Medicinal"],
    description:
      "A tree fern with a single trunk 7 metres tall or more, covered in black, interwoven roots. Its fronds are twice divided and up to 2.5 metres long, on stout, spiny, purplish stalks. It grows throughout the Philippines in open places and light forests up to about 1,600 metres, and does best in cool uplands such as Baguio. The Philippine government lists it as Endangered, partly because its trunks are collected for orchid pots.",
    uses: [
      "Trunk fibre is carved into orchid pots, vases and plant stands.",
      "Scales from the plant were once used to stuff pillows.",
      "In Davao, pounded leaves are a folk remedy for headaches.",
    ],
    trivia:
      "Its trunks were carved into anitos, figures of spirits and ancestors. It was long known as Cyathea contaminans.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:17531700-1",
      "https://www.stuartxchange.org/PakongBuwaya.html",
      "https://www.philippineplants.org/Families/Cyatheaceae.html",
    ],
    model_path: "/models/map2/palm.glb",
    model_poster_path: "/models/map2/palm-poster.webp",
    hotspots: [
      {
        label: "Frond crown",
        description: "Fronds up to 2.5 metres long spread from the top of the trunk on spiny, purplish stalks.",
        x: 0.5,
        y: 0.78,
        z: 0.5,
      },
      {
        label: "Trunk",
        description: "The trunk is wrapped in black, interwoven roots, carved into orchid pots and vases.",
        x: 0.5,
        y: 0.35,
        z: 0.5,
      },
    ],
    photos: [
      {
        src: "/images/plants/philippine-tree-fern-1.webp",
        alt: "Philippine Tree Fern: a tree fern beside a road, with a wide crown of fronds",
        credit: "Photo: bencostamagna (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/324499312",
      },
      {
        src: "/images/plants/philippine-tree-fern-2.webp",
        alt: "Philippine Tree Fern: a tree fern in the forest understorey",
        credit: "Photo: jeanpaulboerekamps (iNaturalist), CC0 — https://www.inaturalist.org/observations/72426097",
      },
    ],
  },
  // 28
  {
    common_name: "Biga",
    scientific_name: "Alocasia macrorrhizos",
    place: 28,
    featured: true,
    published: true,
    family: "Araceae",
    origin: "Native to the Philippines to northern Australia",
    status_tag: "NATIVE",
    conservation_status: "Not assessed",
    categories: ["Native", "Medicinal"],
    description:
      "A large, coarse herb with a stout, trunk-like stem, usually up to 2 metres tall and sometimes 4. Its broad, heart-shaped leaves can be 1.5 metres long, on long, thick stalks. Its flowers sit on a spike inside a yellowish-green hood and are followed by red berries. It grows wild in clearings and secondary forests at low and medium elevations throughout the Philippines.",
    uses: [
      "Grown in some places for its starchy underground stems.",
      "Planted as a bold, large-leaved ornamental.",
      "Leaves and corms are a folk remedy for boils and snake bites.",
    ],
    trivia:
      "In English it is called giant taro or elephant ear.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:60444565-2",
      "https://www.stuartxchange.org/Biga.html",
    ],
    photos: [
      {
        src: "/images/plants/biga-1.webp",
        alt: "Biga: large glossy leaves beside a stairway",
        credit: "Photo: Fred Hsu on en.wikipedia, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Taiwan_2009_JinGuaShi_Historic_Gold_Mine_Abandoned_Trail_Giant_Taro_Elephant_Ear_Taro_FRD_8760.jpg",
      },
      {
        src: "/images/plants/biga-2.webp",
        alt: "Biga: a plant with huge arrow-shaped leaves",
        credit: "Photo: Kelly2357, CC BY-SA 4.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Alocasia_macrorrhizos_young_2.jpg",
      },
    ],
  },
  // 29
  {
    common_name: "Palasan",
    scientific_name: "Calamus maximus",
    place: 29,
    featured: true,
    published: true,
    family: "Arecaceae",
    origin: "Endemic to the Philippines",
    status_tag: "ENDEMIC",
    conservation_status: "Not assessed",
    categories: ["Native", "Endemic", "Vines"],
    description:
      "A very large, high-climbing rattan palm that grows in clumps, with canes 2.5 to 4.5 centimetres thick. Its leaf sheaths bristle with small spines, and its leaves end in a long whip armed with hooked, black-tipped spines that catch on trees as it climbs. It grows only in the Philippines, mostly inside primary forest at low elevations, sometimes up to 1,200 metres. Heavy harvesting has made it scarce, and the Philippine government lists it as threatened.",
    uses: [
      "The most prized rattan cane in the Philippines.",
      "Whole canes make bentwood chair frames and ferry cables.",
      "Split canes are woven into mats, hats, baskets and fish traps.",
    ],
    trivia:
      "It was long known as Calamus merrillii, after the botanist E. D. Merrill, who collected it in Rizal in 1903.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:665233-1",
      "https://uses.plantnet-project.org/en/Calamus_merrillii_(PROSEA)",
      "https://www.philippineplants.org/Families/Arecaceae.html",
    ],
    photos: [],
  },
  // 30
  {
    common_name: "Kapeng Barako",
    scientific_name: "Coffea liberica",
    place: 30,
    featured: true,
    published: true,
    family: "Rubiaceae",
    origin: "Introduced from West Africa",
    status_tag: "INTRODUCED",
    conservation_status: "Not assessed",
    categories: [],
    description:
      "A coffee tree that can grow up to 20 metres tall, much larger than other cultivated coffees. Its leathery leaves are 14 to 38 centimetres long, and clusters of white flowers open all at once after heavy rain. Its fruits and beans are among the largest of any coffee, and each bean has an uneven, hooked tip. In the Philippines it is grown mainly in Batangas and Cavite.",
    uses: [
      "Its beans make barako, a strong, bold coffee from Batangas.",
      "Often blended with other coffees or drunk with milk and sugar.",
      "Exported from Batangas to San Francisco and Europe from the 1860s.",
    ],
    trivia:
      "Spanish friars brought it to Lipa, Batangas, in the 1740s. Barako means \"stud\" in Philippine languages, from the Spanish verraco, a wild boar.",
    references: [
      "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77368785-1",
      "https://uses.plantnet-project.org/en/Coffea_liberica_(PROSEA)",
      "https://en.wikipedia.org/wiki/Kapeng_barako",
    ],
    photos: [
      {
        src: "/images/plants/kapeng-barako-1.webp",
        alt: "Kapeng Barako: a coffee tree on a hillside",
        credit: "Photo: DXLINH, CC BY-SA 3.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Coffee_tree_chary.jpg",
      },
      {
        src: "/images/plants/kapeng-barako-2.webp",
        alt: "Kapeng Barako: dark green leaves with ripening berries",
        credit: "Photo: Dinesh Valke from Thane, India, CC BY-SA 2.0, Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Coffea_liberica_(5597934575).jpg",
      },
    ],
  },
  // Sample models: hidden and unplaced until MBG names them in /admin/map/plants (D12).
  {
    // R1 D6: unnamed sample model from assets/source/jadevine-house.blend (object "Mesh.001").
    common_name: "Sample plant 1",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-1.glb",
    model_poster_path: "/models/plants/sample-plant-1-poster.webp",
    hotspots: [],
    place: null,
    featured: false,
    photos: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world").
    common_name: "Sample plant 2",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-2.glb",
    model_poster_path: "/models/plants/sample-plant-2-poster.webp",
    hotspots: [],
    place: null,
    featured: false,
    photos: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/donaluz-sample-plant.blend (object "world.001").
    common_name: "Sample plant 3",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-3.glb",
    model_poster_path: "/models/plants/sample-plant-3-poster.webp",
    hotspots: [],
    place: null,
    featured: false,
    photos: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world").
    common_name: "Sample plant 4",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-4.glb",
    model_poster_path: "/models/plants/sample-plant-4-poster.webp",
    hotspots: [],
    place: null,
    featured: false,
    photos: [],
  },
  {
    // R1 D6: unnamed sample model from assets/source/sample-plants-multiple.blend (object "world.001").
    common_name: "Sample plant 5",
    published: false,
    description: "Sample 3D model. MBG names this plant.",
    categories: [],
    model_path: "/models/plants/sample-plant-5.glb",
    model_poster_path: "/models/plants/sample-plant-5-poster.webp",
    hotspots: [],
    place: null,
    featured: false,
    photos: [],
  },
];

const orNull = (value) => (value === undefined || value === "" ? null : value);

// The `species` row of a DEFAULT_PLANTS entry: list fields joined one per line, photo
// credits appended to the references (D6), empty strings stored as null.
export function toPlantRow(plant) {
  return {
    common_name: plant.common_name,
    scientific_name: orNull(plant.scientific_name),
    family: orNull(plant.family),
    origin: orNull(plant.origin),
    status_tag: orNull(plant.status_tag),
    conservation_status: orNull(plant.conservation_status),
    categories: plant.categories || [],
    description: orNull(plant.description),
    uses: orNull((plant.uses || []).join("\n")),
    trivia: orNull(plant.trivia),
    plant_references: orNull(
      [
        ...(plant.references || []),
        ...(plant.photos || []).map((photo) => photo.credit).filter(Boolean),
      ].join("\n"),
    ),
    bloom_season: orNull(plant.bloom_season),
    model_path: orNull(plant.model_path),
    model_poster_path: orNull(plant.model_poster_path),
    published: plant.published !== false,
  };
}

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

// R1 D12, C1 D8: which default plant grows at which place, derived from DEFAULT_PLANTS (demo
// content; MBG re-assigns in the admin). One place per plant; `featured` marks the plant the
// map's hover card shows.
export const DEFAULT_PLACE_PLANTS = DEFAULT_PLANTS.filter((p) => p.place).map((p) => ({
  plant: p.common_name,
  place: p.place,
  featured: p.featured === true,
}));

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
  // Analytics (docs/analytics/A1-foundation-consent.md). Empty means "off": no banner, no scripts.
  ga_measurement_id: "",
};

// Self-check (C1 T1): fail on load rather than seed a broken map. Every plant's place exists,
// every place has exactly one featured plant, and common names are unique (the seed links
// plants to places by name).
{
  const placeNumbers = new Set(DEFAULT_PLACES.map((place) => place.number));
  const names = new Set();
  const featuredByPlace = new Map();
  for (const plant of DEFAULT_PLANTS) {
    if (names.has(plant.common_name)) {
      throw new Error(`DEFAULT_PLANTS: duplicate common_name "${plant.common_name}"`);
    }
    names.add(plant.common_name);
    if (plant.place !== null && !placeNumbers.has(plant.place)) {
      throw new Error(`DEFAULT_PLANTS: "${plant.common_name}" is at unknown place ${plant.place}`);
    }
    if (plant.featured && plant.place === null) {
      throw new Error(`DEFAULT_PLANTS: "${plant.common_name}" is featured but has no place`);
    }
    if (plant.featured) {
      featuredByPlace.set(plant.place, (featuredByPlace.get(plant.place) || 0) + 1);
    }
  }
  for (const number of placeNumbers) {
    const featured = featuredByPlace.get(number) || 0;
    if (featured !== 1) {
      throw new Error(`DEFAULT_PLANTS: place ${number} has ${featured} featured plants (needs 1)`);
    }
  }

  // Content rules (C1 Appendix B) for every published, placed plant: all text fields filled,
  // origin and status in their fixed forms, 3 short uses, 1–3 source URLs.
  const CONSERVATION = new Set([
    "Least Concern",
    "Near Threatened",
    "Vulnerable",
    "Endangered",
    "Critically Endangered",
    "Data Deficient",
    "Not assessed",
  ]);
  const ORIGIN = /^(Endemic to the Philippines|(Native to|Introduced from) (\S+ ?){1,6})$/;
  const words = (text) => text.trim().split(/\s+/).length;
  for (const plant of DEFAULT_PLANTS.filter((p) => p.published && p.place !== null)) {
    const fail = (rule) => {
      throw new Error(`DEFAULT_PLANTS: "${plant.common_name}" ${rule}`);
    };
    for (const field of ["scientific_name", "family", "status_tag", "description", "trivia"]) {
      if (!plant[field]) fail(`has no ${field}`);
    }
    if (!ORIGIN.test(plant.origin || "")) fail(`has origin "${plant.origin}" (Appendix B form)`);
    if (!CONSERVATION.has(plant.conservation_status)) {
      fail(`has conservation_status "${plant.conservation_status}"`);
    }
    if (plant.status_tag !== plant.status_tag.toUpperCase()) fail("has a status_tag not in capitals");
    for (const category of plant.categories) {
      if (!SPECIES_CATEGORIES.includes(category)) fail(`has unknown category "${category}"`);
    }
    if (plant.uses.length !== 3 || plant.uses.some((use) => words(use) > 12)) {
      fail("needs 3 uses of at most 12 words");
    }
    const refs = plant.references;
    if (refs.length < 1 || refs.length > 3 || refs.some((ref) => !ref.startsWith("https://"))) {
      fail("needs 1–3 https references");
    }
  }
}
