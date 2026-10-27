// Shared payloads for the Map2 3D viewer dialog. Both the station card and the
// /map2?species=<id> deep link build the same shape so the dialog always renders
// the same fields.

export function stationProfile(station) {
  return {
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
            value: station.species.map((species) => species.name).join(", "),
          }
        : null,
    ].filter(Boolean),
    model: station.model,
    hotspots: station.hotspots,
  };
}

export function speciesProfile(species) {
  return {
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
  };
}
