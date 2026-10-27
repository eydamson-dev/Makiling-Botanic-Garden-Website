"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import GardenMap from "./GardenMap";
import StationCard from "./StationCard";
import { speciesProfile } from "./profiles";

// The Three.js viewer is only fetched when a profile is opened.
const SpeciesProfile = dynamic(() => import("./SpeciesProfile"), {
  ssr: false,
});

export default function Map2Client({ data }) {
  const [stationId, setStationId] = useState(null);
  const [profile, setProfile] = useState(null);
  const [resizeToken, setResizeToken] = useState(0);
  const layoutRef = useRef(null);
  const cardRef = useRef(null);

  // A species can sit on any station; find the one that owns it so a
  // /map2?species=<id> deep link can highlight the pin and open its profile.
  // Fall back to the global modeled-species list for plants not yet on a station.
  const findSpecies = useCallback(
    (id) => {
      for (const item of data.stations) {
        const species = item.species.find(
          (entry) => String(entry.id) === String(id),
        );
        if (species) return { station: item, species };
      }
      const standalone = (data.species || []).find(
        (entry) => String(entry.id) === String(id),
      );
      return standalone ? { station: null, species: standalone } : null;
    },
    [data.stations, data.species],
  );

  const station =
    data.stations.find((item) => String(item.id) === String(stationId)) || null;

  // Initial deep link: /map2?station=<id> or /map2?species=<id>.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const speciesParam = params.get("species");
    const stationParam = params.get("station");

    if (speciesParam) {
      const found = findSpecies(speciesParam);
      if (found) {
        setStationId(found.station ? found.station.id : null);
        setProfile(speciesProfile(found.species));
        // Keep ?station= too, so closing the 3D dialog leaves the station card.
        if (found.station) {
          const url = new URL(window.location.href);
          url.searchParams.set("station", found.station.id);
          window.history.replaceState({}, "", url);
        }
      }
    } else if (stationParam) {
      setStationId(stationParam);
    }

    const onPopState = () => {
      const next = new URLSearchParams(window.location.search);
      const nextSpecies = next.get("species");
      const nextStation = next.get("station");
      if (nextSpecies) {
        const found = findSpecies(nextSpecies);
        setStationId(found && found.station ? found.station.id : null);
        setProfile(found ? speciesProfile(found.species) : null);
        return;
      }
      setStationId(nextStation || null);
      setProfile(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [findSpecies]);

  // Keep the station card next to the pin the visitor clicked instead of
  // parking it in the map's top-right corner. The marker is positioned
  // imperatively by GardenMap, so wait a frame (or a few, on a cold deep link)
  // until it leaves its initial off-screen slot.
  useEffect(() => {
    if (!stationId) return;

    let raf = 0;
    let attempts = 0;

    const place = () => {
      const layout = layoutRef.current;
      const card = cardRef.current;
      if (!layout || !card) return;

      // Phones use the bottom-sheet layout; inline offsets would break it.
      if (window.matchMedia("(max-width: 880px)").matches) {
        card.style.left = "";
        card.style.top = "";
        card.style.right = "";
        card.style.visibility = "visible";
        return;
      }

      const marker = layout.querySelector(".map2-marker.is-selected");
      const layoutRect = layout.getBoundingClientRect();
      const markerRect = marker?.getBoundingClientRect();

      if (markerRect && markerRect.left > -1000) {
        const cardW = card.offsetWidth || 400;
        const cardH = card.offsetHeight || 400;
        const pinX = markerRect.left + markerRect.width / 2 - layoutRect.left;
        const pinY = markerRect.top - layoutRect.top;

        let left = pinX + 28;
        if (left + cardW > layoutRect.width) left = pinX - cardW - 28;
        left = Math.max(8, Math.min(left, layoutRect.width - cardW - 8));

        let top = pinY - cardH / 2;
        top = Math.max(8, Math.min(top, layoutRect.height - cardH - 8));

        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
        card.style.right = "auto";
        card.style.visibility = "visible";
        return;
      }

      attempts += 1;
      if (attempts < 90) {
        raf = requestAnimationFrame(place);
      } else {
        card.style.visibility = "visible";
      }
    };

    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, [stationId, resizeToken]);

  useEffect(() => {
    const onResize = () => setResizeToken((value) => value + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const selectStation = useCallback((selected) => {
    setStationId(selected.id);
    setProfile(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("species");
    url.searchParams.set("station", selected.id);
    window.history.pushState({}, "", url);
  }, []);

  const closeStation = useCallback(() => {
    setStationId(null);
    setProfile(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("station");
    url.searchParams.delete("species");
    window.history.pushState({}, "", url);
  }, []);

  const closeProfile = useCallback(() => {
    setProfile(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("species");
    window.history.pushState({}, "", url);
  }, []);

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
    <div className="map2-layout" ref={layoutRef}>
      <GardenMap
        stations={data.stations}
        selectedId={station?.id ?? null}
        onSelect={selectStation}
        onBackgroundClick={closeStation}
      />

      {station ? (
        <StationCard
          station={station}
          cardRef={cardRef}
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
