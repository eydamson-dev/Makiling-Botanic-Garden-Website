"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  deleteMap2StationAction,
  moveMap2StationAction,
} from "./actions";
import { SaveToast } from "./AdminToast";

export default function StationCard({ station, plants = [], index, count }) {
  const [confirming, setConfirming] = useState(false);
  const [moveState, moveAction] = useActionState(moveMap2StationAction, {});
  const [deleteState, deleteAction] = useActionState(
    deleteMap2StationAction,
    {},
  );

  return (
    <li className="admin-card">
      <SaveToast state={moveState} />
      <SaveToast state={deleteState} />

      <div className="admin-card__media">
        {station.photo_path ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={station.photo_path} alt="" />
        ) : (
          <span className="admin-card__ph" aria-hidden="true" />
        )}
      </div>

      <div className="admin-card__body">
        <div className="admin-card__badges">
          {station.eyebrow ? (
            <span className="admin-badge admin-badge--tag">{station.eyebrow}</span>
          ) : null}
          {!station.published ? <span className="admin-badge">Hidden</span> : null}
        </div>

        <h3 className="admin-card__title">{station.title}</h3>
        <p className="admin-card__meta">
          {plants.length} plant{plants.length === 1 ? "" : "s"} · x{" "}
          {Number(station.map_x).toFixed(3)} · y{" "}
          {Number(station.map_y).toFixed(3)}
        </p>

        {plants.length ? (
          <div className="admin-card__links">
            {plants.slice(0, 3).map((plant) => (
              <Link
                key={plant.species_id}
                className="admin-chip"
                href={`/admin/map/plants/${plant.species_id}`}
              >
                {plant.common_name}
              </Link>
            ))}
            {plants.length > 3 ? (
              <span
                className="admin-chip admin-chip--more"
                title={plants
                  .slice(3)
                  .map((plant) => plant.common_name)
                  .join(", ")}
              >
                +{plants.length - 3} more
              </span>
            ) : null}
          </div>
        ) : (
          <p className="admin-card__meta admin-card__meta--muted">
            No plants linked yet.
          </p>
        )}
      </div>

      <div className="admin-card__actions">
        <form action={moveAction} className="admin-card__move">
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

        <div className="admin-card__action-group">
          <Link
            className="admin-btn admin-btn--secondary"
            href={`/admin/map/stations/${station.id}`}
          >
            Edit
          </Link>

          {confirming ? (
            <form action={deleteAction} className="admin-card__confirm">
              <input type="hidden" name="id" value={station.id} />
              <button className="admin-btn admin-btn--danger" type="submit">
                Confirm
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
      </div>
    </li>
  );
}
