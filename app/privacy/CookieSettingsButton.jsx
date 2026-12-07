"use client";

import { openConsentSettings } from "../../lib/consent";

// Reopens the consent banner (master plan D11). SiteAnalytics on this page listens.
export default function CookieSettingsButton() {
  return (
    <button type="button" className="btn btn--paper" onClick={openConsentSettings}>
      Cookie settings
    </button>
  );
}
