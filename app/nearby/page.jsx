import PageHeader from "../PageHeader";
import PlaceExplorer from "../PlaceExplorer";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getPublicPlaces, PLACE_CATEGORIES } from "../../lib/nearby";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nearby in UP — Makiling Botanic Gardens",
  description:
    "Make a day of it — museums, heritage walks, and green spaces around UP Los Baños, near the Makiling Botanic Garden.",
};

const DAY_PLAN = [
  {
    period: "MORNING",
    title: "Walk the MBG trails",
    body: "Start early while the paths are cool and the light is soft.",
  },
  {
    period: "MIDDAY",
    title: "Visit the Museum of Natural History",
    body: "Cool off indoors and see more of the region's biodiversity.",
  },
  {
    period: "AFTERNOON",
    title: "Join the PASEO Heritage Walk",
    body: "End the day with a stroll through UPLB's landmarks.",
  },
];

export default async function NearbyPage() {
  const places = await getPublicPlaces();

  return (
    <div className="page">
      <SiteNav active="/nearby" />

      <PageHeader
        eyebrow="more to discover around Los Baños"
        title="Other Places to Visit in UP"
        lede="Make a day of it — explore museums, heritage walks, and green spaces around UP Los Baños."
      />

      <PlaceExplorer places={places} categories={PLACE_CATEGORIES} />

      <section className="section section--tint" aria-labelledby="dayplan-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">MAKE A DAY OF IT</p>
            <h2 className="section-head__title" id="dayplan-title">
              A sample day around UP Los Baños
            </h2>
          </div>
          <ol className="grid grid--3 day-plan">
            {DAY_PLAN.map((item) => (
              <li className="day-plan__card" key={item.period}>
                <p className="day-plan__period">{item.period}</p>
                <h3 className="day-plan__title">{item.title}</h3>
                <p className="day-plan__body">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section--tint"
        aria-labelledby="nearby-map-title"
      >
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">SEE HOW THEY CONNECT</p>
            <h2 className="section-head__title" id="nearby-map-title">
              Places near MBG, on one map
            </h2>
          </div>
          <div className="map-placeholder nearby__map">
            [map] MBG + nearby UPLB places, tappable pins
          </div>
          <div className="center-row nearby__cta">
            <a className="btn btn--peach" href="/map">
              Open Full Map →
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
