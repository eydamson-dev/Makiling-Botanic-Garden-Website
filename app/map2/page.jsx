import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";
import { getPublicMap2Data } from "../../lib/map2";
import Map2Client from "./Map2Client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore the Grounds — Makiling Botanic Gardens",
  description:
    "Explore the Makiling Botanic Gardens station map and inspect the garden's plants in 3D.",
};

export default async function Map2Page() {
  const [settings, data] = await Promise.all([
    getSiteSettings(),
    getPublicMap2Data(),
  ]);

  return (
    <div className="page map2-page page--forest">
      <ForestBackdrop shade={0.77} height={2487} src="/images/forest-full.webp" />
      <SiteNav active="/map2" bookingUrl={settings.booking_url} />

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
      </main>

      <SiteFooter />
    </div>
  );
}
