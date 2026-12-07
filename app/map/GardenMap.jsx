"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import PlaceCard from "./PlaceCard";
import { track } from "../../lib/analytics";

// Three.js only reaches the browser, and only when WebGL 2 is there (R1 D19).
const GardenScene = dynamic(() => import("./GardenScene"), {
  ssr: false,
  loading: () => null,
});

const POSTER_W = 1800;
const POSTER_H = 2000;
const CARD_GAP = 24;
const CARD_EDGE = 8;

// Poster first, 3D after (R1 D19): the top-down render carries the markers until the GLB has
// loaded and projected its first frame; without WebGL 2, or after a load error, it stays.
// The hover card (R1 D15, Appendix D.5) lives here, beside its marker or below the map.
export default function GardenMap({
  places,
  plantsById,
  focus,
  activePlaceId,
  cardPlaceId,
  onCardChange,
  onMarkerSelect,
  onOpenPlant,
}) {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const markerRefs = useRef(new Map());
  const draggedRef = useRef(false);
  const [mode, setMode] = useState("loading");
  const [withScene, setWithScene] = useState(false);
  const [zoomCommand, setZoomCommand] = useState(null);
  const [zoomState, setZoomState] = useState({ canIn: true, canOut: false });
  const [below, setBelow] = useState(false);
  const [cardPos, setCardPos] = useState(null);

  // The card's close timer, how it was opened, and the current card for the scene's
  // camera callback (which must keep one identity for the whole session).
  const closeTimer = useRef(0);
  const howRef = useRef(null);
  const skipFocusOpen = useRef(false);
  const cardIdRef = useRef(cardPlaceId);
  const onCardChangeRef = useRef(onCardChange);
  useEffect(() => {
    cardIdRef.current = cardPlaceId;
    onCardChangeRef.current = onCardChange;
  });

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
    else {
      setMode("poster");
      track("map_3d_unavailable", { reason: "no_webgl2" });
    }
  }, []);

  // At <= 760 the card shows below the map instead of beside the marker (R1 D20).
  useEffect(() => {
    if (typeof matchMedia !== "function") return undefined;
    const query = matchMedia("(max-width: 760px)");
    const update = () => setBelow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = 0;
    }
  }, []);

  const openCard = useCallback(
    (placeId, how) => {
      cancelClose();
      howRef.current = how;
      onCardChange(placeId, how);
    },
    [cancelClose, onCardChange],
  );

  const closeCard = useCallback(
    (how) => {
      cancelClose();
      howRef.current = null;
      if (cardIdRef.current !== null) onCardChange(null, how);
    },
    [cancelClose, onCardChange],
  );

  // The pointer may travel from the marker to the card: close 200 ms after it left both.
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = 0;
      closeCard("hover");
    }, 200);
  }, [cancelClose, closeCard]);

  useEffect(() => cancelClose, [cancelClose]);

  // A keyboard open moves focus into the card: its first button, or the card itself for a
  // place without plants (D.5).
  const focusCard = useCallback(() => {
    const card = cardRef.current;
    const target = card?.querySelector("button, a[href]") || card;
    target?.focus();
  }, []);

  // Escape closes the card and hands focus back to its marker.
  const closeToMarker = useCallback(
    (placeId) => {
      cancelClose();
      howRef.current = null;
      skipFocusOpen.current = true;
      markerRefs.current.get(placeId)?.focus();
      skipFocusOpen.current = false;
      onCardChange(null, "escape");
    },
    [cancelClose, onCardChange],
  );

  // Focus leaving the marker and the card together closes it; moving between them does not.
  const handleFocusOut = useCallback(
    (event) => {
      const next = event.relatedTarget;
      if (
        next &&
        (next.closest?.(".explore-card") || next.closest?.(".explore-marker"))
      ) {
        return;
      }
      closeCard("focus");
    },
    [closeCard],
  );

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

  // Card placement (R1 Appendix D.5), measured after the card rendered. A keyboard open
  // also moves focus into the card.
  useLayoutEffect(() => {
    if (cardPlaceId === null) {
      setCardPos(null);
      return;
    }
    const card = cardRef.current;
    const wrap = wrapRef.current;
    const marker = markerRefs.current.get(cardPlaceId);
    if (card && wrap && marker && !below) {
      const w = wrap.getBoundingClientRect();
      const m = marker.getBoundingClientRect();
      const mx = m.x + m.width / 2 - w.x;
      const my = m.y + m.height / 2 - w.y;
      const cw = card.offsetWidth;
      const ch = card.offsetHeight;
      const left =
        mx + CARD_GAP + cw <= w.width
          ? mx + CARD_GAP
          : Math.max(CARD_EDGE, mx - CARD_GAP - cw);
      const top = Math.min(
        Math.max(CARD_EDGE, my - ch / 2),
        Math.max(CARD_EDGE, w.height - ch - CARD_EDGE),
      );
      setCardPos({ id: cardPlaceId, left, top });
    }
    if (howRef.current === "keyboard") {
      howRef.current = null;
      focusCard();
    }
  }, [below, cardPlaceId, focusCard]);

  // Stable handlers: GardenScene keys its listeners and its view setup on them.
  const onReady = useCallback(() => setMode("3d"), []);
  const onError = useCallback(() => {
    setWithScene(false);
    setMode("poster");
    track("map_3d_unavailable", { reason: "scene_error" });
  }, []);
  // A camera move closes the card: it would no longer point at its marker (D.5).
  const onCameraMove = useCallback(() => {
    if (cardIdRef.current === null) return;
    howRef.current = null;
    onCardChangeRef.current(null, "camera");
  }, []);

  const status =
    mode === "loading"
      ? "Loading the 3D map…"
      : mode === "poster"
        ? "3D view unavailable — showing the map picture."
        : "";

  const cardPlace =
    cardPlaceId === null
      ? null
      : places.find((place) => place.id === cardPlaceId) ?? null;
  const cardPlant =
    cardPlace && cardPlace.featuredId
      ? plantsById[cardPlace.featuredId] ?? null
      : null;
  const positioned = cardPos !== null && cardPos.id === cardPlaceId;

  const card = cardPlace ? (
    <div
      key={cardPlace.id}
      ref={cardRef}
      id="explore-card"
      className={below ? "explore-card explore-card--below" : "explore-card"}
      role="group"
      aria-label={`${cardPlace.number}. ${cardPlace.title}`}
      tabIndex={cardPlant ? undefined : -1}
      style={
        below
          ? undefined
          : {
              left: positioned ? cardPos.left : 0,
              top: positioned ? cardPos.top : 0,
              visibility: positioned ? undefined : "hidden",
            }
      }
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") cancelClose();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") scheduleClose();
      }}
      onBlur={handleFocusOut}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeToMarker(cardPlace.id);
      }}
    >
      <PlaceCard
        place={cardPlace}
        plant={cardPlant}
        onOpen={() => onOpenPlant(cardPlant.id)}
      />
    </div>
  ) : null;

  return (
    <>
      <div className="explore-stage-wrap" ref={wrapRef}>
        <div
          className="explore-stage"
          ref={stageRef}
          data-scene={mode}
          role="region"
          aria-label="Garden map"
          onPointerDown={(event) => {
            // A tap or click on empty map closes the card (R1 D15).
            if (event.target.closest?.(".explore-marker, .explore-zoom")) return;
            closeCard("tap");
          }}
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
                  aria-expanded={cardPlaceId === place.id}
                  aria-controls="explore-card"
                  onPointerDown={(event) => event.stopPropagation()}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") openCard(place.id, "hover");
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") scheduleClose();
                  }}
                  onFocus={() => {
                    if (!skipFocusOpen.current) openCard(place.id, "focus");
                  }}
                  onBlur={handleFocusOut}
                  onKeyDown={(event) => {
                    if (event.key !== "Escape") return;
                    if (cardPlaceId !== place.id) return;
                    closeToMarker(place.id);
                  }}
                  onClick={(event) => {
                    onMarkerSelect(place.id);
                    track("map_place_select", { place_number: place.number, place_name: place.title });
                    // A keyboard click (Enter or Space) has no pointer detail. Its card is
                    // already open from the focus, so focus moves into it right here.
                    if (event.detail !== 0) openCard(place.id, "tap");
                    else if (cardPlaceId === place.id) focusCard();
                    else openCard(place.id, "keyboard");
                  }}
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

        {below ? null : card}
      </div>

      {below ? card : null}
    </>
  );
}
