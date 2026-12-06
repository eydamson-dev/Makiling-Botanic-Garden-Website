"use client";

import SpeciesCard from "../species/SpeciesCard";

// The hover card of a map marker (R1 D15, Appendix D.5). A place with plants shows the R2
// species card (Figma 646:4652) of its featured plant with the place as the area line; a
// place without plants shows its number, name and description.
export default function PlaceCard({ place, plant, onOpen }) {
  if (plant) {
    return <SpeciesCard plant={plant} area={place.title} onOpen={() => onOpen()} />;
  }

  return (
    <div className="explore-place-card">
      <span className="explore-badge">{place.number}</span>
      <h3 className="explore-place-card__title">{place.title}</h3>
      <p className="explore-place-card__text">
        {place.description || "No plants listed here yet."}
      </p>
    </div>
  );
}
