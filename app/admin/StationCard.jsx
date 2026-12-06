"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { deleteMap2StationAction } from "./actions";
import { SaveToast } from "./AdminToast";

// One place in the admin list (R1 D22): its number stands in for the card
// photo, which places no longer have.
export default function StationCard({ station, plants = [] }) {
  const [confirming, setConfirming] = useState(false);
  const [deleteState, deleteAction] = useActionState(
    deleteMap2StationAction,
    {},
  );

  return (
    <li className="admin-card">
      <SaveToast state={deleteState} />

      <div className="admin-card__media admin-card__media--number">
        <span>#{station.number}</span>
      </div>

      <div className="admin-card__body">
        <div className="admin-card__badges">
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
            No plants here yet.
          </p>
        )}
      </div>

      <div className="admin-card__actions">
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
