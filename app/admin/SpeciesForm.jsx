"use client";

import { useActionState, useRef, useState } from "react";
import {
  createSpeciesAction,
  updateSpeciesAction,
} from "./actions";
import { SaveToast } from "./AdminToast";
import HotspotFields from "./HotspotFields";

// Shared create/edit form. In edit mode `species` is the database row; in
// create mode it is undefined. Uploading is a separate step: the file goes to
// POST /api/media and only the returned path is submitted with the form.
export default function SpeciesForm({ species, categories, hotspots = [] }) {
  const isEdit = Boolean(species);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateSpeciesAction : createSpeciesAction,
    {},
  );

  const [photoPath, setPhotoPath] = useState(species?.photo_path || "");
  const [preview, setPreview] = useState(species?.photo_path || "");
  const [removePhoto, setRemovePhoto] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef(null);

  const [modelPath, setModelPath] = useState(species?.model_path || "");
  const [modelPoster, setModelPoster] = useState(
    species?.model_poster_path || "",
  );
  const [removeModel, setRemoveModel] = useState(false);
  const [modelUploading, setModelUploading] = useState(false);
  const [modelError, setModelError] = useState("");
  const modelRef = useRef(null);
  const posterRef = useRef(null);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/media", { method: "POST", body });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Upload failed.");
      }
      setPhotoPath(result.path);
      setPreview(result.path);
      setRemovePhoto(false);
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleModel(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setModelUploading(true);
    setModelError("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", "model");
      const response = await fetch("/api/media", { method: "POST", body });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      setModelPath(result.path);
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
      const body = new FormData();
      body.append("file", file);
      body.append("folder", "models");
      const response = await fetch("/api/media", { method: "POST", body });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      setModelPoster(result.path);
      setRemoveModel(false);
    } catch (error) {
      setModelError(error.message);
    } finally {
      setModelUploading(false);
      if (posterRef.current) posterRef.current.value = "";
    }
  }

  function clearModel() {
    setModelPath("");
    setModelPoster("");
    setRemoveModel(true);
    setModelError("");
  }

  function clearPhoto() {
    setPhotoPath("");
    setPreview("");
    setRemovePhoto(Boolean(species?.photo_path));
    setUploadError("");
  }

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={species.id} /> : null}
      <input type="hidden" name="photo_path" value={photoPath} />
      <input type="hidden" name="remove_photo" value={removePhoto ? "1" : "0"} />
      <input type="hidden" name="model_path" value={modelPath} />
      <input type="hidden" name="model_poster_path" value={modelPoster} />
      <input type="hidden" name="remove_model" value={removeModel ? "1" : "0"} />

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
            placeholder="e.g. Strongylodon macrobracteatus"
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
        <span className="admin-field__label">Description</span>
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

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Photo</legend>

        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-photo" src={preview} alt="" />
        ) : (
          <p className="admin-hint">No photo yet. Cards without a photo use a placeholder.</p>
        )}

        <div className="admin-photo__actions">
          <input
            ref={fileRef}
            className="admin-field__input"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFile}
            disabled={uploading}
          />
          {preview ? (
            <button
              className="admin-btn admin-btn--danger"
              type="button"
              onClick={clearPhoto}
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
            defaultValue={species?.photo_alt || ""}
            placeholder="Describe the photo for screen readers"
            aria-invalid={Boolean(state?.errors?.photo_alt)}
          />
          {state?.errors?.photo_alt ? (
            <span className="field__error">{state.errors.photo_alt}</span>
          ) : null}
        </label>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">3D model</legend>
        <p className="admin-hint">
          Export the model from Blender as a .glb (max 15 MB). A poster image is
          used while the model loads and when WebGL is unavailable.
        </p>

        {modelPath ? (
          <p className="admin-hint">
            Current model: <code>{modelPath}</code>
          </p>
        ) : (
          <p className="admin-hint">No 3D model attached.</p>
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

        <div className="admin-photo__actions">
          {modelPath || modelPoster ? (
            <button
              className="admin-btn admin-btn--danger"
              type="button"
              onClick={clearModel}
              disabled={modelUploading}
            >
              Remove 3D model
            </button>
          ) : null}
        </div>

        {modelUploading ? <p className="admin-hint">Uploading…</p> : null}
        {modelError ? <span className="field__error">{modelError}</span> : null}
      </fieldset>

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
          disabled={pending || uploading || modelUploading}
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Add species"}
        </button>
      </div>
    </form>
  );
}
