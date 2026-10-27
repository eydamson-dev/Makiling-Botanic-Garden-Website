"use client";

import { useRef, useState } from "react";

// Visual placement editor: click or drag the marker over the real map artwork.
// Coordinates are stored normalized (0..1) so they survive any display size.
export default function StationPlacementPicker({ initialX = 0.5, initialY = 0.5 }) {
  const [x, setX] = useState(Number(initialX));
  const [y, setY] = useState(Number(initialY));
  const hostRef = useRef(null);
  const draggingRef = useRef(false);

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
        Click or drag to place the station pin. Stored as normalized coordinates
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
        <img src="/images/map2/map.webp" alt="Garden map" draggable={false} />
        <span
          className="admin-placement__pin"
          style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
          aria-hidden="true"
        />
      </div>
    </fieldset>
  );
}
