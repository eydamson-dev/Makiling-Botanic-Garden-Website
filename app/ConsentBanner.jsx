// Cookie consent bar (master plan D12; no Figma frame, site theme). Accept and Decline have
// equal weight. Rendered by SiteAnalytics only.
export default function ConsentBanner({ ref, current, onAccept, onDecline, onPrivacy }) {
  return (
    <section
      ref={ref}
      className="consent-banner"
      role="region"
      aria-label="Cookie consent"
      tabIndex={-1}
    >
      <div className="shell consent-banner__inner">
        <p className="consent-banner__text">
          We use Google Analytics to see how visitors use this site.{" "}
          <button type="button" className="consent-banner__link" onClick={onPrivacy}>
            Privacy
          </button>
          {current ? (
            <span className="consent-banner__current">
              {" "}
              You chose {current === "accepted" ? "Accept" : "Decline"}.
            </span>
          ) : null}
        </p>
        <div className="consent-banner__actions">
          <button type="button" className="consent-banner__btn" onClick={onAccept}>
            Accept
          </button>
          <button type="button" className="consent-banner__btn" onClick={onDecline}>
            Decline
          </button>
        </div>
      </div>
    </section>
  );
}
