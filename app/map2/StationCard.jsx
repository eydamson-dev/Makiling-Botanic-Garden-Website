"use client";

// Station popup from Figma 362:321: photo, station eyebrow/title, description,
// notable species, and the entry point to the 3D species viewer.
export default function StationCard({ station, onClose, onOpenProfile }) {
  const speciesWithModel = station.species.find((s) => s.model);
  const hasModel = Boolean(station.model) || Boolean(speciesWithModel);
  const profileSpecies =
    station.species.find((s) => s.featured && s.model) ||
    station.species.find((s) => s.model) ||
    null;

  function openStationModel() {
    onOpenProfile?.({
      kind: "station",
      eyebrow: "STATION PROFILE",
      title: station.title,
      scientific: "",
      description: station.description,
      facts: [
        station.eyebrow ? { label: "STATION", value: station.eyebrow } : null,
        station.species.length
          ? {
              label: "NOTABLE PLANTS",
              value: station.species.map((s) => s.name).join(", "),
            }
          : null,
      ].filter(Boolean),
      model: station.model,
      hotspots: station.hotspots,
    });
  }

  return (
    <aside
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
                      onClick={() =>
                        onOpenProfile?.({
                          kind: "species",
                          eyebrow: "SPECIES PROFILE",
                          title: species.name,
                          scientific: species.scientific,
                          description: species.description,
                          facts: [
                            species.bloomSeason
                              ? { label: "BLOOM SEASON", value: species.bloomSeason }
                              : null,
                            species.conservationStatus
                              ? {
                                  label: "CONSERVATION STATUS",
                                  value: species.conservationStatus,
                                }
                              : null,
                          ].filter(Boolean),
                          model: species.model,
                          hotspots: species.hotspots,
                        })
                      }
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
            onClick={() => {
              if (station.model) {
                openStationModel();
                return;
              }
              const species = profileSpecies;
              if (!species) return;
              onOpenProfile?.({
                kind: "species",
                eyebrow: "SPECIES PROFILE",
                title: species.name,
                scientific: species.scientific,
                description: species.description,
                facts: [
                  species.bloomSeason
                    ? { label: "BLOOM SEASON", value: species.bloomSeason }
                    : null,
                  species.conservationStatus
                    ? {
                        label: "CONSERVATION STATUS",
                        value: species.conservationStatus,
                      }
                    : null,
                ].filter(Boolean),
                model: species.model,
                hotspots: species.hotspots,
              });
            }}
          >
            View in 3D
          </button>
        ) : null}
        <button type="button" className="map2-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </aside>
  );
}
