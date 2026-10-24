import Image from "next/image";

import MapEmbed from "../MapEmbed";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

const NOTABLE_PLANTS = [
  "Jade Vine",
  "Philippine Ground Orchid",
  "Narra Sapling",
];

export const metadata = {
  title: "Explore the Grounds — Makiling Botanic Gardens",
  description:
    "Open the interactive 3D map of the Makiling Botanic Gardens and explore the grounds zone by zone.",
};

export default async function MapPage() {
  const settings = await getSiteSettings();

  return (
    <div className="page">
      <SiteNav active="/map" bookingUrl={settings.booking_url} />

      <section className="map-header" aria-labelledby="map-header-title">
        <div className="shell">
          <p className="map-header__eyebrow">
            a garden sketched by hand, walked by many
          </p>
          <h1 className="map-header__title" id="map-header-title">
            Explore the Grounds
          </h1>
        </div>
      </section>

      <section className="map-layout" aria-label="Interactive garden map">
        <div className="shell map-layout__inner">
          <div className="map-card">
            <div className="map-card__canvas">
              <MapEmbed />
            </div>
          </div>

          <aside className="zone-card" aria-labelledby="zone-title">
            <Image
              className="zone-card__photo"
              src="/images/garden-map.jpg"
              alt="The Native Species Trail area"
              width={352}
              height={200}
            />
            <p className="zone-card__eyebrow">SELECTED ZONE</p>
            <h2 className="zone-card__title" id="zone-title">
              Native Species Trail
            </h2>
            <p className="zone-card__desc">
              A shaded walking path lined with plants native to the Philippine
              lowland forest, hand-labeled by the botany club.
            </p>
            <p className="zone-card__eyebrow">NOTABLE PLANTS HERE</p>
            <ul className="zone-card__list">
              {NOTABLE_PLANTS.map((plant) => (
                <li key={plant}>{plant}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
