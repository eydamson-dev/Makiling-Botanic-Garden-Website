"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAP_WIDTH = 2497;
const MAP_HEIGHT = 2719;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// PixiJS renders the illustrated map; station pins are DOM buttons so they stay
// keyboard-accessible and can carry the design's label plates.
export default function GardenMap({
  stations,
  selectedId,
  onSelect,
  onBackgroundClick,
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const appRef = useRef(null);
  const cameraRef = useRef({ scale: 1, x: 0, y: 0, fit: 1 });
  const markerRefs = useRef(new Map());
  const pointerState = useRef({
    pointers: new Map(),
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    startCamX: 0,
    startCamY: 0,
    pinchDistance: 0,
    pinchScale: 1,
    pinchMidX: 0,
    pinchMidY: 0,
  });
  const didInteract = useRef(false);

  const [status, setStatus] = useState("loading");
  const [size, setSize] = useState({ width: 0, height: 0 });

  const fitCamera = useCallback((width, height) => {
    const fit = Math.min(width / MAP_WIDTH, height / MAP_HEIGHT);
    cameraRef.current = {
      scale: fit,
      x: (width - MAP_WIDTH * fit) / 2,
      y: (height - MAP_HEIGHT * fit) / 2,
      fit,
    };
  }, []);

  const applyCamera = useCallback(() => {
    const { scale, x, y } = cameraRef.current;
    const app = appRef.current;
    if (app?.stage) {
      app.stage.position.set(x, y);
      app.stage.scale.set(scale);
    }
    for (const [id, el] of markerRefs.current) {
      const station = stations.find((s) => String(s.id) === String(id));
      if (!station || !el) continue;
      el.style.left = `${x + station.x * MAP_WIDTH * scale}px`;
      el.style.top = `${y + station.y * MAP_HEIGHT * scale}px`;
    }
  }, [stations]);

  const clampCamera = useCallback(() => {
    const { width, height } = size;
    if (!width || !height) return;
    const cam = cameraRef.current;
    cam.scale = clamp(cam.scale, cam.fit * MIN_ZOOM, cam.fit * MAX_ZOOM);
    const mapW = MAP_WIDTH * cam.scale;
    const mapH = MAP_HEIGHT * cam.scale;
    cam.x = mapW <= width ? (width - mapW) / 2 : clamp(cam.x, width - mapW, 0);
    cam.y = mapH <= height ? (height - mapH) / 2 : clamp(cam.y, height - mapH, 0);
  }, [size]);

  const commitCamera = useCallback(() => {
    clampCamera();
    applyCamera();
  }, [applyCamera, clampCamera]);

  const zoomBy = useCallback(
    (factor, anchorX, anchorY) => {
      const { width, height } = size;
      if (!width) return;
      const cam = cameraRef.current;
      const mx = anchorX ?? width / 2;
      const my = anchorY ?? height / 2;
      didInteract.current = true;
      const next = clamp(
        cam.scale * factor,
        cam.fit * MIN_ZOOM,
        cam.fit * MAX_ZOOM,
      );
      cam.x = mx - ((mx - cam.x) * next) / cam.scale;
      cam.y = my - ((my - cam.y) * next) / cam.scale;
      cam.scale = next;
      commitCamera();
    },
    [commitCamera, size],
  );

  // Measure the host and keep the camera fitted on resize.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const height = entry.contentRect.height;
      setSize({ width, height });
      if (!didInteract.current) {
        fitCamera(width, height);
      } else {
        clampCamera();
      }
      applyCamera();
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, [applyCamera, clampCamera, fitCamera]);

  // Initialise Pixi once.
  useEffect(() => {
    let disposed = false;
    let app;

    async function start() {
      try {
        const PIXI = await import("pixi.js");
        app = new PIXI.Application();
        await app.init({
          backgroundAlpha: 0,
          antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          autoDensity: true,
          resizeTo: hostRef.current,
        });
        if (disposed) {
          app.destroy(true);
          return;
        }
        appRef.current = app;
        canvasRef.current?.appendChild(app.canvas);

        const texture = await PIXI.Assets.load("/images/map2/map.webp");
        if (disposed) return;
        const sprite = new PIXI.Sprite(texture);
        sprite.width = MAP_WIDTH;
        sprite.height = MAP_HEIGHT;
        app.stage.addChild(sprite);

        const rect = hostRef.current.getBoundingClientRect();
        fitCamera(rect.width, rect.height);
        applyCamera();
        setStatus("ready");
      } catch (error) {
        console.error("Map2 Pixi initialisation failed:", error);
        if (!disposed) setStatus("fallback");
      }
    }

    start();
    return () => {
      disposed = true;
      appRef.current = null;
      if (app) app.destroy(true, { children: true });
    };
    // Stations do not affect the renderer lifecycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep marker positions fresh when stations load.
  useEffect(() => {
    applyCamera();
  }, [applyCamera]);

  // Wheel zoom needs a non-passive listener.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const onWheel = (event) => {
      if (status !== "ready") return;
      event.preventDefault();
      const rect = host.getBoundingClientRect();
      zoomBy(
        Math.exp(-event.deltaY * 0.0015),
        event.clientX - rect.left,
        event.clientY - rect.top,
      );
    };
    host.addEventListener("wheel", onWheel, { passive: false });
    return () => host.removeEventListener("wheel", onWheel);
  }, [status, zoomBy]);

  // If Pixi is unavailable, still show the map artwork.
  useEffect(() => {
    if (status === "fallback") {
      fitCamera(size.width, size.height);
      applyCamera();
    }
  }, [applyCamera, fitCamera, size, status]);

  function pointerDown(event) {
    if (status !== "ready") return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    didInteract.current = true;
    const state = pointerState.current;
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (state.pointers.size === 1) {
      state.dragging = true;
      state.moved = false;
      state.startX = event.clientX;
      state.startY = event.clientY;
      state.startCamX = cameraRef.current.x;
      state.startCamY = cameraRef.current.y;
    } else if (state.pointers.size === 2) {
      const [a, b] = [...state.pointers.values()];
      state.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      state.pinchScale = cameraRef.current.scale;
      state.pinchMidX = (a.x + b.x) / 2;
      state.pinchMidY = (a.y + b.y) / 2;
      state.dragging = false;
    }
  }

  function pointerMove(event) {
    if (status !== "ready") return;
    const state = pointerState.current;
    if (!state.pointers.has(event.pointerId)) return;
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (state.pointers.size === 2) {
      const [a, b] = [...state.pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (!state.pinchDistance) return;
      const factor = distance / state.pinchDistance;
      const target = clamp(
        state.pinchScale * factor,
        cameraRef.current.fit * MIN_ZOOM,
        cameraRef.current.fit * MAX_ZOOM,
      );
      const host = hostRef.current.getBoundingClientRect();
      const mx = state.pinchMidX - host.left;
      const my = state.pinchMidY - host.top;
      cameraRef.current.scale = state.pinchScale;
      cameraRef.current.x =
        mx - (mx - cameraRef.current.x) * (target / state.pinchScale);
      cameraRef.current.y =
        my - (my - cameraRef.current.y) * (target / state.pinchScale);
      cameraRef.current.scale = target;
      commitCamera();
      return;
    }

    if (!state.dragging) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) state.moved = true;
    cameraRef.current.x = state.startCamX + dx;
    cameraRef.current.y = state.startCamY + dy;
    commitCamera();
  }

  function pointerUp(event) {
    const state = pointerState.current;
    const wasDragging = state.dragging;
    const moved = state.moved;
    state.pointers.delete(event.pointerId);
    if (state.pointers.size === 0) {
      state.dragging = false;
      state.pinchDistance = 0;
      if (wasDragging && !moved) onBackgroundClick?.();
    }
  }

  const selected = String(selectedId ?? "");

  return (
    <div className="map2-map">
      <div className="map2-map__head">
        <p className="map2-map__hint">
          Drag to pan · scroll or pinch to zoom · tap a station pin
        </p>
        <div className="map2-map__zoom">
          <button
            type="button"
            className="map2-zoom-btn"
            onClick={() => zoomBy(1 / 1.35)}
            aria-label="Zoom out"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map/zoom-out.svg" alt="" />
          </button>
          <button
            type="button"
            className="map2-zoom-btn"
            onClick={() => zoomBy(1.5)}
            aria-label="Zoom in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map/zoom-in.svg" alt="" />
          </button>
        </div>
      </div>

      <div
        ref={hostRef}
        className={`map2-canvas${status === "ready" ? " is-ready" : ""}`}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
      >
        <div ref={canvasRef} className="map2-canvas__pixi" />
        {status === "fallback" ? (
          <div className="map2-canvas__fallback">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map2/map.webp" alt="" />
          </div>
        ) : null}

        {stations.map((station) => (
          <button
            key={station.id}
            type="button"
            ref={(el) => {
              if (el) markerRefs.current.set(String(station.id), el);
              else markerRefs.current.delete(String(station.id));
            }}
            className={`map2-marker${
              selected === String(station.id) ? " is-selected" : ""
            }${station.x > 0.55 ? " is-left" : ""}`}
            style={{ left: -9999, top: -9999 }}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              onSelect?.(station);
            }}
            aria-label={`${station.eyebrow ? `${station.eyebrow}: ` : ""}${station.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="map2-marker__pin" src="/images/map2/pin.png" alt="" />
            <span className="map2-marker__label">
              {station.eyebrow || "STATION"}
            </span>
          </button>
        ))}

        {status === "loading" ? (
          <div className="map2-loading" role="status">
            Loading the garden map…
          </div>
        ) : null}
      </div>
    </div>
  );
}
