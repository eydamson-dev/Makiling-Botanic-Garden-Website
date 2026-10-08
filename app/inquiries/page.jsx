import FaqAccordion from "../FaqAccordion";
import InquiryForm from "../InquiryForm";
import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";

export const metadata = {
  title: "Inquiries — Makiling Botanic Gardens",
  description:
    "Questions about visiting, rentals, or bookings at the Makiling Botanic Garden? Send the MBG team a message.",
};

const CONTACT = [
  { label: "FACEBOOK MESSENGER", value: "[Official MBG page]" },
  { label: "EMAIL", value: "[official email address]" },
  { label: "PHONE", value: "[contact number]" },
  {
    label: "OFFICE HOURS",
    value: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  },
  { label: "LOCATION", value: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
];

export default function InquiriesPage() {
  return (
    <div className="page">
      <SiteNav active="/inquiries" />

      <PageHeader
        eyebrow="we would love to hear from you"
        title="Inquiries"
        lede="Questions about visiting, rentals, or bookings? Send us a message and the MBG team will get back to you."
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
                {CONTACT.map((row) => (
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
                We usually reply within [__] business days.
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
          <FaqAccordion />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
