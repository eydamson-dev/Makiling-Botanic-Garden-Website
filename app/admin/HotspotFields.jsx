"use client";

import { useState } from "react";

const EMPTY = { label: "", description: "", x: "0.5", y: "0.5", z: "0.5" };

// Repeatable hotspot rows shared by the species and station editors.
// Coordinates are 0..1 within the exported model's bounding box.
export default function HotspotFields({ initial = [], hint }) {
  const [rows, setRows] = useState(
    initial.length
      ? initial.map((spot) => ({
          label: spot.label || "",
          description: spot.description || "",
          x: String(spot.x ?? 0.5),
          y: String(spot.y ?? 0.5),
          z: String(spot.z ?? 0.5),
        }))
      : [],
  );

  function update(index, key, value) {
    setRows((current) =>
      current.map((row, i) => (i === index ? { ...row, [key]: value } : row)),
    );
  }

  function add() {
    setRows((current) => [...current, { ...EMPTY }]);
  }

  function remove(index) {
    setRows((current) => current.filter((_, i) => i !== index));
  }

  return (
    <fieldset className="admin-fieldset">
      <legend className="admin-field__label">3D hotspots</legend>
      <p className="admin-hint">
        {hint ||
          "Hotspots appear on the model. Coordinates are 0–1 across the model's width (x), height (y) and depth (z)."}
      </p>

      {rows.map((row, index) => (
        <div className="admin-hotspot" key={index}>
          <div className="admin-hotspot__head">
            <strong>Hotspot {index + 1}</strong>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--small"
              onClick={() => remove(index)}
            >
              Remove
            </button>
          </div>

          <label className="admin-field">
            <span className="admin-field__label">Label</span>
            <input
              className="admin-field__input"
              name="hotspot_label"
              value={row.label}
              onChange={(event) => update(index, "label", event.target.value)}
              placeholder="e.g. Flower cluster"
            />
          </label>

          <label className="admin-field">
            <span className="admin-field__label">Description</span>
            <textarea
              className="admin-field__input admin-field__input--area"
              name="hotspot_description"
              rows={2}
              value={row.description}
              onChange={(event) =>
                update(index, "description", event.target.value)
              }
            />
          </label>

          <div className="admin-form-grid admin-form-grid--three">
            {["x", "y", "z"].map((axis) => (
              <label className="admin-field" key={axis}>
                <span className="admin-field__label">{axis.toUpperCase()}</span>
                <input
                  className="admin-field__input"
                  name={`hotspot_${axis}`}
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={row[axis]}
                  onChange={(event) =>
                    update(index, axis, event.target.value)
                  }
                />
              </label>
            ))}
          </div>
        </div>
      ))}

      <button
        type="button"
        className="admin-btn admin-btn--secondary"
        onClick={add}
      >
        Add hotspot
      </button>
    </fieldset>
  );
}
