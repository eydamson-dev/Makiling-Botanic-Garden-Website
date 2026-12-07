"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import ConsentBanner from "./ConsentBanner";
import PrivacyDialog from "./PrivacyDialog";
import {
  CONSENT_OPEN_EVENT,
  applyConsentDefaults,
  openConsentSettings,
  readConsent,
  withdrawConsent,
  writeConsent,
} from "../lib/consent";
import { contactMethod, track } from "../lib/analytics";

// Mounted next to SiteNav on each public page, never in the root layout (master plan D7).
// gaId comes from getAnalyticsConfig(): a valid ID or null.
export default function SiteAnalytics({ gaId = null, contactEmail = null }) {
  const enabled = Boolean(gaId);
  // "unknown" until the browser has read the stored choice; the server cannot know it.
  const [choice, setChoice] = useState("unknown"); // unknown | none | accepted | declined
  const [reopened, setReopened] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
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

  // contact_click for the footer and the /faq contact card, without touching their markup (D19).
  useEffect(() => {
    if (!enabled) return undefined;
    const onClick = (event) => {
      const link = event.target.closest?.(".footer a[href], .faq-contact a[href]");
      const method = link ? contactMethod(link.getAttribute("href")) : null;
      if (method) track("contact_click", { method });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  const showBanner = enabled && (choice === "none" || reopened);
  // After a choice, a small fixed pill reopens the banner (master plan D18).
  const showPill = enabled && !showBanner && (choice === "accepted" || choice === "declined");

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
          onPrivacy={() => setPrivacyOpen(true)}
        />
      ) : null}
      {showPill ? (
        <button type="button" className="cookie-settings" onClick={openConsentSettings}>
          Cookie settings
        </button>
      ) : null}
      <PrivacyDialog
        open={privacyOpen}
        contactEmail={contactEmail}
        onClose={() => setPrivacyOpen(false)}
      />
      {choice === "accepted" ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}
