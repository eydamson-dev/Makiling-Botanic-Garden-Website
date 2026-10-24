import Image from "next/image";

import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import { getSiteSettings } from "../lib/content";

export const dynamic = "force-dynamic";

const PLANT_FACTS = [
  { label: "COMMON NAME", value: "Jade Vine" },
  { label: "SCIENTIFIC NAME", value: "Strongylodon macrobotrys" },
  { label: "NATIVE TO", value: "Philippine rainforests" },
  { label: "LOCAL SIGNIFICANCE", value: "Used in traditional textile dye" },
];

const QUICK_LINKS = [
  {
    icon: "✎",
    title: "Book a Visit",
    description: "Reserve your day visit, guided tour, or group slot online.",
    booking: true,
  },
  {
    icon: "✓",
    title: "Do's & Don'ts",
    description: "Garden etiquette that keeps the plants — and you — safe.",
    href: "/dos-and-donts",
  },
  {
    icon: "?",
    title: "Inquiries",
    description: "Questions? Message the MBG team.",
    href: "/inquiries",
  },
];

const MAP_HREF = "/map";

export default async function Home() {
  const settings = await getSiteSettings();
  const bookingHref = settings.booking_url || "/inquiries";
  const bookingExternal = Boolean(settings.booking_url);

  return (
    <div className="page">
      <SiteNav active="/" bookingUrl={settings.booking_url} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero__inner">
          <p className="hero__eyebrow">every leaf has a story to tell</p>
          <h1 className="hero__title" id="hero-title">
            Wander through living stories at MBG
          </h1>
          <p className="hero__lede">
            A multimedia journey through the gardens — walk the paths, meet the
            plants, and see the grounds come alive in 3D.
          </p>
          <div className="hero__actions">
            <a
              className="btn btn--primary"
              href={MAP_HREF}
              target="_blank"
              rel="noopener"
            >
              Explore the Map
            </a>
            <a className="btn btn--secondary" href="#featured">
              Meet a Plant
            </a>
          </div>
          <div
            className="hero__media"
            role="img"
            aria-label="The Makiling Botanic Gardens grounds"
          />
        </div>
      </section>

      <section className="map-teaser" aria-labelledby="map-teaser-title">
        <div className="shell map-teaser__inner">
          <p className="map-teaser__eyebrow">FIND YOUR WAY</p>
          <h2 className="map-teaser__title" id="map-teaser-title">
            Explore the gardens, zone by zone
          </h2>
          <a
            className="map-preview"
            href={MAP_HREF}
            target="_blank"
            rel="noopener"
            aria-label="Open the interactive map"
          >
            <Image
              className="map-preview__img"
              src="/images/garden-map.jpg"
              alt="Illustrated map of the Makiling Botanic Gardens"
              width={1112}
              height={792}
              priority
            />
          </a>
          <a
            className="btn btn--peach"
            href={MAP_HREF}
            target="_blank"
            rel="noopener"
          >
            Open Full Map →
          </a>
        </div>
      </section>

      <section className="featured" id="featured" aria-labelledby="featured-title">
        <div className="shell featured__inner">
          <h2 className="featured__eyebrow" id="featured-title">
            TODAY&apos;S FEATURED PLANT
          </h2>
          <div className="featured__row">
            <div className="viewer">
              <div className="viewer__model" aria-hidden="true" />
              <p className="viewer__caption">
                ⟲ drag to rotate · pinch to zoom · tap hotspots
              </p>
            </div>
            <div className="facts">
              {PLANT_FACTS.map((fact) => (
                <div className="fact" key={fact.label}>
                  <p className="fact__label">{fact.label}</p>
                  <p className="fact__value">{fact.value}</p>
                </div>
              ))}
              <figure className="quote">
                <blockquote className="quote__text">
                  &ldquo;It blooms just once a season — visitors travel just to
                  catch it.&rdquo;
                </blockquote>
                <figcaption className="quote__by">
                  — Manong Ed, Head Gardener
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="plan" id="plan" aria-labelledby="plan-title">
        <div className="shell plan__inner">
          <div className="plan__heading">
            <p className="section-eyebrow">PLAN YOUR VISIT</p>
            <h2 className="section-title" id="plan-title">
              Everything you need before you go
            </h2>
          </div>
          <div className="plan__grid">
            {QUICK_LINKS.map((item) => {
              const href = item.booking ? bookingHref : item.href;
              const external = item.booking && bookingExternal;
              return (
                <a
                  className="card"
                  key={item.title}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="card__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="card__title">{item.title}</h3>
                  <p className="card__desc">{item.description}</p>
                  <span className="card__link">Open →</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
