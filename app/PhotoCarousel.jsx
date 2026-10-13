"use client";

import { useCallback, useEffect, useState } from "react";

// Card media + lightbox for a rental's photo gallery. Shows the first photo on
// the card; clicking it opens a carousel of the whole set. With no photos it
// falls back to the shared placeholder (and is not clickable).
export default function PhotoCarousel({ photos = [], title = "" }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const count = photos.length;

  const close = useCallback(() => setOpen(false), []);
  const next = useCallback(
    () => setIndex((i) => (i + 1) % count),
    [count],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );

  useEffect(() => {
    if (!open) return undefined;

    function onKey(event) {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") next();
      else if (event.key === "ArrowLeft") prev();
    }

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, next, prev]);

  if (count === 0) {
    return <div className="info-card__media media-ph" aria-hidden="true" />;
  }

  const current = photos[index] || photos[0];

  return (
    <>
      <button
        type="button"
        className="info-card__media info-card__media--zoom"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
        aria-label={`View ${count === 1 ? "photo" : "photos"}: ${title}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="info-card__zoom-img"
          src={photos[0].path}
          alt={photos[0].alt || title}
        />
        {count > 1 ? (
          <span className="info-card__zoom-badge">{count} photos</span>
        ) : null}
      </button>

      {open ? (
        <div
          className="carousel"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — photo gallery`}
          onClick={close}
        >
          <div className="carousel__stage" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="carousel__close"
              onClick={close}
              aria-label="Close photo gallery"
            >
              ×
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="carousel__img"
              src={current.path}
              alt={current.alt || title}
            />

            {count > 1 ? (
              <>
                <button
                  type="button"
                  className="carousel__nav carousel__nav--prev"
                  onClick={prev}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="carousel__nav carousel__nav--next"
                  onClick={next}
                  aria-label="Next photo"
                >
                  ›
                </button>
                <p className="carousel__count" aria-live="polite">
                  {index + 1} / {count}
                </p>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
