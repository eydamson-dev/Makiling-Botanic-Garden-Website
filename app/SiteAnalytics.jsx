"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import ConsentBanner from "./ConsentBanner";
import {
  CONSENT_OPEN_EVENT,
  applyConsentDefaults,
  readConsent,
  withdrawConsent,
  writeConsent,
} from "../lib/consent";

// Mounted next to SiteNav on each public page, never in the root layout (master plan D7).
// gaId comes from getAnalyticsConfig(): a valid ID or null.
export default function SiteAnalytics({ gaId = null }) {
  const enabled = Boolean(gaId);
  // "unknown" until the browser has read the stored choice; the server cannot know it.
  const [choice, setChoice] = useState("unknown"); // unknown | none | accepted | declined
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const stored = readConsent();
    if (stored?.choice === "accepted") applyConsentDefaults(); // before the scripts mount (AD8)
    setChoice(stored ? stored.choice : "none");
    const onOpen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, [enabled]);

  const showBanner = enabled && (choice === "none" || reopened);

  // Keep every part of the page scrollable above the fixed banner (AD7).
  useEffect(() => {
    const banner = bannerRef.current;
    if (!showBanner || !banner) return undefined;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--consent-banner-h", `${banner.offsetHeight}px`);
    update();
    root.classList.add("has-consent-banner");
    const observer = new ResizeObserver(update);
    observer.observe(banner);
    if (reopened) banner.focus();
    return () => {
      observer.disconnect();
      root.classList.remove("has-consent-banner");
      root.style.removeProperty("--consent-banner-h");
    };
  }, [showBanner, reopened]);

  if (!enabled) return null;

  const accept = () => {
    writeConsent("accepted");
    applyConsentDefaults();
    setReopened(false);
    setChoice("accepted");
  };

  const decline = () => {
    if (choice === "accepted") {
      withdrawConsent(); // reloads the page (D10)
      return;
    }
    writeConsent("declined");
    setReopened(false);
    setChoice("declined");
  };

  return (
    <>
      {showBanner ? (
        <ConsentBanner
          ref={bannerRef}
          current={reopened && choice !== "none" ? choice : null}
          onAccept={accept}
          onDecline={decline}
        />
      ) : null}
      {choice === "accepted" ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}
