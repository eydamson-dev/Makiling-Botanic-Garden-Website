"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { deleteMap2StationAction, moveMap2StationAction } from "./actions";
import { SaveToast } from "./AdminToast";

export default function StationRow({ station, index, count }) {
  const [confirming, setConfirming] = useState(false);
  const [moveState, moveAction] = useActionState(moveMap2StationAction, {});
  const [deleteState, deleteAction] = useActionState(
    deleteMap2StationAction,
    {},
  );

  return (
    <li className="admin-species-row">
      <SaveToast state={moveState} />
      <SaveToast state={deleteState} />

      <div className="admin-species-row__media">
        {station.photo_path ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={station.photo_path} alt="" />
        ) : (
          <span className="admin-species-row__ph" aria-hidden="true" />
        )}
      </div>

      <div className="admin-species-row__body">
        <div className="admin-species-row__top">
          <span className="admin-species-row__name">{station.title}</span>
          {station.eyebrow ? (
            <span className="admin-badge admin-badge--tag">{station.eyebrow}</span>
          ) : null}
          {!station.published ? (
            <span className="admin-badge">Hidden</span>
          ) : null}
          {station.model_path ? <span className="admin-badge">Station 3D</span> : null}
        </div>
        <p className="admin-species-row__meta">
          x {Number(station.map_x).toFixed(3)} · y{" "}
          {Number(station.map_y).toFixed(3)}
        </p>
      </div>

      <div className="admin-species-row__actions">
        <form action={moveAction} className="admin-species-row__move">
          <input type="hidden" name="id" value={station.id} />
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
          href={`/admin/map2-stations/${station.id}`}
        >
          Edit
        </Link>

        {confirming ? (
          <form action={deleteAction} className="admin-species-row__confirm">
            <input type="hidden" name="id" value={station.id} />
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
