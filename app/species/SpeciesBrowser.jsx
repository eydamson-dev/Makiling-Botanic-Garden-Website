"use client";

import { useEffect, useMemo, useState } from "react";
import SpeciesCard from "./SpeciesCard";

// /species browser (Figma 638:1493, docs/redesign/R2-species.md D10–D15): search,
// "Browse by area" sidebar, results line + sort, cards grouped by first letter.

const SORTS = [
  { value: "name-asc", label: "Name (A to Z)", line: "name (A to Z)" },
  { value: "name-desc", label: "Name (Z to A)", line: "name (Z to A)" },
  { value: "sci-asc", label: "Scientific name (A to Z)", line: "scientific name (A to Z)" },
];

const compare = (a, b) => a.localeCompare(b, "en", { sensitivity: "base" });

const SORTERS = {
  "name-asc": (a, b) => compare(a.name, b.name),
  "name-desc": (a, b) => compare(b.name, a.name) || compare(a.name, b.name),
  "sci-asc": (a, b) => compare(a.scientific, b.scientific) || compare(a.name, b.name),
};

// D13: first character of the sort field, accents stripped, upper-cased; anything
// not A–Z (and an empty scientific name) goes to "#".
function groupKey(text) {
  const first = (text || "")
    .charAt(0)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase();
  return /^[A-Z]$/.test(first) ? first : "#";
}

function hasArea(plant, areaKey) {
  return plant.areas.some((area) => String(area.id) === areaKey);
}

function filterByArea(plants, areaKey) {
  if (areaKey === "all") return plants;
  if (areaKey === "3d") return plants.filter((plant) => plant.model);
  return plants.filter((plant) => hasArea(plant, areaKey));
}

// D12: URL writes replace the current history entry.
function writeParam(name, value) {
  const url = new URL(window.location.href);
  if (value === null) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  window.history.replaceState(null, "", url);
}

function CubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.334L2 4.667V11.334L8 14.667L14 11.334V4.667L8 1.334Z"
        stroke="#E9E991"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M2 4.666L8 8M8 8L14 4.666M8 8V14.666"
        stroke="#E9E991"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SpeciesBrowser({ plants, areas }) {
  const [query, setQuery] = useState("");
  const [areaKey, setAreaKey] = useState("all");
  const [sort, setSort] = useState("name-asc");
  // The plant whose pop-up is open (string id). T5 renders the pop-up from it.
  // eslint-disable-next-line no-unused-vars
  const [openId, setOpenId] = useState(null);

  const modelCount = useMemo(() => plants.filter((plant) => plant.model).length, [plants]);

  // D12: read ?area= and ?plant= once on mount.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const area = params.get("area");
    let key = "all";
    if (area === "3d" && modelCount > 0) key = "3d";
    else if (area && areas.some((entry) => String(entry.id) === area)) key = area;
    setAreaKey(key);
    const plantId = params.get("plant");
    if (plantId && filterByArea(plants, key).some((plant) => String(plant.id) === plantId)) {
      setOpenId(plantId);
    }
    // Runs once: the URL is the initial state only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedArea =
    areaKey === "all" || areaKey === "3d"
      ? null
      : areas.find((area) => String(area.id) === areaKey) || null;

  const trimmed = query.trim();

  const visible = useMemo(() => {
    const needle = trimmed.toLowerCase();
    return filterByArea(plants, areaKey)
      .filter(
        (plant) =>
          !needle ||
          plant.name.toLowerCase().includes(needle) ||
          plant.scientific.toLowerCase().includes(needle),
      )
      .sort(SORTERS[sort]);
  }, [plants, areaKey, trimmed, sort]);

  const groups = useMemo(() => {
    const byKey = new Map();
    for (const plant of visible) {
      const key = groupKey(sort === "sci-asc" ? plant.scientific : plant.name);
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push(plant);
    }
    const list = [...byKey].map(([key, items]) => ({ key, items }));
    // "#" is always last (D13).
    return [...list.filter((g) => g.key !== "#"), ...list.filter((g) => g.key === "#")];
  }, [visible, sort]);

  const areaLabel =
    areaKey === "all" ? "All" : areaKey === "3d" ? "3D plant models" : selectedArea?.title || "";
  const sortLine = SORTS.find((option) => option.value === sort).line;
  const resultsLine =
    `Showing ${visible.length} plant${visible.length === 1 ? "" : "s"} · ${areaLabel}, sorted by ${sortLine}` +
    (trimmed ? ` · matching “${trimmed}”` : "");

  function selectArea(key) {
    setAreaKey(key);
    writeParam("area", key === "all" ? null : key);
  }

  function openPlant(id) {
    setOpenId(String(id));
    writeParam("plant", String(id));
  }

  const entries = [
    { key: "all", label: "All", count: plants.length },
    ...(modelCount > 0 ? [{ key: "3d", label: "3D Plant Models", count: modelCount, icon: true }] : []),
  ];

  const renderEntry = (entry) => (
    <li key={entry.key}>
      <button
        type="button"
        className="species-area"
        aria-pressed={areaKey === entry.key}
        onClick={() => selectArea(entry.key)}
      >
        {entry.icon ? <CubeIcon /> : null}
        <span className="species-area__label">{entry.label}</span>
        <span className="species-area__count">{entry.count}</span>
      </button>
    </li>
  );

  return (
    <section className="species-browse" aria-label="Species and plants">
      <div className="species-search">
        <label className="visually-hidden" htmlFor="species-q">
          Search plants
        </label>
        <input
          id="species-q"
          type="search"
          placeholder="Search by common or scientific name"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="species-browse__layout">
        <nav className="species-areas" aria-label="Browse by area">
          <h2 className="species-areas__title">Browse by area</h2>
          <ul className="species-areas__list">
            {entries.map(renderEntry)}
            <li className="species-areas__divider" aria-hidden="true" />
            {areas.map((area) =>
              renderEntry({ key: String(area.id), label: area.title, count: area.count }),
            )}
          </ul>
        </nav>

        <div className="species-results">
          <div className="species-results__head">
            <p className="species-results__line" aria-live="polite">
              {resultsLine}
            </p>
            <label className="species-sort">
              <span className="visually-hidden">Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {groups.length ? (
            groups.map(({ key, items }) => {
              const id = `group-${key === "#" ? "hash" : key}`;
              return (
                <section key={key} className="species-group" aria-labelledby={id}>
                  <h2 className="species-group__head" id={id}>
                    <span className="species-group__letter">{key}</span>
                  </h2>
                  <ul className="species-grid">
                    {items.map((plant) => (
                      <li key={plant.id}>
                        <SpeciesCard
                          plant={plant}
                          area={selectedArea ? selectedArea.title : plant.areas[0]?.title || ""}
                          onOpen={() => openPlant(plant.id)}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })
          ) : (
            <p className="species-empty">No plants match your search. Try another name or area.</p>
          )}
        </div>
      </div>
    </section>
  );
}
