"use client";

import { useActionState, useState } from "react";
import {
  createMap2StationAction,
  updateMap2StationAction,
} from "./actions";
import { SaveToast } from "./AdminToast";
import MultiPicker from "./MultiPicker";
import StationPlacementPicker from "./StationPlacementPicker";

// Create/edit form for a place (R1 D7/D22). A place has a unique number, a
// position on the top-down render, the plants that grow there — ticking a plant
// that is at another place moves it here — and one featured plant.
export default function StationForm({
  station,
  speciesOptions = [],
  linkedSpeciesIds = [],
  featuredSpeciesId = null,
  nextNumber = 1,
  otherPins = [],
}) {
  const isEdit = Boolean(station);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateMap2StationAction : createMap2StationAction,
    {},
  );

  const [number, setNumber] = useState(String(station?.number ?? nextNumber));
  const [selectedIds, setSelectedIds] = useState(() =>
    linkedSpeciesIds.map(String),
  );
  const [featuredId, setFeaturedId] = useState(() => {
    const ids = linkedSpeciesIds.map(String);
    const wanted = featuredSpeciesId == null ? "" : String(featuredSpeciesId);
    return ids.includes(wanted) ? wanted : (ids[0] ?? "");
  });

  const labelById = new Map(
    speciesOptions.map((species) => [String(species.id), species.common_name]),
  );

  function speciesChanged(values) {
    setSelectedIds(values);
    setFeaturedId((current) =>
      values.includes(current) ? current : (values[0] ?? ""),
    );
  }

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={station.id} /> : null}

      <SaveToast state={state} />

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Number</span>
          <input
            className="admin-field__input"
            type="number"
            name="number"
            min="1"
            max="999"
            required
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            aria-invalid={Boolean(state?.errors?.number)}
          />
          {state?.errors?.number ? (
            <span className="field__error">{state.errors.number}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Name</span>
          <input
            className="admin-field__input"
            name="title"
            defaultValue={station?.title || ""}
            placeholder="e.g. Tree World"
            aria-invalid={Boolean(state?.errors?.title)}
          />
          {state?.errors?.title ? (
            <span className="field__error">{state.errors.title}</span>
          ) : null}
        </label>
      </div>

      <label className="admin-field">
        <span className="admin-field__label">Description</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="description"
          rows={4}
          defaultValue={station?.description || ""}
          aria-invalid={Boolean(state?.errors?.description)}
        />
        {state?.errors?.description ? (
          <span className="field__error">{state.errors.description}</span>
        ) : null}
      </label>

      <StationPlacementPicker
        initialX={station?.map_x ?? 0.5}
        initialY={station?.map_y ?? 0.5}
        number={number}
        others={otherPins}
        errorX={state?.errors?.map_x}
        errorY={state?.errors?.map_y}
      />

      <MultiPicker
        name="species_ids"
        label="Plants here"
        hint="Tick the plants that grow at this place. A plant is at one place only: ticking a plant from another place moves it here."
        options={speciesOptions.map((species) => ({
          value: species.id,
          label: species.common_name,
          meta: [
            species.model_path ? "3D" : "",
            species.place_id && species.place_id !== station?.id
              ? `currently at #${species.place_number} ${species.place_title}`
              : "",
          ]
            .filter(Boolean)
            .join(" · "),
        }))}
        initialValues={linkedSpeciesIds}
        onChange={speciesChanged}
        searchPlaceholder="Search plants…"
        emptyLabel="No plants at this place yet."
      />

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Featured plant</legend>
        <p className="admin-hint">
          Shown in the map&apos;s hover card for this place.
        </p>
        {selectedIds.length ? (
          <div className="admin-checks admin-checks--stacked">
            {selectedIds.map((id) => (
              <label className="admin-check" key={id}>
                <input
                  type="radio"
                  name="featured_species_id"
                  value={id}
                  checked={featuredId === id}
                  onChange={() => setFeaturedId(id)}
                />
                <span>{labelById.get(id) || id}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className="admin-hint">
            Tick a plant above to choose the featured plant.
          </p>
        )}
      </fieldset>

      <label className="admin-check">
        <input
          type="checkbox"
          name="published"
          defaultChecked={isEdit ? station.published : true}
        />
        <span>Published (visible on the map)</span>
      </label>

      <div className="admin-form-actions">
        <button
          className="admin-btn admin-btn--primary"
          type="submit"
          disabled={pending}
        >
          {pending ? "Saving…" : isEdit ? "Save place" : "Add place"}
        </button>
      </div>
    </form>
  );
}
