"use client";

import { useMemo, useState } from "react";
import PhotoCarousel from "./PhotoCarousel";

export default function RentalExplorer({ rentals = [], categories = [] }) {
  const [filter, setFilter] = useState("All rentals");

  const filters = useMemo(
    () => ["All rentals", ...categories],
    [categories],
  );

  const visible = useMemo(
    () =>
      rentals.filter(
        (item) => filter === "All rentals" || item.category === filter,
      ),
    [rentals, filter],
  );

  return (
    <section className="section" aria-label="Rentals">
      <div className="shell">
        <div
          className="chip-row rentals__filters"
          role="group"
          aria-label="Filter rentals"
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
            No rentals match this filter. Try another category.
          </p>
        ) : (
          <ul className="grid grid--3 rentals__grid">
            {visible.map((item) => (
              <li className="info-card" key={item.id}>
                <PhotoCarousel photos={item.photos} title={item.title} />
                {item.tag ? (
                  <span className="info-card__tag">{item.tag}</span>
                ) : null}
                <h3 className="info-card__title">{item.title}</h3>
                <p className="info-card__desc">{item.description}</p>
                {item.capacity || item.rate ? (
                  <div className="info-card__meta">
                    {item.capacity ? <p>{item.capacity}</p> : null}
                    {item.rate ? (
                      <p className="info-card__rate">{item.rate}</p>
                    ) : null}
                  </div>
                ) : null}
                <a className="btn btn--primary btn--small" href="/book">
                  Reserve
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
