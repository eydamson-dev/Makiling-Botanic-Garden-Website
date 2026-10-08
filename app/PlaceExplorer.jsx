"use client";

import { useMemo, useState } from "react";

const FILTERS = ["All places", "Museums", "Tours & Walks", "Parks & Nature"];

const PLACES = [
  {
    title: "UPLB Museum of Natural History",
    tag: "MUSEUM",
    category: "Museums",
    description:
      "Natural history exhibits and a virtual museum of Philippine biodiversity.",
  },
  {
    title: "PASEO UPLB Campus Heritage Walk",
    tag: "WALKING TOUR",
    category: "Tours & Walks",
    description: "A guided walk through the historic landmarks of the UPLB campus.",
  },
  {
    title: "Tipaklong EduTour",
    tag: "EDU-TOUR",
    category: "Tours & Walks",
    description: "An educational tour built around biodiversity and conservation.",
  },
  {
    title: "Carabao Park",
    tag: "PARK",
    category: "Parks & Nature",
    description: "A well-known green space on campus, good for a rest between stops.",
  },
  {
    title: "Mt. Makiling Forest Reserve",
    tag: "NATURE",
    category: "Parks & Nature",
    description: "The forest that surrounds MBG, with trails and viewpoints.",
  },
];

export default function PlaceExplorer() {
  const [filter, setFilter] = useState("All places");

  const visible = useMemo(
    () =>
      PLACES.filter((place) => filter === "All places" || place.category === filter),
    [filter],
  );

  return (
    <section className="section section--white" aria-label="Other places to visit in UP">
      <div className="shell">
        <div
          className="chip-row nearby__filters"
          role="group"
          aria-label="Filter places"
        >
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

        <ul className="grid grid--3 nearby__grid">
          {visible.map((place) => (
            <li className="info-card" key={place.title}>
              <div className="info-card__media media-ph" aria-hidden="true" />
              <span className="info-card__tag">{place.tag}</span>
              <h3 className="info-card__title">{place.title}</h3>
              <p className="info-card__desc">{place.description}</p>
              <p className="info-card__meta">Distance from MBG: [~ __ km]</p>
              <span className="info-card__action">Learn more →</span>
            </li>
          ))}

          <li className="info-card info-card--ghost">
            <h3 className="info-card__title">More places coming soon</h3>
            <p className="info-card__desc">
              We are adding more spots around UP Los Baños.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
