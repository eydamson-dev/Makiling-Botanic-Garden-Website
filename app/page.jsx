import Image from "next/image";

import ForestBackdrop from "./ForestBackdrop";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import SiteAnalytics from "./SiteAnalytics";
import { getAnalyticsConfig, getSiteSettings } from "../lib/content";

export const dynamic = "force-dynamic";

const PLAN_STEPS = [
  {
    number: "01",
    title: "Check the guidelines",
    body: "Read the do's and don'ts before you go.",
  },
  {
    number: "02",
    title: "Book your slot",
    body: "Reserve a walk-in, group tour, or rental.",
  },
  {
    number: "03",
    title: "Travel to MBG",
    body: "Find the route from Manila or around Laguna.",
  },
  {
    number: "04",
    title: "Explore and enjoy",
    body: "Follow the trails and meet the collection.",
  },
];

// The Landing map links to the 3D Explore Map (docs/redesign/R1-map-3d.md).
const MAP_HREF = "/map";

// RESULT Landing frame 550:770 (docs/redesign/R3-landing.md).
export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <div className="page landing-page page--forest">
      <ForestBackdrop shade={0.52} height={1508} variant="landing" priority />
      <SiteAnalytics {...getAnalyticsConfig(settings)} />
      <SiteNav active="/" bookingUrl={settings.booking_url} />

      <div className="landing">
        <section className="landing-hero" aria-labelledby="hero-title">
          <div className="landing-hero__content">
            <h1 className="landing-hero__title" id="hero-title">
              {/* Figma 606:1137 exported as SVG (outlined ITC Flora + texture), R3 D2. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="landing-hero__title-img"
                src="/images/home/titles/hero.svg"
                alt="Explore the Makiling Botanic Gardens"
                width={952}
                height={169}
              />
            </h1>
            <p className="landing-hero__lede">
              Discover the natural wonders of Makiling Botanic Gardens, a living
              sanctuary nestled in the slopes of Mount Makiling. Explore its rich
              biodiversity, encounter diverse plant species, and experience the beauty
              of the Philippine forest ecosystem.
            </p>
            <div className="landing-hero__actions">
              <a className="btn btn--paper" href={MAP_HREF}>
                Explore the Map
              </a>
              <a className="btn btn--ghost" href="/species">
                Meet a Plant
              </a>
            </div>
          </div>
        </section>

        <div className="landing-mid">
          {/* Figma 272:511: the dark ground with the wavy top edge. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-ground"
            src="/images/home/landing-ground.svg"
            alt=""
            aria-hidden="true"
            width={1440}
            height={4528}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--top"
            src="/images/decor/wave-top.svg"
            alt=""
            aria-hidden="true"
            width={1449}
            height={407}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-script landing-script--top"
            src="/images/decor/script-top.svg"
            alt=""
            aria-hidden="true"
            width={726}
            height={343}
          />

          {/* Interim map picture (Figma I550:770;530:409, with its shadow) until R1. */}
          <a
            className="landing-map"
            href={MAP_HREF}
            aria-label="Open the interactive map"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="landing-map__img"
              src="/images/home/landing-map.webp"
              alt="Map of the Makiling Botanic Gardens"
              width={704}
              height={903}
            />
          </a>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-script landing-script--bottom"
            src="/images/decor/script-bottom.svg"
            alt=""
            aria-hidden="true"
            width={793}
            height={375}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--mid"
            src="/images/decor/wave-mid.svg"
            alt=""
            aria-hidden="true"
            width={1449}
            height={407}
          />

          <div className="landing-photo landing-photo--plants" aria-hidden="true">
            <Image
              className="landing-photo__img"
              src="/images/home/plant-band.webp"
              alt=""
              width={1440}
              height={1118}
              sizes="100vw"
            />
          </div>

          <section
            className="landing-featured"
            id="featured"
            aria-labelledby="featured-title"
          >
            <h2 className="landing-featured__title" id="featured-title">
              Get to know our featured plants
            </h2>
          </section>

          <section className="landing-plan" id="plan" aria-labelledby="plan-title">
            <h2 className="landing-plan__title" id="plan-title">
              Simple steps to plan your visit
            </h2>
            <ol className="landing-plan__steps">
              {PLAN_STEPS.map((step) => (
                <li className="landing-step" key={step.number}>
                  <span className="landing-step__number">{step.number}</span>
                  <h3 className="landing-step__title">{step.title}</h3>
                  <p className="landing-step__body">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="landing-photo landing-photo--gate" aria-hidden="true">
            <Image
              className="landing-photo__img"
              src="/images/home/gate-band.jpg"
              alt=""
              width={2400}
              height={1600}
              sizes="100vw"
            />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="landing-wave landing-wave--footer"
            src="/images/decor/wave-footer.svg"
            alt=""
            aria-hidden="true"
            width={1874}
            height={552}
          />
        </div>

        <SiteFooter band={false} />
      </div>
    </div>
  );
}
