"use client";

import { useEffect, useRef } from "react";

// The privacy notice in a small dialog (master plan D17; no Figma frame: the consent banner's
// theme). Opened from the banner's "Privacy" button; rendered by SiteAnalytics only. Facts
// about Google Analytics were checked on its help pages on 2026-12-07.
export default function PrivacyDialog({ open, contactEmail, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const contact = contactEmail ? (
    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
  ) : (
    <a href="/faq">the contact details on our FAQ page</a>
  );

  return (
    <dialog
      ref={ref}
      className="privacy-dialog"
      aria-labelledby="privacy-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="privacy-dialog__head">
        <h2 className="privacy-dialog__title" id="privacy-dialog-title">
          Privacy
        </h2>
        <button type="button" className="privacy-dialog__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="privacy-dialog__body">
        <p className="privacy-dialog__updated">Last updated: December 2026</p>
        <p>
          This website is run by Makiling Botanic Gardens (MBG), University of the Philippines Los
          Baños, Los Baños, Laguna. For anything about your personal data, write to {contact}.
        </p>
        <h3>What we collect, and why</h3>
        <p>
          Only if you choose Accept, Google Analytics records the pages you visit and how you
          arrived, what you do on the site (such as opening a plant or clicking Book Now), your
          device, browser, screen size and language, and your approximate location (city and
          country). Google uses your IP address for that location and then discards it. We use
          this to improve the site, not to identify you, and not for advertising. Google may process
          the data outside the Philippines; see the{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google Privacy Policy
          </a>
          .
        </p>
        <h3>Cookies</h3>
        <ul className="privacy-dialog__cookies">
          <li>
            <code>mbg_consent</code> (this website, browser storage): remembers your choice; no
            personal data; 12 months.
          </li>
          <li>
            <code>_ga</code>, <code>_ga_&lt;ID&gt;</code> (Google Analytics, only after Accept):
            tell visitors and visits apart; up to 2 years.
          </li>
        </ul>
        <h3>Your choice and your rights</h3>
        <p>
          Nothing from Google loads until you choose Accept. To change your mind later, use Cookie
          settings at the bottom left of any page; if you withdraw, we delete the Google Analytics
          cookies and reload the page. Google Analytics keeps the data for 14 months. Under the Data
          Privacy Act of 2012 (Republic Act No. 10173) you have the right to be informed, to object,
          to access, correct, erase or block your data, to data portability, to claim damages, and
          to complain to the National Privacy Commission (
          <a href="https://privacy.gov.ph" target="_blank" rel="noreferrer">
            privacy.gov.ph
          </a>
          ). For any request, write to {contact}. If we add another tool, the banner asks you again.
        </p>
      </div>
    </dialog>
  );
}
