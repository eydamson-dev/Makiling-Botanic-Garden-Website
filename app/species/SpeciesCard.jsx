// One /species card (Figma 645:2948, R2 D15). Rendered only by SpeciesBrowser, a
// Client Component, so it runs on the client and may take an onClick. The button's
// ::after covers the whole card: one tab stop, the whole card clickable.
export default function SpeciesCard({ plant, area, onOpen }) {
  const photo = plant.photos[0];
  return (
    <article className="species-card">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="species-card__photo"
          loading="lazy"
          src={photo.src}
          alt={photo.alt || plant.name}
        />
      ) : (
        <div className="species-card__photo species-card__photo--empty">
          <span>No photo yet</span>
        </div>
      )}
      {plant.tag ? <span className="species-card__status">{plant.tag}</span> : null}
      <div className="species-card__text">
        <h3 className="species-card__name">{plant.name}</h3>
        <div className="species-card__meta">
          {plant.scientific ? <p className="species-card__sci">{plant.scientific}</p> : null}
          {area ? <p className="species-card__area">{area}</p> : null}
          <div className="species-card__actions">
            <button
              type="button"
              className="species-card__open"
              data-plant-id={plant.id}
              aria-label={`View description of ${plant.name}`}
              onClick={onOpen}
            >
              View Description <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
