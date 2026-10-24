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
    <div className="page">
      <SiteNav active="/inquiries" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="we would love to hear from you"
        title="Inquiries"
        lede="Questions about visiting or bookings? Send us a message and the MBG team will get back to you."
      />

      <section className="section section--white" aria-label="Contact the MBG team">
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

      <section className="section" aria-labelledby="faq-title">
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

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
