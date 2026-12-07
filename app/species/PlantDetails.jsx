"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import PlantGallery from "./PlantGallery";

// Plant pop-up of /species (Figma 648:6114: "3d plant" 648:6113, "plants" 648:6112;
// docs/redesign/R2-species.md D5, D16–D20). Three.js loads only when the 3D tab of a
// modeled plant is shown (D20). Rendered into <body>: .species-browse is its own
// stacking context (z-index 1), which would put the backdrop under the nav.
const ModelViewer = dynamic(() => import("../ModelViewer"), { ssr: false });

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const URL_LINE = /^https?:\/\/\S+$/;

function References({ items }) {
  return (
    <ul className="plant-modal__refs">
      {items.map((line, i) =>
        URL_LINE.test(line) ? (
          <li key={i}>
            <a href={line} target="_blank" rel="noopener noreferrer">
              {line}
            </a>
          </li>
        ) : (
          <li key={i}>{line}</li>
        ),
      )}
    </ul>
  );
}

export default function PlantDetails({
  plant,
  place,
  index,
  total,
  onPrev,
  onNext,
  onClose,
  initialTab,
  backLabel = "Back to Gallery",
  placeLink = true,
}) {
  // "View in 3D" on /map asks for the 3D tab (R1 D.7); a plant without a model falls back.
  const defaultTab =
    initialTab === "photos" ? "photos" : plant.model ? "model" : "photos";
  // The tab resets to the plant's default whenever the plant changes (D18).
  const [tabState, setTabState] = useState({ id: plant.id, tab: defaultTab });
  const tab = tabState.id === plant.id ? tabState.tab : defaultTab;
  const selectTab = (next) => setTabState({ id: plant.id, tab: next });

  const modalRef = useRef(null);
  const headingRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Focus the name on open and on every Previous/Next step.
  useEffect(() => {
    headingRef.current?.focus();
  }, [plant.id]);

  // Escape closes; the body does not scroll while the pop-up is open.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, []);

  // Tab and Shift+Tab wrap inside the pop-up.
  function trapTab(event) {
    if (event.key !== "Tab") return;
    const list = [...modalRef.current.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.getClientRects().length > 0,
    );
    if (!list.length) {
      event.preventDefault();
      return;
    }
    const active = document.activeElement;
    const before = list.filter(
      (el) => el !== active && el.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
    const after = list.filter(
      (el) => el !== active && el.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_PRECEDING,
    );
    if (event.shiftKey && !before.length) {
      event.preventDefault();
      list[list.length - 1].focus();
    } else if (!event.shiftKey && !after.length) {
      event.preventDefault();
      list[0].focus();
    }
  }

  const facts = [
    ["FAMILY", plant.family],
    ["ORIGIN", plant.origin],
    ["STATUS", plant.conservationStatus],
  ].filter(([, value]) => value);
  const uses = plant.uses.filter(Boolean);
  const references = plant.references.filter(Boolean);
  const hasTags = place || plant.tag || plant.model;

  return createPortal(
    <div
      className="plant-modal-backdrop"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="plant-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="plant-modal-title"
        onKeyDown={trapTab}
      >
        {hasTags ? (
          <div className="plant-modal__tags">
            {place ? (
              <span className="plant-modal__pill plant-modal__pill--area">{place.title}</span>
            ) : null}
            {plant.tag ? (
              <span className="plant-modal__pill plant-modal__pill--status">{plant.tag}</span>
            ) : null}
            {plant.model ? (
              <span className="plant-modal__pill plant-modal__pill--model">3D model</span>
            ) : null}
          </div>
        ) : null}

        <div className="plant-modal__body">
          <div className="plant-modal__media">
            {plant.model ? (
              <>
                <div className="plant-modal__tabs">
                  <button
                    type="button"
                    className="plant-modal__tab"
                    aria-pressed={tab === "model"}
                    onClick={() => selectTab("model")}
                  >
                    3D model
                  </button>
                  <button
                    type="button"
                    className="plant-modal__tab"
                    aria-pressed={tab === "photos"}
                    onClick={() => selectTab("photos")}
                  >
                    Photos
                  </button>
                </div>
                {tab === "model" ? (
                  <div className="plant-modal__viewer">
                    <ModelViewer model={plant.model} hotspots={plant.hotspots} plantId={String(plant.id)} surface="plant_popup" />
                  </div>
                ) : (
                  <PlantGallery key={plant.id} photos={plant.photos} name={plant.name} />
                )}
              </>
            ) : (
              <PlantGallery key={plant.id} photos={plant.photos} name={plant.name} tall />
            )}
          </div>

          <div className="plant-modal__details">
            <h2 id="plant-modal-title" className="plant-modal__name" tabIndex={-1} ref={headingRef}>
              {plant.name}
            </h2>
            {plant.scientific ? <p className="plant-modal__sci">{plant.scientific}</p> : null}
            {facts.length ? (
              <dl className="plant-modal__facts">
                {facts.map(([label, value]) => (
                  <div key={label} className="plant-modal__fact">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className="plant-modal__scroll">
              {plant.description ? (
                <section className="plant-modal__section">
                  <h3>About the plant</h3>
                  <p>{plant.description}</p>
                </section>
              ) : null}
              {uses.length ? (
                <section className="plant-modal__section">
                  <h3>Uses and importance</h3>
                  <ul>
                    {uses.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {plant.trivia ? (
                <section className="plant-modal__section">
                  <h3>Did you know?</h3>
                  <p>{plant.trivia}</p>
                </section>
              ) : null}
              {references.length ? (
                <section className="plant-modal__section">
                  <h3>References</h3>
                  <References items={references} />
                </section>
              ) : null}
            </div>
            {place ? (
              <p className="plant-modal__found">
                <span className="plant-modal__found-label">Found at:</span>{" "}
                {placeLink ? (
                  <a className="plant-modal__found-link" href={`/map?place=${place.number}`}>
                    {place.title} · Stop {place.number}
                  </a>
                ) : (
                  <span className="plant-modal__found-value">
                    {place.title} · Stop {place.number}
                  </span>
                )}
              </p>
            ) : null}
          </div>
        </div>

        <div className="plant-modal__actions">
          <div className="plant-modal__steps">
            <button
              type="button"
              className="plant-modal__btn"
              disabled={index === 0}
              onClick={onPrev}
            >
              <span aria-hidden="true">‹</span> Previous
            </button>
            <span className="plant-modal__count">
              {index + 1} of {total}
            </span>
            <button
              type="button"
              className="plant-modal__btn"
              disabled={index === total - 1}
              onClick={onNext}
            >
              Next <span aria-hidden="true">›</span>
            </button>
          </div>
          <button type="button" className="plant-modal__btn plant-modal__back" onClick={onClose}>
            {backLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
