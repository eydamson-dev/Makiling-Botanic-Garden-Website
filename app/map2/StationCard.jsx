"use client";

import { speciesProfile, stationProfile } from "./profiles";

// Station popup from Figma 362:321: photo, station eyebrow/title, description,
// notable species, and the entry point to the 3D species viewer.
export default function StationCard({
  station,
  cardRef,
  onClose,
  onOpenProfile,
}) {
  const profileSpecies =
    station.species.find((s) => s.featured && s.model) ||
    station.species.find((s) => s.model) ||
    null;

  const hasStationModel = Boolean(station.model);
  const hasModel = hasStationModel || Boolean(profileSpecies);

  function openPrimaryModel() {
    if (hasStationModel) {
      onOpenProfile?.(stationProfile(station));
      return;
    }
    if (profileSpecies) onOpenProfile?.(speciesProfile(profileSpecies));
  }

  return (
    <aside
      ref={cardRef}
      className="map2-card"
      aria-labelledby={`station-${station.id}-title`}
      role="dialog"
      aria-modal="false"
    >
      <button
        type="button"
        className="map2-card__close"
        onClick={onClose}
        aria-label="Close station"
      >
        <span aria-hidden="true">×</span>
      </button>

      {station.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="map2-card__photo"
          src={station.photo}
          alt={station.photoAlt || ""}
        />
      ) : (
        <div className="map2-card__photo map2-card__photo--empty" aria-hidden="true" />
      )}

      <p className="map2-card__eyebrow">{station.eyebrow || "STATION"}</p>
      <h2 className="map2-card__title" id={`station-${station.id}-title`}>
        {station.title}
      </h2>
      <p className="map2-card__desc">{station.description}</p>

      {station.species.length ? (
        <div className="map2-card__plants">
          <p className="map2-card__plants-label">Notable plants here</p>
          <ul>
            {station.species.map((species) => {
              const canView = Boolean(species.model);
              return (
                <li key={species.id}>
                  {canView ? (
                    <button
                      type="button"
                      className="map2-card__plant"
                      onClick={() => onOpenProfile?.(speciesProfile(species))}
                    >
                      {species.name}
                    </button>
                  ) : (
                    <span>{species.name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <div className="map2-card__actions">
        {hasModel ? (
          <button
            type="button"
            className="map2-btn map2-btn--primary"
            onClick={openPrimaryModel}
          >
            View 3D profile
          </button>
        ) : null}
        <button type="button" className="map2-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </aside>
  );
}
