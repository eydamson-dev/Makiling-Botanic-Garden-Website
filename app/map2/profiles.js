// Shared payload for the Map2 3D viewer dialog. Stations never own a 3D model;
// the viewer always describes a plant/species.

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
