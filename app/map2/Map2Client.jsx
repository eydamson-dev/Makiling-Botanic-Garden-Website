"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import GardenMap from "./GardenMap";
import StationCard from "./StationCard";

// The Three.js viewer is only fetched when a profile is opened.
const SpeciesProfile = dynamic(() => import("./SpeciesProfile"), {
  ssr: false,
});

export default function Map2Client({ data }) {
  const [stationId, setStationId] = useState(null);
  const [profile, setProfile] = useState(null);

  const station =
    data.stations.find((item) => String(item.id) === String(stationId)) || null;

  // Initial deep link: /map2?station=<id>
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("station");
    if (initial) setStationId(initial);

    const onPopState = () => {
      setStationId(
        new URLSearchParams(window.location.search).get("station") || null,
      );
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const selectStation = useCallback((selected) => {
    setStationId(selected.id);
    const url = new URL(window.location.href);
    url.searchParams.set("station", selected.id);
    window.history.pushState({}, "", url);
  }, []);

  const closeStation = useCallback(() => {
    setStationId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("station");
    window.history.pushState({}, "", url);
  }, []);

  const closeProfile = useCallback(() => setProfile(null), []);

  // Escape closes the topmost layer.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (profile) setProfile(null);
      else if (station) closeStation();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeStation, profile, station]);

  return (
    <div className="map2-layout">
      <GardenMap
        stations={data.stations}
        selectedId={station?.id ?? null}
        onSelect={selectStation}
        onBackgroundClick={closeStation}
      />

      {station ? (
        <StationCard
          station={station}
          onClose={closeStation}
          onOpenProfile={setProfile}
        />
      ) : null}

      {profile ? (
        <SpeciesProfile profile={profile} onClose={closeProfile} />
      ) : null}
    </div>
  );
}
