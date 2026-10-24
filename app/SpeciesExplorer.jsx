"use client";

import { useMemo, useState } from "react";

export default function SpeciesExplorer({ species = [], categories = [] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [limit, setLimit] = useState(9);

  const filters = ["All", ...categories];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return species.filter((plant) => {
      const matchesFilter =
        filter === "All" || plant.categories.includes(filter);
      const matchesQuery =
        q === "" ||
        plant.name.toLowerCase().includes(q) ||
        plant.scientific.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [species, filter, query]);

  const shown = visible.slice(0, limit);
  const hasMore = visible.length > shown.length;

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
        </div>

        {visible.length > 0 ? (
          <ul className="grid grid--3 species__grid">
            {shown.map((plant) => (
              <li className="info-card" key={plant.id}>
                <div className="info-card__visual">
                  {plant.photo ? (
                    // Uploaded media is served by nginx / Next; Next image
                    // optimization is disabled (next.config.mjs).
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="info-card__media info-card__media--photo"
                      src={plant.photo}
                      alt={plant.photoAlt || plant.name}
                    />
                  ) : (
                    <div
                      className="info-card__media media-ph"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="info-card__body">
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
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">
            No species match your search. Try another name or filter.
          </p>
        )}

        {/* The design always shows this control under the grid. */}
        <div className="center-row">
          <button
            type="button"
            className="btn btn--load-more"
            onClick={() => setLimit((value) => value + 9)}
            aria-disabled={hasMore ? undefined : "true"}
          >
            Load more species
          </button>
        </div>
      </div>
    </section>
  );
}
