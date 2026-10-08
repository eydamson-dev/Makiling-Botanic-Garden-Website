"use client";

import { useMemo, useState } from "react";

const FILTERS = [
  "All",
  "Native",
  "Endemic",
  "Orchids",
  "Vines",
  "Medicinal",
  "Endangered",
];

const SPECIES = [
  {
    name: "Jade Vine",
    scientific: "Strongylodon macrobotrys",
    tag: "VULNERABLE",
    description:
      "Turquoise flower clusters that hang like lanterns from a woody vine.",
    categories: ["Native", "Vines"],
  },
  {
    name: "Rafflesia manillana",
    scientific: "Rafflesia manillana",
    tag: "RARE · PARASITIC",
    description:
      "A rare parasitic flower with no leaves, stems, or roots of its own.",
    categories: ["Native", "Endemic", "Endangered"],
  },
  {
    name: "Kabatete",
    scientific: "Woody vine",
    tag: "",
    description: "A robust woody vine of ecological and cultural importance.",
    categories: ["Native", "Vines"],
  },
  {
    name: "Waling-Waling Orchid",
    scientific: "Vanda sanderiana",
    tag: "ENDANGERED",
    description: 'The "queen of Philippine orchids," endemic to Mindanao.',
    categories: ["Endemic", "Orchids", "Endangered"],
  },
  {
    name: "Narra",
    scientific: "Pterocarpus indicus",
    tag: "",
    description:
      "The national tree — saplings grow along the Native Species Trail.",
    categories: ["Native"],
  },
  {
    name: "Philippine Ground Orchid",
    scientific: "Native lowland orchid",
    tag: "",
    description: "A hardy orchid found along the shaded lowland trails.",
    categories: ["Native", "Orchids"],
  },
];

export default function SpeciesExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIES.filter((plant) => {
      const matchesFilter =
        filter === "All" || plant.categories.includes(filter);
      const matchesQuery =
        q === "" ||
        plant.name.toLowerCase().includes(q) ||
        plant.scientific.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <section className="section" aria-label="Species and plants">
      <div className="shell species__inner">
        <div className="species__controls">
          <label className="search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by common or scientific name"
              aria-label="Search species by common or scientific name"
            />
          </label>

          <div className="chip-row" role="group" aria-label="Filter species">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="grid grid--3 species__grid">
            {visible.map((plant) => (
              <li className="info-card" key={plant.name}>
                <div className="info-card__media media-ph" aria-hidden="true" />
                {plant.tag ? (
                  <span className="info-card__tag">{plant.tag}</span>
                ) : null}
                <h3 className="info-card__title">{plant.name}</h3>
                <p className="info-card__scientific">{plant.scientific}</p>
                <p className="info-card__desc">{plant.description}</p>
                <span
                  className="info-card__action info-card__action--muted"
                  title="Available once plant 3D models are built"
                >
                  View 3D profile →
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">
            No species match your search. Try another name or filter.
          </p>
        )}

        <div className="center-row">
          <button type="button" className="btn btn--secondary" disabled>
            Load more species
          </button>
        </div>
      </div>
    </section>
  );
}
