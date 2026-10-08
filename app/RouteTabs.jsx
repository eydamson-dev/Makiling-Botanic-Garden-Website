"use client";

import { useState } from "react";

const ROUTES = [
  {
    tab: "From Metro Manila",
    heading: "Commute from Metro Manila",
    steps: [
      {
        title: "Ride a bus bound for Los Baños",
        body: "Take a Los Baños–bound bus from Buendia, Cubao, or PITX. Travel time is about 2–3 hours depending on traffic.",
      },
      {
        title: "Get off near the UPLB gate",
        body: "Tell the conductor you are heading to UP Los Baños and alight near the main gate.",
      },
      {
        title: "Take a jeepney or tricycle to MBG",
        body: 'Ride toward the Makiling Botanic Garden entrance. Ask the driver for "Botanic Garden."',
      },
      {
        title: "Register at the entrance",
        body: "Sign in, pay entrance fees, and pick up your trail map before walking in.",
      },
    ],
  },
  { tab: "From Calamba / Santa Rosa", heading: "From Calamba / Santa Rosa", steps: [] },
  { tab: "Within UPLB", heading: "Within UPLB", steps: [] },
  { tab: "By car", heading: "By car", steps: [] },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Makiling+Botanic+Garden";

export default function RouteTabs() {
  const [active, setActive] = useState(0);
  const route = ROUTES[active];

  return (
    <section className="section" aria-label="Getting to MBG routes">
      <div className="shell">
        <div className="chip-row route-tabs" role="tablist" aria-label="Choose your route">
          {ROUTES.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              role="tab"
              className="chip"
              aria-selected={active === index}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="route-layout">
          <div className="route-steps">
            <h2 className="route-steps__heading">{route.heading}</h2>
            {route.steps.length > 0 ? (
              <ol className="route-steps__list">
                {route.steps.map((step, index) => (
                  <li className="route-step" key={step.title}>
                    <span className="route-step__num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div className="route-step__text">
                      <h3 className="route-step__title">{step.title}</h3>
                      <p className="route-step__body">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="route-steps__placeholder">
                Route details for &ldquo;{route.heading}&rdquo; — to be provided by
                MBG.
              </p>
            )}
          </div>

          <div className="route-map">
            <div className="map-placeholder route-map__canvas">
              Pin: Makiling Botanic Garden entrance · route line from UPLB gate
            </div>
          </div>
        </div>

        <div className="route-actions">
          <a
            className="btn btn--primary"
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
          <button
            type="button"
            className="btn btn--secondary"
            disabled
            title="Printable trail map not available yet"
          >
            Download printable trail map
          </button>
        </div>
      </div>
    </section>
  );
}
