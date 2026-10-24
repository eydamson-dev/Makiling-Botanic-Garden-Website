"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { deleteSpeciesAction, moveSpeciesAction } from "./actions";
import { SaveToast } from "./AdminToast";

export default function SpeciesRow({ species, index, count }) {
  const [confirming, setConfirming] = useState(false);
  const [moveState, moveAction] = useActionState(moveSpeciesAction, {});
  const [deleteState, deleteAction] = useActionState(deleteSpeciesAction, {});

  return (
    <li className="admin-species-row">
      <SaveToast state={moveState} />
      <SaveToast state={deleteState} />

      <div className="admin-species-row__media">
        {species.photo_path ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={species.photo_path} alt="" />
        ) : (
          <span className="admin-species-row__ph" aria-hidden="true" />
        )}
      </div>

      <div className="admin-species-row__body">
        <div className="admin-species-row__top">
          <span className="admin-species-row__name">{species.common_name}</span>
          {species.status_tag ? (
            <span className="admin-badge admin-badge--tag">{species.status_tag}</span>
          ) : null}
          {!species.published ? (
            <span className="admin-badge">Hidden</span>
          ) : null}
        </div>
        <p className="admin-species-row__meta">
          {species.scientific_name || "—"}
        </p>
        <p className="admin-species-row__cats">
          {species.categories?.length
            ? species.categories.join(" · ")
            : "No categories"}
        </p>
      </div>

      <div className="admin-species-row__actions">
        <form action={moveAction} className="admin-species-row__move">
          <input type="hidden" name="id" value={species.id} />
          <button
            className="admin-btn admin-btn--icon"
            type="submit"
            name="direction"
            value="up"
            disabled={index === 0}
            aria-label="Move up"
          >
            ↑
          </button>
          <button
            className="admin-btn admin-btn--icon"
            type="submit"
            name="direction"
            value="down"
            disabled={index === count - 1}
            aria-label="Move down"
          >
            ↓
          </button>
        </form>

        <Link
          className="admin-btn admin-btn--secondary"
          href={`/admin/species/${species.id}`}
        >
          Edit
        </Link>

        {confirming ? (
          <form action={deleteAction} className="admin-species-row__confirm">
            <input type="hidden" name="id" value={species.id} />
            <button className="admin-btn admin-btn--danger" type="submit">
              Confirm delete
            </button>
            <button
              className="admin-btn admin-btn--ghost"
              type="button"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
          </form>
        ) : (
          <button
            className="admin-btn admin-btn--danger"
            type="button"
            onClick={() => setConfirming(true)}
          >
            Delete
          </button>
        )}
      </div>
    </li>
  );
}
