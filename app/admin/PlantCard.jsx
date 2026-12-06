"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { deleteSpeciesAction, moveSpeciesAction } from "./actions";
import { SaveToast } from "./AdminToast";

export default function PlantCard({ plant, stations = [], index, count }) {
  const [confirming, setConfirming] = useState(false);
  const [moveState, moveAction] = useActionState(moveSpeciesAction, {});
  const [deleteState, deleteAction] = useActionState(deleteSpeciesAction, {});

  const onMap = stations.length > 0;

  return (
    <li className="admin-card">
      <SaveToast state={moveState} />
      <SaveToast state={deleteState} />

      <div className="admin-card__media">
        {plant.cover_path ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={plant.cover_path} alt="" />
        ) : (
          <span className="admin-card__ph" aria-hidden="true" />
        )}
      </div>

      <div className="admin-card__body">
        <div className="admin-card__badges">
          {plant.status_tag ? (
            <span className="admin-badge admin-badge--tag">{plant.status_tag}</span>
          ) : null}
          {!plant.published ? <span className="admin-badge">Hidden</span> : null}
          {plant.model_path ? <span className="admin-badge">3D</span> : null}
          {!onMap ? (
            <span className="admin-badge admin-badge--warn">Not on map</span>
          ) : null}
        </div>

        <h3 className="admin-card__title">{plant.common_name}</h3>
        <p className="admin-card__meta">{plant.scientific_name || "—"}</p>
        <p className="admin-card__cats">
          {plant.categories?.length
            ? plant.categories.join(" · ")
            : "No categories"}
        </p>

        {onMap ? (
          <div className="admin-card__links">
            {stations.map((station) => (
              <Link
                key={station.station_id}
                className="admin-chip"
                href={`/admin/map/stations/${station.station_id}`}
              >
                #{station.station_number} {station.station_title}
              </Link>
            ))}
          </div>
        ) : (
          <p className="admin-card__meta admin-card__meta--muted">
            Not on the map.
          </p>
        )}
      </div>

      <div className="admin-card__actions">
        <form action={moveAction} className="admin-card__move">
          <input type="hidden" name="id" value={plant.id} />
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
            href={`/admin/map/plants/${plant.id}`}
          >
            Edit
          </Link>

          {confirming ? (
            <form action={deleteAction} className="admin-card__confirm">
              <input type="hidden" name="id" value={plant.id} />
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
