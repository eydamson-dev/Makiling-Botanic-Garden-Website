"use client";

import { useActionState, useState } from "react";
import { createSpeciesAction, updateSpeciesAction } from "./actions";
import { SaveToast } from "./AdminToast";
import HotspotFields from "./HotspotFields";
import ModelUpload from "./ModelUpload";
import PhotoListField from "./PhotoListField";

// Shared create/edit form. In edit mode `species` is the database row; in
// create mode it is undefined. Uploading is a separate step: each file goes to
// POST /api/media and only the returned paths are submitted with the form.
export default function SpeciesForm({
  species,
  categories,
  hotspots = [],
  stations = [],
  linkedStationId = null,
  photos = [],
}) {
  const isEdit = Boolean(species);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateSpeciesAction : createSpeciesAction,
    {},
  );

  const [photosBusy, setPhotosBusy] = useState(false);
  const [modelUploading, setModelUploading] = useState(false);

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={species.id} /> : null}

      <SaveToast state={state} />

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Common name</span>
          <input
            className="admin-field__input"
            name="common_name"
            defaultValue={species?.common_name || ""}
            placeholder="e.g. Jade Vine"
            aria-invalid={Boolean(state?.errors?.common_name)}
          />
          {state?.errors?.common_name ? (
            <span className="field__error">{state.errors.common_name}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Scientific name</span>
          <input
            className="admin-field__input"
            name="scientific_name"
            defaultValue={species?.scientific_name || ""}
            placeholder="e.g. Strongylodon macrobotrys"
            aria-invalid={Boolean(state?.errors?.scientific_name)}
          />
          {state?.errors?.scientific_name ? (
            <span className="field__error">{state.errors.scientific_name}</span>
          ) : null}
        </label>
      </div>

      <label className="admin-field">
        <span className="admin-field__label">Status tag (optional)</span>
        <input
          className="admin-field__input"
          name="status_tag"
          defaultValue={species?.status_tag || ""}
          placeholder="e.g. VULNERABLE"
          aria-invalid={Boolean(state?.errors?.status_tag)}
        />
        {state?.errors?.status_tag ? (
          <span className="field__error">{state.errors.status_tag}</span>
        ) : null}
      </label>

      <label className="admin-field">
        <span className="admin-field__label">About the plant (description)</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="description"
          rows={3}
          defaultValue={species?.description || ""}
          placeholder="A short profile shown on the species card."
          aria-invalid={Boolean(state?.errors?.description)}
        />
        {state?.errors?.description ? (
          <span className="field__error">{state.errors.description}</span>
        ) : null}
      </label>

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Bloom season</span>
          <input
            className="admin-field__input"
            name="bloom_season"
            defaultValue={species?.bloom_season || ""}
            placeholder="e.g. March – June"
            aria-invalid={Boolean(state?.errors?.bloom_season)}
          />
          {state?.errors?.bloom_season ? (
            <span className="field__error">{state.errors.bloom_season}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Conservation status</span>
          <input
            className="admin-field__input"
            name="conservation_status"
            defaultValue={species?.conservation_status || ""}
            placeholder="e.g. Endangered"
            aria-invalid={Boolean(state?.errors?.conservation_status)}
          />
          {state?.errors?.conservation_status ? (
            <span className="field__error">
              {state.errors.conservation_status}
            </span>
          ) : null}
        </label>
      </div>

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Family</span>
          <input
            className="admin-field__input"
            name="family"
            defaultValue={species?.family || ""}
            placeholder="e.g. Fabaceae"
            aria-invalid={Boolean(state?.errors?.family)}
          />
          {state?.errors?.family ? (
            <span className="field__error">{state.errors.family}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Origin</span>
          <input
            className="admin-field__input"
            name="origin"
            defaultValue={species?.origin || ""}
            placeholder="e.g. Philippines (endemic)"
            aria-invalid={Boolean(state?.errors?.origin)}
          />
          {state?.errors?.origin ? (
            <span className="field__error">{state.errors.origin}</span>
          ) : null}
        </label>
      </div>

      <label className="admin-field">
        <span className="admin-field__label">Uses and importance</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="uses"
          rows={4}
          defaultValue={species?.uses || ""}
          aria-invalid={Boolean(state?.errors?.uses)}
        />
        <span className="admin-field__hint">
          One use per line; each line becomes a bullet.
        </span>
        {state?.errors?.uses ? (
          <span className="field__error">{state.errors.uses}</span>
        ) : null}
      </label>

      <label className="admin-field">
        <span className="admin-field__label">Did you know?</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="trivia"
          rows={3}
          defaultValue={species?.trivia || ""}
          aria-invalid={Boolean(state?.errors?.trivia)}
        />
        {state?.errors?.trivia ? (
          <span className="field__error">{state.errors.trivia}</span>
        ) : null}
      </label>

      <label className="admin-field">
        <span className="admin-field__label">References</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="plant_references"
          rows={3}
          defaultValue={species?.plant_references || ""}
          aria-invalid={Boolean(state?.errors?.plant_references)}
        />
        <span className="admin-field__hint">
          One source per line. A line that is only a web address becomes a
          link.
        </span>
        {state?.errors?.plant_references ? (
          <span className="field__error">{state.errors.plant_references}</span>
        ) : null}
      </label>

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Categories</legend>
        <div className="admin-checks">
          {categories.map((category) => (
            <label className="admin-check" key={category}>
              <input
                type="checkbox"
                name="categories"
                value={category}
                defaultChecked={species?.categories?.includes(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="admin-field">
        <span className="admin-field__label">Place</span>
        <select
          className="admin-field__input"
          name="station_id"
          defaultValue={linkedStationId ?? ""}
        >
          <option value="">Not on the map</option>
          {stations.map((station) => (
            <option key={station.id} value={station.id}>
              {`#${station.number} ${station.title}${
                station.published ? "" : " (hidden)"
              }`}
            </option>
          ))}
        </select>
        <span className="admin-hint">
          A plant is at one place. Choosing a place moves the plant there and
          lists it under that area on the Species page.
        </span>
      </label>

      <PhotoListField
        initial={photos}
        onBusyChange={setPhotosBusy}
        error={state?.errors?.photos}
      />

      <ModelUpload
        initialModel={species?.model_path || ""}
        initialPoster={species?.model_poster_path || ""}
        onBusyChange={setModelUploading}
      />

      <HotspotFields initial={hotspots} />

      <label className="admin-check">
        <input
          type="checkbox"
          name="published"
          defaultChecked={isEdit ? species.published : true}
        />
        <span>Published (visible on the public Species page)</span>
      </label>

      <div className="admin-form-actions">
        <button
          className="admin-btn admin-btn--primary"
          type="submit"
          disabled={pending || photosBusy || modelUploading}
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Add plant"}
        </button>
      </div>
    </form>
  );
}
