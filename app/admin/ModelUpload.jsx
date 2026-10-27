"use client";

import { useRef, useState } from "react";

// Shared 3D-model + poster uploader for the plant and station editors. The
// uploaded paths live in hidden inputs; the parent only needs the busy flag to
// disable its submit button while an upload is in flight.
export default function ModelUpload({
  initialModel = "",
  initialPoster = "",
  hint,
  onBusyChange,
}) {
  const [modelPath, setModelPath] = useState(initialModel);
  const [poster, setPoster] = useState(initialPoster);
  const [removeModel, setRemoveModel] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const modelRef = useRef(null);
  const posterRef = useRef(null);

  function markBusy(value) {
    setBusy(value);
    onBusyChange?.(value);
  }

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

  async function handleModel(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    markBusy(true);
    setError("");
    try {
      setModelPath(await upload(file, "model", null));
      setRemoveModel(false);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      markBusy(false);
      if (modelRef.current) modelRef.current.value = "";
    }
  }

  async function handlePoster(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    markBusy(true);
    setError("");
    try {
      setPoster(await upload(file, null, "models"));
      setRemoveModel(false);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      markBusy(false);
      if (posterRef.current) posterRef.current.value = "";
    }
  }

  function clearModel() {
    setModelPath("");
    setPoster("");
    setRemoveModel(true);
    setError("");
  }

  return (
    <>
      <input type="hidden" name="model_path" value={modelPath} />
      <input type="hidden" name="model_poster_path" value={poster} />
      <input type="hidden" name="remove_model" value={removeModel ? "1" : "0"} />

      <fieldset className="admin-fieldset">
        <legend className="admin-field__label">3D model</legend>
        <p className="admin-hint">
          {hint ||
            "Export the model from Blender as a .glb (max 15 MB). A poster image is used while the model loads and when WebGL is unavailable."}
        </p>

        {modelPath ? (
          <p className="admin-hint">
            Current model: <code>{modelPath}</code>
          </p>
        ) : (
          <p className="admin-hint">No 3D model attached.</p>
        )}
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-photo" src={poster} alt="" />
        ) : null}

        <label className="admin-field">
          <span className="admin-field__label">Model (.glb)</span>
          <input
            ref={modelRef}
            className="admin-field__input"
            type="file"
            accept=".glb,model/gltf-binary"
            onChange={handleModel}
            disabled={busy}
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
            disabled={busy}
          />
        </label>

        <div className="admin-photo__actions">
          {modelPath || poster ? (
            <button
              className="admin-btn admin-btn--danger"
              type="button"
              onClick={clearModel}
              disabled={busy}
            >
              Remove 3D model
            </button>
          ) : null}
        </div>

        {busy ? <p className="admin-hint">Uploading…</p> : null}
        {error ? <span className="field__error">{error}</span> : null}
      </fieldset>
    </>
  );
}
