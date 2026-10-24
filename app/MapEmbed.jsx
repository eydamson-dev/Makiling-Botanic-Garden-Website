"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Host for the Unity WebGL build. The iframe is only attached once it is near
 * the viewport so the page does not pay the WebGL startup cost up front.
 */
export default function MapEmbed() {
  const [active, setActive] = useState(false);
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  // The Unity template centers a fixed 960x600 container and shows its own
  // footer chrome. Make it fill the frame so the map is full-bleed with no
  // scrollbars and no Unity chrome.
  const normalizeFrame = (event) => {
    const doc = event.currentTarget.contentDocument;
    if (!doc || doc.getElementById("embed-normalize")) return;
    const style = doc.createElement("style");
    style.id = "embed-normalize";
    style.textContent = `
      html, body { overflow: hidden !important; background: transparent !important; }
      #unity-container.unity-desktop {
        left: 0 !important;
        top: 0 !important;
        transform: none !important;
        width: 100% !important;
        height: 100% !important;
        background: transparent !important;
      }
      #unity-fullscreen-container { width: 100% !important; height: 100% !important; }
      /* The Figma frame floats the 3D island over the forest photograph, so the
         player must not paint its own background. */
      #unity-canvas, .unity-desktop canvas { background: transparent !important; }
      #unity-footer { display: none !important; }
      #unity-loading-bar, #unity-logo, #unity-build-title { display: none !important; }
    `;
    doc.head.appendChild(style);
  };

  return (
    <div className="map-embed" ref={hostRef}>
      {active ? (
        <iframe
          className="map-embed__iframe"
          src="/build/index.html"
          title="Makiling Botanic Gardens interactive map"
          allow="fullscreen"
          allowFullScreen
          onLoad={normalizeFrame}
        />
      ) : (
        <div
          className="map-embed__placeholder"
          role="img"
          aria-label="Interactive map loading"
        >
          Loading the interactive map…
        </div>
      )}
    </div>
  );
}
