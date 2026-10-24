import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All About MBG — Makiling Botanic Gardens",
  description:
    "The story, the numbers, and what makes the Makiling Botanic Garden a living repository of Philippine biodiversity.",
};

const STATS = [
  {
    value: "300 ha",
    label: "Sanctuary on the slopes of Mt. Makiling Forest Reserve",
  },
  { value: "1963", label: "Year MBG was established" },
  { value: "1984", label: "Designated an ASEAN Heritage Park" },
  {
    value: "UPLB",
    label: "Managed by the University of the Philippines Los Baños",
  },
];

const PILLARS = [
  {
    icon: "❀",
    title: "Biodiversity conservation",
    body: "Home to endemic and native species such as the Jade Vine, Rafflesia manillana, and the woody vine kabatete.",
  },
  {
    icon: "✎",
    title: "Environmental education",
    body: "A living classroom where visitors learn about plants, ecology, and why habitats are worth protecting.",
  },
  {
    icon: "⚲",
    title: "Research & ecotourism",
    body: "An active site for ecological research and responsible, nature-based tourism.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const bookingHref = settings.booking_url || "/inquiries";
  const bookingExternal = Boolean(settings.booking_url);

  return (
    <div className="page">
      <SiteNav active="/about" bookingUrl={settings.booking_url} />

      <section className="section" aria-labelledby="story-title">
        <div className="shell split split--centered">
          <div className="about-story__copy">
            <p className="section-eyebrow">OUR STORY</p>
            <h1 className="about-story__title" id="story-title">
              Grown with care, shared with everyone
            </h1>
            <p className="about-story__body">
              MBG Botanic Gardens began as a small teaching plot and has grown
              into a living classroom for the community — every path, label, and
              bloom tended by hand.
            </p>
          </div>
          <div
            className="media-ph about-story__media"
            role="img"
            aria-label="Gardens founding photo (placeholder)"
          />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="glance-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">AT A GLANCE</p>
            <h2 className="section-head__title" id="glance-title">
              Makiling Botanic Garden in numbers
            </h2>
          </div>
          <ul className="grid grid--4 about__stats">
            {STATS.map((stat) => (
              <li className="stat" key={stat.value}>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="special-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">WHY IT MATTERS</p>
            <h2 className="section-head__title" id="special-title">
              A living repository of Philippine biodiversity
            </h2>
          </div>
          <ul className="grid grid--3 about__pillars">
            {PILLARS.map((pillar) => (
              <li className="pillar" key={pillar.title}>
                <span className="pillar__icon" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="pillar__title">{pillar.title}</h3>
                <p className="pillar__body">{pillar.body}</p>
              </li>
            ))}
          </ul>
          <div className="center-row about__cta">
            <a className="btn btn--primary" href="/species">
              Explore the Species
            </a>
            <a
              className="btn btn--secondary"
              href={bookingHref}
              {...(bookingExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Plan Your Visit
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="visit-title">
        <div className="shell">
          <p className="section-eyebrow">PLAN YOUR VISIT</p>
          <div className="split split--centered visit-details">
            <div className="hours-card">
              <h2 className="hours-card__title" id="visit-title">
                Visiting Hours
              </h2>
              <p className="hours-card__row">Tue – Sun &nbsp; 8:00 AM – 5:00 PM</p>
              <p className="hours-card__row">Monday &nbsp; Closed for maintenance</p>
            </div>
            <a className="map-placeholder visit-details__map" href="/map">
              [map] embedded mini-map to grounds — open the interactive map →
            </a>
          </div>
        </div>
      </section>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
