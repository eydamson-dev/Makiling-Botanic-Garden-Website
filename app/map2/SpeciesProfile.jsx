"use client";

import { useEffect, useRef } from "react";
import ModelViewer from "../ModelViewer";

// Expanded profile from Figma 329:1431. The model area and the info panel are
// separate columns on desktop and stack on mobile.
export default function SpeciesProfile({ profile, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="map2-profile-backdrop"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="map2-profile"
        role="dialog"
        aria-modal="true"
        aria-labelledby="map2-profile-title"
      >
        <button
          type="button"
          ref={closeRef}
          className="map2-profile__close"
          onClick={onClose}
          aria-label="Close 3D profile"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="map2-profile__model">
          <ModelViewer
            model={profile.model}
            hotspots={profile.hotspots || []}
          />
        </div>

        <div className="map2-profile__info">
          <p className="map2-profile__eyebrow">{profile.eyebrow}</p>
          <h2 className="map2-profile__title" id="map2-profile-title">
            {profile.title}
          </h2>
          {profile.scientific ? (
            <p className="map2-profile__scientific">{profile.scientific}</p>
          ) : null}
          <p className="map2-profile__desc">{profile.description}</p>

          {profile.facts?.length ? (
            <dl className="map2-profile__facts">
              {profile.facts.map((fact) => (
                <div key={fact.label} className="map2-profile__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </div>
  );
}
