import MapEmbed from "../MapEmbed";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore the Grounds — Makiling Botanic Gardens",
  description:
    "Open the interactive 3D map of the Makiling Botanic Gardens and explore the grounds zone by zone.",
};

export default async function MapPage() {
  const settings = await getSiteSettings();

  return (
    <div className="page map-page">
      <SiteNav active="/map" bookingUrl={settings.booking_url} />

      <section className="map-stage" aria-labelledby="map-title">
        <div className="map-stage__head">
          <h1 className="map-stage__title" id="map-title">
            Explore the Grounds
          </h1>
          <p className="map-stage__tagline">
            a garden sketched by hand, walked by many
          </p>
        </div>

        <div className="map-stage__canvas">
          <MapEmbed />
        </div>

        {/* Visual only for now: the Unity build owns camera control. */}
        <div className="map-zoom" aria-hidden="true">
          <span className="map-zoom__btn">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map/zoom-out.svg" alt="" />
          </span>
          <span className="map-zoom__btn">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/map/zoom-in.svg" alt="" />
          </span>
        </div>

        <div className="map-mountain" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/map/mountain-footer.svg" alt="" />
        </div>
      </section>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
