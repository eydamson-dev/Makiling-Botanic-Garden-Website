import FaqAccordion from "../FaqAccordion";
import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import SiteAnalytics from "../SiteAnalytics";
import { getAnalyticsConfig, getFaqs, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQ’s — Makiling Botanic Gardens",
  description:
    "Quick answers about visiting Makiling Botanic Gardens, the garden's do's and don'ts, and how to reach the MBG team.",
};

// Figma shows "[Insert text here]" in every rule; these are the pre-R5 rules until MBG
// sends its own (R5 D6).
const DOS = [
  "Stay on marked trails and walkways",
  "Carry your trash out with you",
  "Keep a respectful distance from wildlife",
  "Follow staff and guide instructions",
  "Bring water and wear comfortable shoes",
  "Take only photos, leave only footprints",
];

const DONTS = [
  "Pick, uproot, or collect plants and seeds",
  "Feed or chase animals",
  "Litter, smoke, or start fires",
  "Play loud music or make loud noise",
  "Enter closed or restricted zones",
  "Touch labeled specimens or signage",
];

// A contact value (admin-edited) is a link only when it is a full URL or an email
// address; anything else is plain text (R5 D8).
function contactLink(value) {
  if (/^https?:\/\/\S+$/i.test(value)) return { href: value, external: true };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { href: `mailto:${value}`, external: false };
  return null;
}

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()]);

  const contact = [
    { label: "FACEBOOK MESSENGER", value: settings.contact_facebook },
    { label: "EMAIL", value: settings.contact_email },
    { label: "PHONE", value: settings.contact_phone },
    { label: "OFFICE HOURS", value: settings.office_hours },
    { label: "LOCATION", value: settings.location },
  ];

  return (
    <div className="page faq-page page--forest">
      <ForestBackdrop shade={0.69} height={3221} src="/images/forest-full.webp" />
      <SiteAnalytics {...getAnalyticsConfig(settings)} />
      <SiteNav active="/faq" bookingUrl={settings.booking_url} />

      <section className="faq-head" aria-labelledby="faq-title">
        <div className="shell faq-head__inner">
          <h1 className="faq-head__title" id="faq-title">
            {/* Figma 606:1096 exported as SVG (outlined ITC Flora + texture), R5 D4. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="faq-heading-img faq-heading-img--faq"
              src="/images/faq/titles/faq.svg"
              alt="Quick answers before you ask!"
              width={974}
              height={81}
            />
          </h1>
          <p className="faq-lede">
            Questions about visiting, rentals, or bookings? Send us a message and the
            MBG team will get back to you.
          </p>
        </div>
      </section>

      <section className="faq-list" aria-label="Frequently asked questions">
        <div className="shell">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="faq-rules" aria-labelledby="rules-title">
        <div className="shell faq-rules__head">
          <h2 className="faq-rules__title" id="rules-title">
            {/* Figma 606:1101 exported as SVG, R5 D4. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="faq-heading-img faq-heading-img--rules"
              src="/images/faq/titles/rules.svg"
              alt="Do's & Don'ts"
              width={427}
              height={59}
            />
          </h2>
          <p className="faq-lede">
            Simple rules that keep the plants, the wildlife, and every visitor safe.
          </p>
        </div>
        <div className="shell faq-rules__grid">
          <div className="faq-rules__card faq-rules__card--do">
            <h3 className="faq-rules__card-title">
              <span className="faq-rules__icon" aria-hidden="true">
                ✓
              </span>
              Do
            </h3>
            <ul className="faq-rules__list">
              {DOS.map((rule) => (
                <li className="faq-rules__item" key={rule}>
                  <span className="faq-rules__dot" aria-hidden="true">
                    ✓
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="faq-rules__card faq-rules__card--dont">
            <h3 className="faq-rules__card-title">
              <span className="faq-rules__icon" aria-hidden="true">
                ✕
              </span>
              Don&apos;t
            </h3>
            <ul className="faq-rules__list">
              {DONTS.map((rule) => (
                <li className="faq-rules__item" key={rule}>
                  <span className="faq-rules__dot" aria-hidden="true">
                    ✕
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="faq-contact" aria-labelledby="contact-title">
        <div className="shell faq-contact__inner">
          <div className="faq-contact__card">
            <h2 className="faq-contact__title" id="contact-title">
              Contact MBG
            </h2>
            <dl className="faq-contact__list">
              {contact.map((row) => {
                const link = contactLink(row.value);
                return (
                  <div className="faq-contact__item" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>
                      {link ? (
                        <a
                          href={link.href}
                          {...(link.external
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
          {/* Holiday poster: fixed image in code (REDESIGN_PLAN); opens full size (R5 D7). */}
          <a
            className="faq-contact__poster"
            href="/images/faq/holiday-poster.webp"
            target="_blank"
            rel="noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/faq/holiday-poster.webp"
              alt="Makiling Botanic Gardens holiday schedule: open December 1–23 and December 26–30; closed December 24–25, December 31 and January 1."
              width={663}
              height={373}
            />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
