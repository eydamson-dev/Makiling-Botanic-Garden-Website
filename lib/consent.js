// Visitor consent for analytics (docs/analytics/A1-foundation-consent.md; master plan D8–D10).
// Browser only: imported by client components.

export const CONSENT_KEY = "mbg_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const CONSENT_OPEN_EVENT = "mbg:consent-open";

// The stored choice, or null when there is none, it is from another version, or it expired.
export function readConsent() {
  try {
    const value = JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "null");
    if (!value || value.v !== CONSENT_VERSION) return null;
    if (value.choice !== "accepted" && value.choice !== "declined") return null;
    const at = Date.parse(value.at);
    if (!Number.isFinite(at) || Date.now() - at > CONSENT_MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
}

export function writeConsent(choice) {
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ v: CONSENT_VERSION, choice, at: new Date().toISOString() }),
    );
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
}

// gtag reads `arguments` objects from dataLayer, never arrays.
export function gtag() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
}

// Consent Mode v2 defaults (D9). Must run before <GoogleAnalytics> mounts (AD8).
export function applyConsentDefaults() {
  if (window.__mbgConsentDefaults) return;
  window.__mbgConsentDefaults = true;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
}

// Deletes the Google Analytics cookies on this host and every parent domain (AD14).
export function clearTrackingStorage() {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => /^_ga/.test(name));
  const labels = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < labels.length - 1; i += 1) {
    const domain = labels.slice(i).join(".");
    domains.push(`; domain=${domain}`, `; domain=.${domain}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

// Decline after an earlier Accept (D10): tell gtag, delete its cookies, reload so no script
// stays in memory.
export function withdrawConsent() {
  writeConsent("declined");
  gtag("consent", "update", { analytics_storage: "denied" });
  clearTrackingStorage();
  window.location.reload();
}

// "Cookie settings" on /privacy reopens the banner (D11).
export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
