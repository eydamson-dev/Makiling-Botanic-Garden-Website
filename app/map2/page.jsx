import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";
import { getPublicMap2Data } from "../../lib/map2";
import Map2Client from "./Map2Client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore the Grounds (Map2 preview) — Makiling Botanic Gardens",
  description:
    "Explore the Makiling Botanic Gardens station map and inspect the garden's plants in 3D.",
  robots: { index: false, follow: false },
};

export default async function Map2Page() {
  const [settings, data] = await Promise.all([
    getSiteSettings(),
    getPublicMap2Data(),
  ]);

  return (
    <div className="page map2-page">
      <SiteNav bookingUrl={settings.booking_url} />

      <main>
        <section className="map2-stage" aria-labelledby="map2-title">
          <div className="map2-head">
            <h1 className="map2-title" id="map2-title">
              Explore the Grounds
            </h1>
            <p className="map2-tagline">
              a garden sketched by hand, walked by many
            </p>
          </div>

          <Map2Client data={data} />
        </section>

        <div className="map2-mountain" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/map/mountain-footer.svg" alt="" />
        </div>
      </main>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
