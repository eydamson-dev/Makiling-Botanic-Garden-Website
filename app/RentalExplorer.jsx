"use client";

import { useMemo, useState } from "react";

const FILTERS = ["All rentals", "Venues", "Equipment", "Tours & Services"];

const RENTALS = [
  {
    title: "Picnic Grounds & Cottages",
    tag: "VENUE",
    category: "Venues",
    description: "Shaded spots for family and group picnics.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Function Hall / Pavilion",
    tag: "VENUE",
    category: "Venues",
    description: "Covered space for seminars, reunions, and small events.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Event Lawn",
    tag: "VENUE",
    category: "Venues",
    description: "Open grounds for weddings, prenups, and gatherings.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Tables, Chairs & Picnic Sets",
    tag: "EQUIPMENT",
    category: "Equipment",
    description: "Add-on equipment for your reserved space.",
    capacity: "Capacity: Per set",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Guided Tour Package",
    tag: "SERVICE",
    category: "Tours & Services",
    description: "Trained guides walk you through trails and plants.",
    capacity: "Capacity: Up to [__] guests",
    rate: "Rate: ₱ [rate]",
  },
  {
    title: "Photo & Video Shoot Permit",
    tag: "SERVICE",
    category: "Tours & Services",
    description: "Permit for prenup, commercial, or film shoots.",
    capacity: "Capacity: Per shoot",
    rate: "Rate: ₱ [rate]",
  },
];

export default function RentalExplorer() {
  const [filter, setFilter] = useState("All rentals");

  const visible = useMemo(
    () =>
      RENTALS.filter((item) => filter === "All rentals" || item.category === filter),
    [filter],
  );

  return (
    <section className="section" aria-label="Rentals">
      <div className="shell">
        <div
          className="chip-row rentals__filters"
          role="group"
          aria-label="Filter rentals"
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

        <ul className="grid grid--3 rentals__grid">
          {visible.map((item) => (
            <li className="info-card" key={item.title}>
              <div className="info-card__media media-ph" aria-hidden="true" />
              <span className="info-card__tag">{item.tag}</span>
              <h3 className="info-card__title">{item.title}</h3>
              <p className="info-card__desc">{item.description}</p>
              <div className="info-card__meta">
                <p>{item.capacity}</p>
              </div>
              <p className="info-card__rate">{item.rate}</p>
              <a className="btn btn--primary btn--small" href="/book">
                Reserve
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
