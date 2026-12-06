"use client";

import { useRef, useState } from "react";

// Visual placement editor: click or drag the marker over the top-down garden
// render. The render is exactly the map frame (R1 D10), so a click here lands
// where the marker lands on /map. Coordinates are stored normalized (0..1).
export default function StationPlacementPicker({
  initialX = 0.5,
  initialY = 0.5,
  number,
  others = [],
  errorX,
  errorY,
}) {
  const [x, setX] = useState(Number(initialX));
  const [y, setY] = useState(Number(initialY));
  const hostRef = useRef(null);
  const draggingRef = useRef(false);
  const error = errorX || errorY;

  function updateFromEvent(event) {
    const host = hostRef.current;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    setX(Number(nx.toFixed(4)));
    setY(Number(ny.toFixed(4)));
  }

  function pointerDown(event) {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromEvent(event);
  }

  function pointerMove(event) {
    if (!draggingRef.current) return;
    updateFromEvent(event);
  }

  function pointerUp() {
    draggingRef.current = false;
  }

  return (
    <fieldset className="admin-fieldset">
      <legend className="admin-field__label">Map position</legend>
      <p className="admin-hint">
        Click or drag to set the marker. Grey dots are the other places. Position
        ({x.toFixed(3)}, {y.toFixed(3)}).
      </p>

      <input type="hidden" name="map_x" value={x} />
      <input type="hidden" name="map_y" value={y} />

      <div
        ref={hostRef}
        className="admin-placement"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/map/garden-topdown.webp"
          alt="Garden map, top view"
          width={1800}
          height={2000}
          draggable={false}
        />
        {others.map((other) => (
          <span
            key={other.id}
            className="admin-placement__other"
            style={{
              left: `${Number(other.map_x) * 100}%`,
              top: `${Number(other.map_y) * 100}%`,
            }}
            aria-hidden="true"
          >
            {other.number}
          </span>
        ))}
        <span
          className="admin-placement__pin"
          style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
          aria-hidden="true"
        >
          {number || ""}
        </span>
      </div>

      {error ? <span className="field__error">{error}</span> : null}
    </fieldset>
  );
}
