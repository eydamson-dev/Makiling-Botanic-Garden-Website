"use client";

import { useState } from "react";

// Photo viewer of the plant pop-up (R2 D19): one photo at a time; with two or more,
// ‹ › buttons that wrap around and an "i / n" counter. The parent passes
// key={plant.id}, so every plant starts at its first photo.
export default function PlantGallery({ photos, name, tall }) {
  const [index, setIndex] = useState(0);
  const className = `plant-gallery${tall ? " plant-gallery--tall" : ""}`;

  if (!photos.length) {
    return (
      <div className={className}>
        <div className="plant-gallery__empty">No photo yet</div>
      </div>
    );
  }

  const count = photos.length;
  const photo = photos[Math.min(index, count - 1)];
  const step = (delta) => setIndex((current) => (current + delta + count) % count);

  return (
    <div className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={photo.alt || name} />
      {count > 1 ? (
        <>
          <button
            type="button"
            className="plant-gallery__nav plant-gallery__nav--prev"
            aria-label="Previous photo"
            onClick={() => step(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="plant-gallery__nav plant-gallery__nav--next"
            aria-label="Next photo"
            onClick={() => step(1)}
          >
            ›
          </button>
          <p className="plant-gallery__count">
            {index + 1} / {count}
          </p>
        </>
      ) : null}
    </div>
  );
}
