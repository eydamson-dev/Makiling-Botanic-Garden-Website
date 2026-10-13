"use client";

import { useActionState, useRef, useState } from "react";
import {
  createRentalAction,
  updateRentalAction,
} from "./actions";

// Shared create/edit form. In edit mode `rental` is the database row; in create
// mode it is undefined. Photos upload one at a time to POST /api/media
// (folder=rentals) and are accumulated client-side; the whole gallery is
// submitted as a JSON array in the hidden `photos` field. Order is upload order.
const MAX_PHOTOS = 10;

export default function RentalForm({ rental, categories }) {
  const isEdit = Boolean(rental);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateRentalAction : createRentalAction,
    {},
  );

  const [photos, setPhotos] = useState(
    (rental?.photos || []).map((photo) => ({
      path: photo.path,
      alt: photo.alt || "",
    })),
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef(null);

  async function handleFiles(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setUploadError("");
    try {
      const added = [];
      for (const file of files) {
        if (photos.length + added.length >= MAX_PHOTOS) break;
        const body = new FormData();
        body.append("file", file);
        body.append("folder", "rentals");
        const response = await fetch("/api/media", { method: "POST", body });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || "Upload failed.");
        }
        added.push({ path: result.path, alt: "" });
      }
      if (added.length > 0) setPhotos((current) => [...current, ...added]);
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function removePhoto(index) {
    setPhotos((current) => current.filter((_, i) => i !== index));
    setUploadError("");
  }

  function setAlt(index, value) {
    setPhotos((current) =>
      current.map((photo, i) => (i === index ? { ...photo, alt: value } : photo)),
    );
  }

  const atMax = photos.length >= MAX_PHOTOS;

  return (
    <form className="admin-panel" action={formAction}>
      {isEdit ? <input type="hidden" name="id" value={rental.id} /> : null}
      <input type="hidden" name="photos" value={JSON.stringify(photos)} />

      {state?.message ? (
        <p
          className={state.ok ? "admin-alert admin-alert--ok" : "admin-alert admin-alert--error"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Title</span>
          <input
            className="admin-field__input"
            name="title"
            defaultValue={rental?.title || ""}
            placeholder="e.g. Function Hall / Pavilion"
            aria-invalid={Boolean(state?.errors?.title)}
          />
          {state?.errors?.title ? (
            <span className="field__error">{state.errors.title}</span>
          ) : null}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Category</span>
          <select
            className="admin-field__input"
            name="category"
            defaultValue={rental?.category || categories[0]}
            aria-invalid={Boolean(state?.errors?.category)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {state?.errors?.category ? (
            <span className="field__error">{state.errors.category}</span>
          ) : (
            <span className="admin-hint">
              Sets the filter chip and the card tag automatically.
            </span>
          )}
        </label>
      </div>

      <label className="admin-field">
        <span className="admin-field__label">Description</span>
        <textarea
          className="admin-field__input admin-field__input--area"
          name="description"
          rows={3}
          defaultValue={rental?.description || ""}
          placeholder="A short summary shown on the rental card."
          aria-invalid={Boolean(state?.errors?.description)}
        />
        {state?.errors?.description ? (
          <span className="field__error">{state.errors.description}</span>
        ) : null}
      </label>

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-field__label">Capacity text</span>
          <input
            className="admin-field__input"
            name="capacity"
            defaultValue={rental?.capacity || ""}
            placeholder="e.g. Capacity: Up to 50 guests"
            aria-invalid={Boolean(state?.errors?.capacity)}
          />
          {state?.errors?.capacity ? (
            <span className="field__error">{state.errors.capacity}</span>
          ) : (
            <span className="admin-hint">Shown verbatim on the card.</span>
          )}
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Rate text</span>
          <input
            className="admin-field__input"
            name="rate"
            defaultValue={rental?.rate || ""}
            placeholder="e.g. Rate: ₱ [rate]"
            aria-invalid={Boolean(state?.errors?.rate)}
          />
          {state?.errors?.rate ? (
            <span className="field__error">{state.errors.rate}</span>
          ) : (
            <span className="admin-hint">Shown verbatim on the card.</span>
          )}
        </label>
      </div>

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">Photos</legend>

        {photos.length > 0 ? (
          <ul className="admin-gallery">
            {photos.map((photo, index) => (
              <li className="admin-gallery__item" key={photo.path}>
                <div className="admin-gallery__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.path} alt="" />
                  {index === 0 ? (
                    <span className="admin-gallery__primary">Card photo</span>
                  ) : null}
                </div>
                <label className="admin-field admin-gallery__alt">
                  <span className="admin-field__label">Alt text</span>
                  <input
                    className="admin-field__input"
                    value={photo.alt}
                    onChange={(event) => setAlt(index, event.target.value)}
                    placeholder="Describe the photo"
                  />
                </label>
                <button
                  className="admin-btn admin-btn--danger"
                  type="button"
                  onClick={() => removePhoto(index)}
                  disabled={uploading}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="admin-hint">
            No photos yet. Cards without a photo use a placeholder. The first
            photo is used on the card; visitors can open the rest in a carousel.
          </p>
        )}

        <div className="admin-photo__actions">
          <input
            ref={fileRef}
            className="admin-field__input"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={handleFiles}
            disabled={uploading || atMax}
          />
        </div>

        {uploading ? <p className="admin-hint">Uploading…</p> : null}
        {atMax ? (
          <p className="admin-hint">Maximum of {MAX_PHOTOS} photos reached.</p>
        ) : null}
        {uploadError ? <span className="field__error">{uploadError}</span> : null}
      </fieldset>

      <label className="admin-check">
        <input
          type="checkbox"
          name="published"
          defaultChecked={isEdit ? rental.published : true}
        />
        <span>Published (visible on the public Rentals page)</span>
      </label>

      <div className="admin-form-actions">
        <button
          className="admin-btn admin-btn--primary"
          type="submit"
          disabled={pending || uploading}
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Add rental"}
        </button>
        {state?.ok && state?.message ? (
          <span className="admin-saved" role="status">
            {state.message}
          </span>
        ) : null}
      </div>
    </form>
  );
}
