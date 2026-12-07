// GA4 events (docs/analytics/A2-events.md; master plan *Events*). Browser only: client
// components call track(); it never throws and does nothing without consent (A2 AD1).
import { gtag } from "./consent";

const MAX_VALUE = 100; // GA4 parameter value limit
const WAIT_MS = 200;
const WAIT_TRIES = 25; // up to 5 s for <GoogleAnalytics> to define window.gtag

let pending = [];
let timer = 0;

function clean(params) {
  const out = {};
  for (const [key, value] of Object.entries(params || {})) {
    if (value === null || value === undefined || value === "") continue;
    out[key] = typeof value === "string" ? value.trim().slice(0, MAX_VALUE) : value;
  }
  return out;
}

// window.gtag comes from <GoogleAnalytics>'s init script, which runs gtag('config') first,
// so an event sent after it has a destination.
function flush(triesLeft) {
  timer = 0;
  if (typeof window.gtag === "function") {
    const events = pending;
    pending = [];
    for (const [name, params] of events) gtag("event", name, params);
    return;
  }
  if (triesLeft <= 0) {
    pending = [];
    return;
  }
  timer = setTimeout(() => flush(triesLeft - 1), WAIT_MS);
}

export function track(name, params) {
  try {
    if (typeof window === "undefined" || !window.__mbgConsentDefaults) return;
    pending.push([name, clean(params)]);
    if (!timer) flush(WAIT_TRIES);
  } catch {
    // Analytics never breaks the page.
  }
}

// contact_click method for a link's href, or null (A2 AD7).
export function contactMethod(href) {
  const value = String(href || "");
  if (/^tel:/i.test(value)) return "phone";
  if (/^mailto:/i.test(value)) return "email";
  if (/^https?:\/\/([a-z0-9-]+\.)*(facebook\.com|m\.me|messenger\.com)(\/|$)/i.test(value)) {
    return "facebook";
  }
  return null;
}
