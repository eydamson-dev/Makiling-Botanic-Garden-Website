"use client";

import { useRef, useState } from "react";

const MAX_PHOTOS = 12;
const SKIPPED = "Only 12 photos per plant; the rest were skipped.";

// Ordered photo gallery for the plant editor (R2 D9). Each photo is uploaded on
// its own to POST /api/media; the form submits the paths (hidden `photo_path`)
// and alt texts (`photo_alt`) in display order. The first photo is the cover.
export default function PhotoListField({ initial = [], onBusyChange, error }) {
  const nextKey = useRef(0);
  const [photos, setPhotos] = useState(() =>
    initial.map((photo) => ({
      key: nextKey.current++,
      path: photo.path,
      alt: photo.alt || "",
    })),
  );
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [notice, setNotice] = useState("");
  const fileRef = useRef(null);

  function markBusy(value) {
    setBusy(value);
    onBusyChange?.(value);
  }

  function setAlt(index, alt) {
    setPhotos((current) =>
      current.map((photo, i) => (i === index ? { ...photo, alt } : photo)),
    );
  }

  function move(index, offset) {
    setPhotos((current) => {
      const target = index + offset;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function remove(index) {
    setPhotos((current) => current.filter((_, i) => i !== index));
  }

  async function upload(file) {
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/media", { method: "POST", body });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Upload failed.");
    return result.path;
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    markBusy(true);
    setUploadError("");
    setNotice("");
    let count = photos.length;
    try {
      // One after another, so the gallery keeps the order the files were picked in.
      for (const file of files) {
        if (count >= MAX_PHOTOS) {
          setNotice(SKIPPED);
          break;
        }
        const path = await upload(file);
        count += 1;
        setPhotos((current) => [
          ...current,
          { key: nextKey.current++, path, alt: "" },
        ]);
      }
    } catch (uploadFailure) {
      setUploadError(uploadFailure.message);
    } finally {
      markBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <fieldset className="admin-fieldset">
      <legend className="admin-field__label">Photos</legend>
      <p className="admin-hint">
        Up to 12 photos. The first one is the cover shown on the Species card.
        Use the arrows to change the order.
      </p>

      <ol className="admin-photos">
        {photos.map((photo, index) => (
          <li className="admin-photos__item" key={photo.key}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="admin-photos__thumb" src={photo.path} alt="" />
            {index === 0 ? (
              <span className="admin-photos__cover">Cover</span>
            ) : null}
            <input type="hidden" name="photo_path" value={photo.path} />
            <label className="admin-field">
              <span className="admin-field__label">Alt text</span>
              <input
                className="admin-field__input"
                name="photo_alt"
                value={photo.alt}
                onChange={(event) => setAlt(index, event.target.value)}
                placeholder="Describe the photo for screen readers"
                maxLength={200}
              />
            </label>
            <div className="admin-photos__buttons">
              <button
                className="admin-btn"
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
              >
                Move earlier
              </button>
              <button
                className="admin-btn"
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === photos.length - 1}
              >
                Move later
              </button>
              <button
                className="admin-btn admin-btn--danger"
                type="button"
                onClick={() => remove(index)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ol>

      {error ? <span className="field__error">{error}</span> : null}

      <input
        ref={fileRef}
        className="admin-field__input"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/gif"
        aria-label="Add photos"
        onChange={handleFiles}
        disabled={busy || photos.length >= MAX_PHOTOS}
      />

      {busy ? <p className="admin-hint">Uploading…</p> : null}
      {notice ? <p className="admin-hint">{notice}</p> : null}
      {uploadError ? <span className="field__error">{uploadError}</span> : null}
    </fieldset>
  );
}
