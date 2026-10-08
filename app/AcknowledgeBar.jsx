"use client";

import { useState } from "react";

export default function AcknowledgeBar() {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <section className="section section--tint" aria-label="Acknowledge guidelines">
      <div className="shell acknowledge">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(event) => setAcknowledged(event.target.checked)}
          />
          <span>I have read and agree to follow the MBG guidelines.</span>
        </label>

        {acknowledged ? (
          <a className="btn btn--primary" href="/book">
            Continue to Booking
          </a>
        ) : (
          <button className="btn btn--primary" type="button" disabled>
            Continue to Booking
          </button>
        )}
      </div>
    </section>
  );
}
