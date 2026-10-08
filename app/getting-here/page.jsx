import PageHeader from "../PageHeader";
import RouteTabs from "../RouteTabs";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";

export const metadata = {
  title: "How to Get to MBG — Makiling Botanic Gardens",
  description:
    "Directions to the Makiling Botanic Garden from Metro Manila, nearby towns, and within UP Los Baños.",
};

const FACTS = [
  { label: "TRAVEL TIME", value: "About 2–3 hrs from Metro Manila by bus" },
  {
    label: "OPENING HOURS",
    value: "Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays",
  },
  {
    label: "PARKING",
    value: "Available near the entrance · [confirm capacity & fee]",
  },
];

const CHECKLIST = [
  "Bring drinking water and sunscreen",
  "Wear closed, comfortable shoes",
  "Check the weather — trails get slippery",
  "Carry a valid ID and your booking confirmation",
];

export default function GettingHerePage() {
  return (
    <div className="page">
      <SiteNav active="/getting-here" />

      <PageHeader
        eyebrow="follow the path to the gardens"
        title="How to Get to MBG"
        lede="Directions from Metro Manila, nearby towns, and within UP Los Baños."
      />

      <RouteTabs />

      <section className="section" aria-label="Quick facts">
        <div className="shell">
          <ul className="grid grid--3 quick-facts">
            {FACTS.map((fact) => (
              <li className="fact-card" key={fact.label}>
                <p className="fact-card__label">{fact.label}</p>
                <p className="fact-card__value">{fact.value}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="before-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">BEFORE YOU GO</p>
            <h2 className="section-head__title" id="before-title">
              Pack and plan
            </h2>
          </div>
          <ul className="grid grid--4 checklist">
            {CHECKLIST.map((item) => (
              <li className="checklist__item" key={item}>
                <span className="checklist__check" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
