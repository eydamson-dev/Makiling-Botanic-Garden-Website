import FaqAccordion from "../FaqAccordion";
import InquiryForm from "../InquiryForm";
import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getFaqs, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Inquiries — Makiling Botanic Gardens",
  description:
    "Questions about visiting or bookings at the Makiling Botanic Garden? Send the MBG team a message.",
};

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

export default async function InquiriesPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()]);

  const contact = [
    { label: "FACEBOOK MESSENGER", value: settings.contact_facebook },
    { label: "EMAIL", value: settings.contact_email },
    { label: "PHONE", value: settings.contact_phone },
    { label: "OFFICE HOURS", value: settings.office_hours },
    { label: "LOCATION", value: settings.location },
  ];

  return (
    <div className="page inquiries-page">
      <SiteNav active="/inquiries" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="we would love to hear from you"
        title="Inquiries"
        lede="Questions about visiting or bookings? Send us a message and the MBG team will get back to you."
      />

      <section className="section inquiries-faq" aria-labelledby="faq-title">
        <div className="shell faq-section">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">FREQUENTLY ASKED</p>
            <h2 className="section-head__title" id="faq-title">
              Quick answers before you ask
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="section inquiries-rules" aria-labelledby="rules-title">
        <div className="shell">
          <div className="inquiries-rules__head">
            <p className="section-eyebrow">protecting the garden starts with us</p>
            <h2 className="section-head__title" id="rules-title">
              Do&apos;s &amp; Don&apos;ts
            </h2>
            <p className="inquiries-rules__lede">
              Simple rules that keep the plants, the wildlife, and every visitor
              safe.
            </p>
          </div>
          <div className="rules">
            <div className="rules__card rules__card--do">
              <h3 className="rules__title">
                <span className="rules__icon" aria-hidden="true">
                  ✓
                </span>
                Do
              </h3>
              <ul className="rules__list">
                {DOS.map((rule) => (
                  <li className="rules__item" key={rule}>
                    <span className="rules__dot" aria-hidden="true">
                      ✓
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rules__card rules__card--dont">
              <h3 className="rules__title">
                <span
                  className="rules__icon rules__icon--no"
                  aria-hidden="true"
                >
                  ✕
                </span>
                Don&apos;t
              </h3>
              <ul className="rules__list">
                {DONTS.map((rule) => (
                  <li className="rules__item" key={rule}>
                    <span
                      className="rules__dot rules__dot--no"
                      aria-hidden="true"
                    >
                      ✕
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section inquiries-form-section"
        aria-label="Contact the MBG team"
      >
        <div className="shell split split--form">
          <div className="split__main">
            <InquiryForm />
          </div>
          <aside className="split__aside">
            <div className="contact-card">
              <h2 className="contact-card__title">Contact MBG</h2>
              <dl className="contact-card__list">
                {contact.map((row) => (
                  <div className="contact-card__row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="contact-card contact-card--note">
              <h3 className="contact-card__title">Response time</h3>
              <p className="contact-card__body">
                We usually reply within {settings.response_time}.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <div className="mountain-band" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/decor/mountain-band-inquiries.svg" alt="" />
      </div>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
