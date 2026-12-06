"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

// Three.js only reaches the browser, and only when WebGL 2 is there (R1 D19).
const GardenScene = dynamic(() => import("./GardenScene"), {
  ssr: false,
  loading: () => null,
});

const POSTER_W = 1800;
const POSTER_H = 2000;

// Poster first, 3D after (R1 D19): the top-down render carries the markers until the GLB has
// loaded and projected its first frame; without WebGL 2, or after a load error, it stays.
export default function GardenMap({ places, focus, activePlaceId, onMarkerSelect }) {
  const stageRef = useRef(null);
  const markerRefs = useRef(new Map());
  const draggedRef = useRef(false);
  const [mode, setMode] = useState("loading");
  const [withScene, setWithScene] = useState(false);
  const [zoomCommand, setZoomCommand] = useState(null);
  const [zoomState, setZoomState] = useState({ canIn: true, canOut: false });

  useEffect(() => {
    let supported = false;
    try {
      supported = Boolean(
        document.createElement("canvas").getContext("webgl2"),
      );
    } catch {
      supported = false;
    }
    if (supported) setWithScene(true);
    else setMode("poster");
  }, []);

  // Marker positions on the contained poster (R1 Appendix D.4), while the scene does not own
  // them yet.
  const placeOnPoster = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(w / POSTER_W, h / POSTER_H);
    const ox = (w - POSTER_W * scale) / 2;
    const oy = (h - POSTER_H * scale) / 2;
    for (const place of places) {
      const el = markerRefs.current.get(place.id);
      if (!el) continue;
      const px = ox + place.x * POSTER_W * scale;
      const py = oy + place.y * POSTER_H * scale;
      el.style.transform = `translate(${px - 16}px, ${py - 16}px)`;
      el.style.visibility = "visible";
    }
  }, [places]);

  useLayoutEffect(() => {
    if (mode === "3d") return undefined;
    placeOnPoster();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(placeOnPoster);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [mode, placeOnPoster]);

  // Stable handlers: GardenScene keys its listeners and its view setup on them.
  const onReady = useCallback(() => setMode("3d"), []);
  const onError = useCallback(() => {
    setWithScene(false);
    setMode("poster");
  }, []);
  // T6 closes the hover card here.
  const onCameraMove = useCallback(() => {}, []);

  const status =
    mode === "loading"
      ? "Loading the 3D map…"
      : mode === "poster"
        ? "3D view unavailable — showing the map picture."
        : "";

  return (
    <div className="explore-stage-wrap">
      <div
        className="explore-stage"
        ref={stageRef}
        data-scene={mode}
        role="region"
        aria-label="Garden map"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="explore-stage__poster"
          src="/images/map/garden-topdown.webp"
          width={POSTER_W}
          height={POSTER_H}
          alt=""
        />

        {withScene && mode !== "poster" ? (
          <GardenScene
            places={places}
            stageRef={stageRef}
            markerRefs={markerRefs}
            focus={focus}
            zoomCommand={zoomCommand}
            draggedRef={draggedRef}
            onReady={onReady}
            onError={onError}
            onZoomState={setZoomState}
            onCameraMove={onCameraMove}
          />
        ) : null}

        <ul className="explore-markers" aria-label="Places on the map">
          {places.map((place) => (
            <li key={place.id}>
              <button
                type="button"
                className={
                  activePlaceId === place.id
                    ? "explore-marker is-active"
                    : "explore-marker"
                }
                // Lower numbers draw on top (R1 D13).
                style={{ zIndex: 1000 - place.number }}
                ref={(el) => {
                  if (el) markerRefs.current.set(place.id, el);
                  else markerRefs.current.delete(place.id);
                }}
                aria-label={`${place.number}. ${place.title}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => onMarkerSelect(place.id)}
              >
                <span className="explore-marker__dot">{place.number}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="explore-zoom" hidden={mode !== "3d"}>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={!zoomState.canIn}
            onClick={() => setZoomCommand({ dir: "in", token: Date.now() })}
          >
            +
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            disabled={!zoomState.canOut}
            onClick={() => setZoomCommand({ dir: "out", token: Date.now() })}
          >
            –
          </button>
        </div>

        <p className="explore-stage__status" role="status">
          {status}
        </p>
      </div>
    </div>
  );
}
