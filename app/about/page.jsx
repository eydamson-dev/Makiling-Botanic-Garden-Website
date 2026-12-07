import Image from "next/image";

import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import SiteAnalytics from "../SiteAnalytics";
import { getAnalyticsConfig, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All About MBG — Makiling Botanic Gardens",
  description:
    "The story of Makiling Botanic Gardens: its history, its numbers, why it exists and the team behind it.",
};

const MISSION = [
  {
    number: "01",
    title: "Conservation",
    body: "Protecting native and endangered species through cultivation.",
  },
  {
    number: "02",
    title: "Research and education",
    body: "Supporting students, researchers and visiting schools.",
  },
  {
    number: "03",
    title: "Public access",
    body: "Opening the gardens for learning, recreation and reflection.",
  },
];

// "MBG throughout the years" (Figma 633:3433). `photo` stays null until MBG sends the
// archive photos (docs/redesign/R4-about.md D2); then set photo to
// "/images/about/timeline/<year>.jpg" and photoAlt to a description of the photo.
const TIMELINE = [
  {
    year: "1910",
    title: "Forest reserve established",
    body: "Makiling Forest Reserve is set aside.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1920",
    title: "National Botanic Gardens",
    body: "Declared a field laboratory for the Forestry School.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1960",
    title: "Transfer to UP",
    body: "Administration moves to the University of the Philippines.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1963",
    title: "RA 3523",
    body: "Public education on forestry becomes the reserve's purpose.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "1987",
    title: "Brief NAPOCOR period",
    body: "Jurisdiction shifts, then returns to UPLB-CFNR.",
    photo: null,
    photoAlt: "",
  },
  {
    year: "2013",
    title: "ASEAN Heritage Park",
    body: "Named the 33rd ASEAN Heritage Park.",
    photo: null,
    photoAlt: "",
  },
];

// "MBG in numbers" (Figma 520:984). The 2013 text drops Figma's repeated
// "was declared" (docs/redesign/R4-about.md D8).
const NUMBERS = [
  {
    value: "300 ha",
    label: "Total area of Makiling Botanic Gardens on Mount Makiling's northeastern slope.",
  },
  { value: "1963", label: "The year when MBG was established." },
  {
    value: "2013",
    label: "As part of MFFR, MBG was declared an ASEAN Heritage Park on October 3, 2013.",
  },
  {
    value: "65 km",
    label: "The rough distance from Manila to MBG at Los Baños, Laguna.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="page about-page page--forest">
      <ForestBackdrop variant="about" src="/images/forest-full.webp" />
      <SiteAnalytics {...getAnalyticsConfig(settings)} />
      <SiteNav active="/about" bookingUrl={settings.booking_url} />

      <section className="about-hero" aria-labelledby="about-title">
        <div className="shell">
          <h1 className="about-hero__title" id="about-title">
            {/* Figma 572:918 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/hero.svg"
              alt="Want to know about MBG?"
              width={856}
              height={95}
            />
          </h1>
        </div>
      </section>

      <section className="about-intro" aria-labelledby="intro-title">
        <div className="shell">
          <div className="about-intro__row">
            <h2 className="about-intro__title" id="intro-title">
              Crafting a living museum from a forestry teaching plot
            </h2>
            <div className="about-intro__body">
              <p>
                Makiling Botanic Gardens began as a small teaching and research
                plot under UP Los Baños and has grown into a living collection of
                native and endemic Philippine flora.
              </p>
              <p>
                Today it serves as a conservation site, an outdoor classroom and
                an open space for the community.
              </p>
            </div>
          </div>

          <div className="about-intro__media">
            <Image
              src="/images/about/intro-1.jpg"
              alt="Red berries on a shrub in the MBG collection"
              width={2000}
              height={1333}
              sizes="(max-width: 1080px) 100vw, 50vw"
              priority
            />
            <Image
              src="/images/about/intro-2.jpg"
              alt="White flower clusters among dark leaves at MBG"
              width={2000}
              height={1333}
              sizes="(max-width: 1080px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="about-timeline" aria-labelledby="timeline-title">
        <div className="shell">
          <h2 className="about-timeline__title" id="timeline-title">
            {/* Figma 646:5507 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/timeline.svg"
              alt="MBG throughout the years"
              width={863}
              height={71}
            />
          </h2>
          <ol className="about-timeline__list">
            {TIMELINE.map((entry) => (
              <li className="timeline-card" key={entry.year}>
                <p className="timeline-card__year">{entry.year}</p>
                <span className="timeline-card__rule" aria-hidden="true" />
                <h3 className="timeline-card__title">{entry.title}</h3>
                <p className="timeline-card__body">{entry.body}</p>
                {entry.photo ? (
                  <Image
                    className="timeline-card__photo"
                    src={entry.photo}
                    alt={entry.photoAlt}
                    width={400}
                    height={180}
                    sizes="(max-width: 760px) 50vw, 220px"
                  />
                ) : (
                  <div className="timeline-card__placeholder" aria-hidden="true">
                    [Archive photo]
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-numbers" aria-labelledby="numbers-title">
        <div className="shell">
          <h2 className="about-numbers__title" id="numbers-title">
            {/* Figma 646:5510 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/numbers.svg"
              alt="MBG in numbers"
              width={573}
              height={89}
            />
          </h2>
          <ul className="about-numbers__list">
            {NUMBERS.map((stat) => (
              <li className="stat-card" key={stat.value}>
                <p className="stat-card__value">{stat.value}</p>
                <p className="stat-card__label">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-mission" aria-labelledby="mission-title">
        <div className="shell">
          <h2 className="about-mission__title" id="mission-title">
            {/* Figma 337:176 exported as SVG (outlined ITC Flora + texture), R4 D5. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-heading-img"
              src="/images/about/titles/why.svg"
              alt="Why we exist?"
              width={505}
              height={68}
            />
          </h2>
          <ol className="about-mission__grid">
            {MISSION.map((item) => (
              <li className="mission-step" key={item.number}>
                <span className="mission-step__number">{item.number}</span>
                <h3 className="mission-step__title">{item.title}</h3>
                <p className="mission-step__body">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-team" aria-labelledby="team-title">
        <div className="shell">
          <div className="about-team__header">
            <h2 className="about-team__title" id="team-title">
              Meet the MBG management team
            </h2>
          </div>
          <Image
            className="about-team__photo"
            src="/images/about/team-group.jpg"
            alt="The MBG management team in matching purple shirts on the garden lawn"
            width={1440}
            height={1080}
            sizes="(max-width: 1440px) 100vw, 1286px"
          />
          <div className="about-team__header">
            <h2 className="about-team__title" id="chart-title">
              Hierarchy of Makiling Association
            </h2>
          </div>
          {/* Opens the full-size chart in a new tab (docs/redesign/R4-about.md D4). */}
          <a
            className="about-team__chart"
            href="/images/about/org-chart.webp"
            target="_blank"
            rel="noopener"
          >
            <Image
              src="/images/about/org-chart.webp"
              alt="Organization chart of the Makiling Botanic Gardens and Makiling Forest Reserve offices (opens full size in a new tab)"
              width={1800}
              height={1012}
              sizes="(max-width: 1440px) 100vw, 1286px"
            />
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
