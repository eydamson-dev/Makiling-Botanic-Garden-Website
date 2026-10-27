"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Uploaded photos are DB references, so a file can go missing (for example
 * before the uploads volume existed). Hide the broken image and let the card's
 * gradient placeholder show instead. The effect catches failures that happen
 * before hydration, when the onError handler is not attached yet.
 */
function SpeciesPhoto({ src, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      img.classList.add("info-card__media--missing");
    }
  }, [src]);

  return (
    <img
      ref={ref}
      className="info-card__media info-card__media--photo"
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.classList.add("info-card__media--missing");
      }}
    />
  );
}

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
                    <SpeciesPhoto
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
                  {plant.onMap || plant.hasModel ? (
                    <div className="info-card__actions">
                      {plant.hasModel ? (
                        <Link
                          className="info-card__action"
                          href={`/map2?species=${plant.id}`}
                        >
                          View in 3D →
                        </Link>
                      ) : null}
                      {plant.onMap ? (
                        <Link
                          className="info-card__action"
                          href={`/map2?station=${plant.stationId}`}
                        >
                          Find on map →
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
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
