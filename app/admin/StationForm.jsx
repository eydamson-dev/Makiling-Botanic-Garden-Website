"use client";

import { useActionState, useRef, useState } from "react";
import {
  createMap2StationAction,
  updateMap2StationAction,
} from "./actions";
import { SaveToast } from "./AdminToast";
import HotspotFields from "./HotspotFields";
import StationPlacementPicker from "./StationPlacementPicker";

export default function StationForm({
  station,
  speciesOptions = [],
  linkedSpeciesIds = [],
  hotspots = [],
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

  const [modelPath, setModelPath] = useState(station?.model_path || "");
  const [modelPoster, setModelPoster] = useState(
    station?.model_poster_path || "",
  );
  const [removeModel, setRemoveModel] = useState(false);
  const [modelUploading, setModelUploading] = useState(false);
  const [modelError, setModelError] = useState("");
  const modelRef = useRef(null);
  const posterRef = useRef(null);

  async function upload(file, kind, folder) {
    const body = new FormData();
    body.append("file", file);
    if (kind) body.append("kind", kind);
    if (folder) body.append("folder", folder);
    const response = await fetch("/api/media", { method: "POST", body });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Upload failed.");
    return result.path;
  }

  async function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      setPhotoPath(await upload(file, null, "stations"));
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      if (photoRef.current) photoRef.current.value = "";
    }
  }

  async function handleModel(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setModelUploading(true);
    setModelError("");
    try {
      setModelPath(await upload(file, "model", null));
      setRemoveModel(false);
    } catch (error) {
      setModelError(error.message);
    } finally {
      setModelUploading(false);
      if (modelRef.current) modelRef.current.value = "";
    }
  }

  async function handlePoster(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setModelUploading(true);
    setModelError("");
    try {
      setModelPoster(await upload(file, null, "models"));
      setRemoveModel(false);
    } catch (error) {
      setModelError(error.message);
    } finally {
      setModelUploading(false);
      if (posterRef.current) posterRef.current.value = "";
    }
  }

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={station.id} /> : null}
      <input type="hidden" name="photo_path" value={photoPath} />
      <input type="hidden" name="model_path" value={modelPath} />
      <input type="hidden" name="model_poster_path" value={modelPoster} />
      <input type="hidden" name="remove_model" value={removeModel ? "1" : "0"} />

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

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Notable species</legend>
        <p className="admin-hint">
          These appear on the station card. Species with a 3D model can open the
          viewer.
        </p>
        <div className="admin-checks">
          {speciesOptions.map((species) => (
            <label className="admin-check" key={species.id}>
              <input
                type="checkbox"
                name="species_ids"
                value={species.id}
                defaultChecked={linkedSpeciesIds.includes(species.id)}
              />
              <span>
                {species.common_name}
                {species.model_path ? " · 3D" : ""}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Station 3D model (optional)</legend>
        <p className="admin-hint">
          Use this only when the station itself is the 3D subject (for example a
          pavilion). Otherwise leave it empty and let a species provide the model.
        </p>

        {modelPath ? (
          <p className="admin-hint">
            Current model: <code>{modelPath}</code>
          </p>
        ) : (
          <p className="admin-hint">No station model attached.</p>
        )}
        {modelPoster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-photo" src={modelPoster} alt="" />
        ) : null}

        <label className="admin-field">
          <span className="admin-field__label">Model (.glb)</span>
          <input
            ref={modelRef}
            className="admin-field__input"
            type="file"
            accept=".glb,model/gltf-binary"
            onChange={handleModel}
            disabled={modelUploading}
          />
        </label>
        <label className="admin-field">
          <span className="admin-field__label">Poster image</span>
          <input
            ref={posterRef}
            className="admin-field__input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePoster}
            disabled={modelUploading}
          />
        </label>
        {modelPath || modelPoster ? (
          <button
            className="admin-btn admin-btn--danger"
            type="button"
            onClick={() => {
              setModelPath("");
              setModelPoster("");
              setRemoveModel(true);
            }}
            disabled={modelUploading}
          >
            Remove 3D model
          </button>
        ) : null}
        {modelUploading ? <p className="admin-hint">Uploading…</p> : null}
        {modelError ? <span className="field__error">{modelError}</span> : null}
      </fieldset>

      <HotspotFields
        initial={hotspots}
        hint="Hotspots for the station's own 3D model. Species hotspots are edited on the species form."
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
          disabled={pending || uploading || modelUploading}
        >
          {pending ? "Saving…" : isEdit ? "Save station" : "Add station"}
        </button>
      </div>
    </form>
  );
}
