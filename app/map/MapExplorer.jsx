"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import GardenMap from "./GardenMap";
import MapLegend from "./MapLegend";
import PlantDetails from "../species/PlantDetails";
import PlantList from "./PlantList";
import PlantPreview from "./PlantPreview";
import { track } from "../../lib/analytics";

// Client owner of the Explore Map: the 3D map and its hover card, the "3D plants" list, the
// preview window, the legend and the plant pop-up (R1 Appendix D.2).
export default function MapExplorer({ places, plants }) {
  const listPlants = useMemo(() => plants.filter((plant) => plant.model), [plants]);
  const plantsById = useMemo(() => {
    const byId = {};
    for (const plant of plants) byId[plant.id] = plant;
    return byId;
  }, [plants]);

  const [focus, setFocus] = useState(null);
  const [activePlaceId, setActivePlaceId] = useState(null);
  const [cardPlaceId, setCardPlaceId] = useState(null);
  const [selectedPlantId, setSelectedPlantId] = useState(
    listPlants[0]?.id ?? null,
  );
  const [openPlant, setOpenPlant] = useState(null);
  const openerRef = useRef(null);

  // Opening the card of a place that has plants also loads that plant into the preview
  // (R1 D15, D16); a place without plants leaves the selection alone.
  const handleCardChange = useCallback(
    (placeId) => {
      setCardPlaceId(placeId);
      if (placeId === null) return;
      const place = places.find((entry) => entry.id === placeId);
      if (place?.featuredId) setSelectedPlantId(place.featuredId);
    },
    [places],
  );

  const openPlantById = useCallback((id, initialTab) => {
    openerRef.current = document.activeElement;
    setOpenPlant({ id, initialTab });
  }, []);

  // Focus returns to whatever opened the pop-up when it closes (R1 Appendix D.7).
  useEffect(() => {
    if (openPlant !== null) return;
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener && opener.isConnected) opener.focus();
  }, [openPlant]);

  // /map?place=<N> (R1 D18), read once on mount: the camera centres on the place, its
  // marker goes active and its featured plant fills the preview. No card opens, and an
  // unknown or invalid number is ignored.
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("place");
    if (raw === null) return;
    const number = Number(raw);
    if (!Number.isInteger(number)) return;
    const place = places.find((entry) => entry.number === number);
    if (!place) return;
    setActivePlaceId(place.id);
    setFocus({ placeId: place.id, token: Date.now() });
    if (place.featuredId) setSelectedPlantId(place.featuredId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedPlant =
    selectedPlantId === null ? null : plantsById[selectedPlantId] ?? null;

  // Previous/Next step through every plant on the map, by place number then name (D17).
  const openIndex =
    openPlant === null
      ? -1
      : plants.findIndex((plant) => plant.id === openPlant.id);
  const openPlantData = openIndex === -1 ? null : plants[openIndex];

  // plant_view whenever the pop-up shows a plant: open and Previous/Next (A2 AD2).
  useEffect(() => {
    if (!openPlantData) return;
    track("plant_view", {
      plant_id: String(openPlantData.id),
      plant_name: openPlantData.name,
      source: "map",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPlantData?.id]);

  const stepPlant = (delta) => {
    const next = plants[openIndex + delta];
    if (next) setOpenPlant({ id: next.id, initialTab: openPlant.initialTab });
  };

  return (
    <section className="explore" aria-label="Garden map and plants">
      <div className="explore-layout">
        <div className="explore-map">
          <GardenMap
            places={places}
            plantsById={plantsById}
            focus={focus}
            activePlaceId={activePlaceId}
            cardPlaceId={cardPlaceId}
            onCardChange={handleCardChange}
            onMarkerSelect={setActivePlaceId}
            onOpenPlant={openPlantById}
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

          <PlantPreview
            plant={selectedPlant}
            onOpen={(initialTab) => openPlantById(selectedPlant.id, initialTab)}
          />
        </aside>

        <MapLegend places={places} />
      </div>

      {openPlantData ? (
        <PlantDetails
          plant={openPlantData}
          place={openPlantData.place}
          index={openIndex}
          total={plants.length}
          onPrev={() => stepPlant(-1)}
          onNext={() => stepPlant(1)}
          onClose={() => setOpenPlant(null)}
          initialTab={openPlant.initialTab}
          backLabel="Back to Map"
          placeLink={false}
        />
      ) : null}
    </section>
  );
}
