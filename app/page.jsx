import Image from "next/image";

import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import { getSiteSettings } from "../lib/content";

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
    body: "Reserve a walk-in, group tour or rental.",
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

const MAP_HREF = "/map";

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <div className="page landing-page">
      <SiteNav active="/" bookingUrl={settings.booking_url} />

      <div className="landing">
        <section className="landing-hero" aria-labelledby="hero-title">
          <Image
            className="landing-hero__photo"
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="landing-hero__content">
            <h1 className="landing-hero__title" id="hero-title">
              <span>Wander through</span>
              <span>Living stories at MBG</span>
            </h1>
            <p className="landing-hero__lede">
              A botanic garden at the foot of Mt. Makiling — rare orchids, native
              trees, guided walks and spaces to gather.
            </p>
            <div className="landing-hero__actions">
              <a
                className="btn btn--paper"
                href={MAP_HREF}
                target="_blank"
                rel="noopener"
              >
                Explore the Map
              </a>
              <a className="btn btn--ghost" href="/species">
                Meet a Plant
              </a>
            </div>
          </div>
        </section>

        <div className="landing-mid">
          <img
            className="landing-wave landing-wave--top"
            src="/images/decor/wave-top.svg"
            alt=""
            aria-hidden="true"
          />

          <img
            className="landing-script landing-script--top"
            src="/images/decor/script-top.svg"
            alt=""
            aria-hidden="true"
            width={726}
            height={343}
          />

          <a
            className="landing-map"
            href={MAP_HREF}
            target="_blank"
            rel="noopener"
            aria-label="Open the interactive map"
          >
            <Image
              className="landing-map__img"
              src="/images/garden-map.jpg"
              alt="Illustrated map of the Makiling Botanic Gardens"
              width={1112}
              height={792}
              priority
            />
          </a>

          <img
            className="landing-script landing-script--bottom"
            src="/images/decor/script-bottom.svg"
            alt=""
            aria-hidden="true"
            width={793}
            height={375}
          />

          <img
            className="landing-wave landing-wave--mid"
            src="/images/decor/wave-mid.svg"
            alt=""
            aria-hidden="true"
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
            <a className="btn btn--peach" href="/species">
              See all species
            </a>
          </section>

          <section className="landing-plan" id="plan" aria-labelledby="plan-title">
            <div className="landing-plan__head">
              <h2 className="landing-plan__title" id="plan-title">
                Simple steps to plan your visit
              </h2>
            </div>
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

          <img
            className="landing-wave landing-wave--footer"
            src="/images/decor/wave-footer.svg"
            alt=""
            aria-hidden="true"
          />
        </div>

        <SiteFooter bookingUrl={settings.booking_url} />
      </div>
    </div>
  );
}
