"use client";

import { useMemo, useState } from "react";

// Searchable multi-select used for place → plants.
// Selections submit as repeated hidden inputs named `name`. `onChange` reports
// the new selection (insertion order) after every toggle, so a form can react
// to it (R1: the "Featured plant" radios follow the ticked plants).
export default function MultiPicker({
  name,
  label,
  hint,
  options = [],
  initialValues = [],
  searchPlaceholder = "Search…",
  emptyLabel = "None selected.",
  onChange,
}) {
  const [selected, setSelected] = useState(
    () => new Set(initialValues.map(String)),
  );
  const [query, setQuery] = useState("");

  const byValue = useMemo(() => {
    const map = new Map();
    for (const option of options) map.set(String(option.value), option);
    return map;
  }, [options]);

  const selectedOptions = useMemo(
    () => [...selected].map((value) => byValue.get(value)).filter(Boolean),
    [byValue, selected],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(q),
    );
  }, [options, query]);

  function toggle(value) {
    const key = String(value);
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSelected(next);
    onChange?.([...next]);
  }

  return (
    <fieldset className="admin-fieldset admin-picker">
      <legend className="admin-field__label">{label}</legend>
      {hint ? <p className="admin-hint">{hint}</p> : null}

      <div className="admin-picker__selected">
        {selectedOptions.length ? (
          selectedOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className="admin-chip admin-chip--button"
              onClick={() => toggle(option.value)}
              title={`Remove ${option.label}`}
            >
              {option.label} <span aria-hidden="true">×</span>
            </button>
          ))
        ) : (
          <p className="admin-hint">{emptyLabel}</p>
        )}
      </div>

      {[...selected].map((value) => (
        <input key={value} type="hidden" name={name} value={value} />
      ))}

      <input
        className="admin-field__input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={searchPlaceholder}
        aria-label={searchPlaceholder}
      />

      <div className="admin-picker__list">
        {filtered.length ? (
          filtered.map((option) => {
            const on = selected.has(String(option.value));
            return (
              <button
                key={option.value}
                type="button"
                className={`admin-picker__item${on ? " is-selected" : ""}`}
                onClick={() => toggle(option.value)}
                aria-pressed={on}
              >
                <span className="admin-picker__check" aria-hidden="true">
                  {on ? "✓" : ""}
                </span>
                <span className="admin-picker__label">{option.label}</span>
                {option.meta ? (
                  <span className="admin-picker__meta">{option.meta}</span>
                ) : null}
              </button>
            );
          })
        ) : (
          <p className="admin-hint">No matches.</p>
        )}
      </div>
    </fieldset>
  );
}
