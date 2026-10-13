"use client";

import Link from "next/link";
import { useState } from "react";
import { deletePlaceAction, movePlaceAction } from "./actions";

export default function PlaceRow({ place, index, count }) {
  const [confirming, setConfirming] = useState(false);
  const cover = place.photos?.[0]?.path || null;
  const photoCount = place.photos?.length || 0;

  return (
    <li className="admin-species-row">
      <div className="admin-species-row__media">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" />
        ) : (
          <span className="admin-species-row__ph" aria-hidden="true" />
        )}
      </div>

      <div className="admin-species-row__body">
        <div className="admin-species-row__top">
          <span className="admin-species-row__name">{place.title}</span>
          {place.tag ? (
            <span className="admin-badge admin-badge--tag">{place.tag}</span>
          ) : null}
          {!place.published ? <span className="admin-badge">Hidden</span> : null}
        </div>
        <p className="admin-species-row__meta">{place.category}</p>
        <p className="admin-species-row__cats">
          {place.distance || "—"}
          {" · "}
          {photoCount === 0
            ? "No photos"
            : `${photoCount} photo${photoCount === 1 ? "" : "s"}`}
        </p>
      </div>

      <div className="admin-species-row__actions">
        <form action={movePlaceAction} className="admin-species-row__move">
          <input type="hidden" name="id" value={place.id} />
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
          href={`/admin/nearby/${place.id}`}
        >
          Edit
        </Link>

        {confirming ? (
          <form action={deletePlaceAction} className="admin-species-row__confirm">
            <input type="hidden" name="id" value={place.id} />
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
