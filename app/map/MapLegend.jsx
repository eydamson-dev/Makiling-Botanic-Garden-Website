"use client";

// Legend of every published place (Figma 611:2677). A guide only: no hover, click or focus
// behaviour (R1 D21). Three columns filled top to bottom, two at <= 1080, one at <= 760;
// the row counts come from the item count so CSS can fill the columns.
export default function MapLegend({ places }) {
  const rows3 = Math.ceil(places.length / 3);
  const rows2 = Math.ceil(places.length / 2);

  return (
    <section className="explore-legend" aria-labelledby="explore-legend-title">
      <h2 className="explore-legend__title" id="explore-legend-title">
        Legend
      </h2>
      <ol
        className="explore-legend__list"
        style={{ "--rows3": String(rows3), "--rows2": String(rows2) }}
      >
        {places.map((place) => (
          <li className="explore-legend__item" key={place.id}>
            <span className="explore-legend__dot">{place.number}</span>
            <span className="explore-legend__label">{place.title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
