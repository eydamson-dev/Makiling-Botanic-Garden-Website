"use client";

// The "3D plants" list in the right panel (Figma 595:2115). Every plant on the map that has
// a 3D model, already ordered by place number then name (getMapPage, R1 D25).
export default function PlantList({ plants, selectedId, onSelect }) {
  return (
    <section className="explore-list" aria-labelledby="explore-list-title">
      <h2 className="explore-list__title" id="explore-list-title">
        3D plants
      </h2>
      {plants.length === 0 ? (
        <p className="explore-list__empty">
          No plants with a 3D model are on the map yet.
        </p>
      ) : (
        <ul className="explore-list__items">
          {plants.map((plant) => (
            <li key={plant.id}>
              <button
                type="button"
                className="explore-list__row"
                aria-current={selectedId === plant.id ? "true" : undefined}
                onClick={() => onSelect(plant)}
              >
                <span className="explore-badge" aria-hidden="true">
                  {plant.place.number}
                </span>
                <span className="explore-list__text">
                  <span className="explore-list__name">{plant.name}</span>
                  <span className="explore-list__sci">{plant.scientific}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
