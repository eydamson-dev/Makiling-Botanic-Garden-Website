"use client";

import dynamic from "next/dynamic";

// Three.js only reaches the browser (next/dynamic with ssr: false needs a Client
// Component). The viewer keeps its own classes (R1 D24); pages.css sizes it for the
// 295px preview box.
const ModelViewer = dynamic(() => import("../ModelViewer"), { ssr: false });

// Figma 595:2152 placeholder icon: the /species sidebar cube at 40px (R1 Appendix D.6).
function CubeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1.334L2 4.667V11.334L8 14.667L14 11.334V4.667L8 1.334Z"
        stroke="#4A5048"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M2 4.666L8 8M8 8L14 4.666M8 8V14.666"
        stroke="#4A5048"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Placeholder({ text }) {
  return (
    <div className="explore-preview__placeholder">
      <CubeIcon />
      <span>{text}</span>
    </div>
  );
}

// The preview window of /map (R1 D16, Appendix D.6): the selected plant's 3D model, else
// its first photo, else the Figma placeholder; then the name, its place and the button
// that opens the pop-up.
export default function PlantPreview({ plant, onOpen }) {
  if (!plant) {
    return (
      <section className="explore-preview" aria-label="Plant preview">
        <div className="explore-preview__media">
          <Placeholder text="Select a plant on the map" />
        </div>
      </section>
    );
  }

  const photo = plant.photos[0];
  const filled = Boolean(plant.model || photo);

  return (
    <section className="explore-preview" aria-label="Plant preview">
      <div
        className={
          filled
            ? "explore-preview__media explore-preview__media--filled"
            : "explore-preview__media"
        }
      >
        {plant.model ? (
          <div className="explore-preview__viewer">
            <ModelViewer key={plant.id} model={plant.model} hotspots={[]} hint={false} plantId={String(plant.id)} surface="map_preview" />
          </div>
        ) : photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="explore-preview__photo"
            src={photo.src}
            alt={photo.alt || plant.name}
          />
        ) : (
          <Placeholder text="No 3D model yet" />
        )}
      </div>

      <div className="explore-preview__text">
        <h2 className="explore-preview__name">{plant.name}</h2>
        <p className="explore-preview__area">
          {plant.place.title} · Stop {plant.place.number}
        </p>
      </div>

      {plant.model ? (
        <button
          type="button"
          className="explore-preview__btn"
          onClick={() => onOpen("model")}
        >
          View in 3D
        </button>
      ) : (
        <button
          type="button"
          className="explore-preview__btn"
          onClick={() => onOpen(undefined)}
        >
          View Description
        </button>
      )}
    </section>
  );
}
