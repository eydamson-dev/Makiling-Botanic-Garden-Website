"use client";

import { useActionState, useRef, useState } from "react";
import {
  createMap2StationAction,
  updateMap2StationAction,
} from "./actions";
import { SaveToast } from "./AdminToast";
import MultiPicker from "./MultiPicker";
import StationPlacementPicker from "./StationPlacementPicker";

export default function StationForm({
  station,
  speciesOptions = [],
  linkedSpeciesIds = [],
}) {
  const isEdit = Boolean(station);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateMap2StationAction : createMap2StationAction,
    {},
  );

  const [photoPath, setPhotoPath] = useState(station?.photo_path || "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const photoRef = useRef(null);

  async function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", "stations");
      const response = await fetch("/api/media", { method: "POST", body });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      setPhotoPath(result.path);
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      if (photoRef.current) photoRef.current.value = "";
    }
  }

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={station.id} /> : null}
      <input type="hidden" name="photo_path" value={photoPath} />

      <SaveToast state={state} />

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Title</span>
          <input
            className="admin-field__input"
            name="title"
            defaultValue={station?.title || ""}
            placeholder="e.g. Philippine Plants Row"
            aria-invalid={Boolean(state?.errors?.title)}
          />
          {state?.errors?.title ? (
            <span className="field__error">{state.errors.title}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Eyebrow</span>
          <input
            className="admin-field__input"
            name="eyebrow"
            defaultValue={station?.eyebrow || ""}
            placeholder="e.g. STATION 1"
          />
          {state?.errors?.eyebrow ? (
            <span className="field__error">{state.errors.eyebrow}</span>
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

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Card photo</legend>
        {photoPath ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-photo" src={photoPath} alt="" />
        ) : (
          <p className="admin-hint">No photo yet.</p>
        )}
        <div className="admin-photo__actions">
          <input
            ref={photoRef}
            className="admin-field__input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhoto}
            disabled={uploading}
          />
          {photoPath ? (
            <button
              className="admin-btn admin-btn--danger"
              type="button"
              onClick={() => setPhotoPath("")}
              disabled={uploading}
            >
              Remove photo
            </button>
          ) : null}
        </div>
        {uploading ? <p className="admin-hint">Uploading…</p> : null}
        {uploadError ? <span className="field__error">{uploadError}</span> : null}

        <label className="admin-field">
          <span className="admin-field__label">Photo alt text</span>
          <input
            className="admin-field__input"
            name="photo_alt"
            defaultValue={station?.photo_alt || ""}
          />
        </label>
      </fieldset>

      <StationPlacementPicker
        initialX={station?.map_x ?? 0.5}
        initialY={station?.map_y ?? 0.5}
      />

      <MultiPicker
        name="species_ids"
        label="Plants here"
        hint="Search and tick the plants that grow at this station. Plants with a 3D model can open the viewer."
        options={speciesOptions.map((species) => ({
          value: species.id,
          label: species.common_name,
          meta: species.model_path ? "3D" : "",
        }))}
        initialValues={linkedSpeciesIds}
        searchPlaceholder="Search plants…"
        emptyLabel="No plants linked yet."
      />

      <label className="admin-check">
        <input
          type="checkbox"
          name="published"
          defaultChecked={isEdit ? station.published : true}
        />
        <span>Published (visible on /map2)</span>
      </label>

      <div className="admin-form-actions">
        <button
          className="admin-btn admin-btn--primary"
          type="submit"
          disabled={pending || uploading}
        >
          {pending ? "Saving…" : isEdit ? "Save station" : "Add station"}
        </button>
      </div>
    </form>
  );
}
