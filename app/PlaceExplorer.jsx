"use client";

import { useMemo, useState } from "react";
import PhotoCarousel from "./PhotoCarousel";

export default function PlaceExplorer({ places = [], categories = [] }) {
  const [filter, setFilter] = useState("All places");

  const filters = useMemo(() => ["All places", ...categories], [categories]);

  const visible = useMemo(
    () =>
      places.filter(
        (place) => filter === "All places" || place.category === filter,
      ),
    [places, filter],
  );

  return (
    <section className="section section--white" aria-label="Other places to visit in UP">
      <div className="shell">
        <div
          className="chip-row nearby__filters"
          role="group"
          aria-label="Filter places"
        >
          {filters.map((item) => (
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

        {visible.length === 0 ? (
          <p className="empty-state">
            No places match this filter. Try another category.
          </p>
        ) : null}

        <ul className="grid grid--3 nearby__grid">
          {visible.map((place) => (
            <li className="info-card" key={place.id}>
              <PhotoCarousel photos={place.photos} title={place.title} />
              {place.tag ? (
                <span className="info-card__tag">{place.tag}</span>
              ) : null}
              <h3 className="info-card__title">{place.title}</h3>
              <p className="info-card__desc">{place.description}</p>
              {place.distance || place.travelTime ? (
                <div className="info-card__meta">
                  {place.distance ? <p>{place.distance}</p> : null}
                  {place.travelTime ? <p>{place.travelTime}</p> : null}
                </div>
              ) : null}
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
