"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PlantDetails from "./PlantDetails";
import SpeciesCard from "./SpeciesCard";
import { track } from "../../lib/analytics";

// /species browser (Figma 638:1493, docs/redesign/R2-species.md D10–D15): search,
// "Browse by area" sidebar, results line + sort, one sorted card grid between two lines (D4).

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

// D13: a sort field that does not start with A–Z once accents are stripped (or an
// empty scientific name) sorts after every other plant.
function startsWithLetter(text) {
  const first = (text || "")
    .charAt(0)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
  return /^[A-Z]$/.test(first);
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
  // The plant whose pop-up is open (string id), or null.
  const [openId, setOpenId] = useState(null);
  // The Previous/Next button just pressed, so focus can move off it if it turns disabled (D18).
  const stepRef = useRef(null);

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

  // search: 1 s after typing stops, never empty, not the term sent last (A2 AD5).
  const lastSearch = useRef("");
  useEffect(() => {
    if (!trimmed || trimmed === lastSearch.current) return undefined;
    const timer = setTimeout(() => {
      lastSearch.current = trimmed;
      track("search", { search_term: trimmed });
    }, 1000);
    return () => clearTimeout(timer);
  }, [trimmed]);

  const visible = useMemo(() => {
    const needle = trimmed.toLowerCase();
    const sorted = filterByArea(plants, areaKey)
      .filter(
        (plant) =>
          !needle ||
          plant.name.toLowerCase().includes(needle) ||
          plant.scientific.toLowerCase().includes(needle),
      )
      .sort(SORTERS[sort]);
    const field = (plant) => (sort === "sci-asc" ? plant.scientific : plant.name);
    return [
      ...sorted.filter((plant) => startsWithLetter(field(plant))),
      ...sorted.filter((plant) => !startsWithLetter(field(plant))),
    ];
  }, [plants, areaKey, trimmed, sort]);

  const areaLabel =
    areaKey === "all" ? "All" : areaKey === "3d" ? "3D plant models" : selectedArea?.title || "";
  const sortLine = SORTS.find((option) => option.value === sort).line;
  const resultsLine =
    `Showing ${visible.length} plant${visible.length === 1 ? "" : "s"} · ${areaLabel}, sorted by ${sortLine}` +
    (trimmed ? ` · matching “${trimmed}”` : "");

  function selectArea(key) {
    setAreaKey(key);
    writeParam("area", key === "all" ? null : key);
    const label =
      key === "all"
        ? "All"
        : key === "3d"
          ? "3D plant models"
          : areas.find((area) => String(area.id) === key)?.title || key;
    track("species_filter", { area: label });
  }

  const areaOf = (plant) => (selectedArea ? selectedArea.title : plant.areas[0]?.title || "");

  function openPlant(id) {
    setOpenId(String(id));
    writeParam("plant", String(id));
  }

  const openIndex = openId === null ? -1 : visible.findIndex((plant) => String(plant.id) === openId);
  const openPlantData = openIndex === -1 ? null : visible[openIndex];

  // plant_view whenever the pop-up shows a plant: open, Previous/Next and the ?plant= deep
  // link (A2 AD2).
  useEffect(() => {
    if (!openPlantData) return;
    track("plant_view", {
      plant_id: String(openPlantData.id),
      plant_name: openPlantData.name,
      source: "species",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPlantData?.id]);

  function stepPlant(delta) {
    const next = visible[openIndex + delta];
    if (!next) return;
    stepRef.current = delta < 0 ? "prev" : "next";
    openPlant(next.id);
  }

  function closePlant() {
    const closedId = openId;
    setOpenId(null);
    writeParam("plant", null);
    // Return focus to the card of the plant that was open (D18).
    document.querySelector(`.species-card__open[data-plant-id="${closedId}"]`)?.focus();
  }

  // D18: when the pressed Previous/Next button turns disabled, focus the other one. This
  // runs after PlantDetails has focused the name (child effects run first).
  useEffect(() => {
    const step = stepRef.current;
    stepRef.current = null;
    if (!step) return;
    const [prev, next] = document.querySelectorAll(".plant-modal__steps .plant-modal__btn");
    if (step === "next" && next?.disabled) prev?.focus();
    if (step === "prev" && prev?.disabled) next?.focus();
  }, [openId]);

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
              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  track("species_sort", { sort: event.target.value });
                }}
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="species-list">
            {visible.length ? (
              <ul className="species-grid">
                {visible.map((plant) => (
                  <li key={plant.id}>
                    <SpeciesCard
                      plant={plant}
                      area={areaOf(plant)}
                      onOpen={() => openPlant(plant.id)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="species-empty">No plants match your search. Try another name or area.</p>
            )}
          </div>
        </div>
      </div>

      {openPlantData ? (
        <PlantDetails
          plant={openPlantData}
          place={openPlantData.areas[0] || null}
          index={openIndex}
          total={visible.length}
          onPrev={() => stepPlant(-1)}
          onNext={() => stepPlant(1)}
          onClose={closePlant}
        />
      ) : null}
    </section>
  );
}
