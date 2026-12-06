"use client";

import { useMemo, useState } from "react";
import GardenMap from "./GardenMap";
import MapLegend from "./MapLegend";
import PlantList from "./PlantList";

// Figma 595:2152 placeholder icon (cube, 40px) for the preview window.
function CubeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 3.333L5 11.667V28.333L20 36.667L35 28.333V11.667L20 3.333Z"
        stroke="#8A9186"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5 11.667L20 20M20 20L35 11.667M20 20V36.667"
        stroke="#8A9186"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Client owner of the Explore Map: the 3D map, the "3D plants" list, the preview window and
// the legend (R1 Appendix D.2). T5 keeps the selection but still shows the Figma placeholder
// in the preview; T6 fills it with the plant's model, its photo or the no-model placeholder.
export default function MapExplorer({ places, plants }) {
  const listPlants = useMemo(() => plants.filter((plant) => plant.model), [plants]);
  const [focus, setFocus] = useState(null);
  const [activePlaceId, setActivePlaceId] = useState(null);
  const [selectedPlantId, setSelectedPlantId] = useState(
    listPlants[0]?.id ?? null,
  );

  return (
    <section className="explore" aria-label="Garden map and plants">
      <div className="explore-layout">
        <div className="explore-map">
          <GardenMap
            places={places}
            focus={focus}
            activePlaceId={activePlaceId}
            onMarkerSelect={setActivePlaceId}
          />
        </div>

        <aside className="explore-panel" aria-label="Plants on the map">
          <PlantList
            plants={listPlants}
            selectedId={selectedPlantId}
            onSelect={(plant) => {
              setSelectedPlantId(plant.id);
              setFocus({ placeId: plant.place.id, token: Date.now() });
            }}
          />

          {/* T6 replaces this with PlantPreview (model, photo or "No 3D model yet"). */}
          <section className="explore-preview" aria-label="Plant preview">
            <div className="explore-preview__media">
              <div className="explore-preview__placeholder">
                <CubeIcon />
                <span>Select a plant on the map</span>
              </div>
            </div>
            <div className="explore-preview__text" />
          </section>
        </aside>

        <MapLegend places={places} />
      </div>
    </section>
  );
}
