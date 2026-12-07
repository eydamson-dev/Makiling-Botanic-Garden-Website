import ForestBackdrop from "../ForestBackdrop";
import MapExplorer from "./MapExplorer";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import SiteAnalytics from "../SiteAnalytics";
import { getMapPage } from "../../lib/species";
import { getAnalyticsConfig, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore the Grounds — Makiling Botanic Gardens",
  description:
    "Explore Makiling Botanic Gardens on a 3D map: find the numbered places, see what grows there and open plants in 3D.",
};

export default async function MapPage() {
  const [map, settings] = await Promise.all([getMapPage(), getSiteSettings()]);

  return (
    <div className="page explore-page page--forest">
      {/* Whole page, so the footer band sits on the photo (R1 deviation 10). The "map"
          variant draws its own overlay, so no shade/height props. */}
      <ForestBackdrop variant="map" src="/images/forest-full.webp" />
      <SiteAnalytics {...getAnalyticsConfig(settings)} />
      <SiteNav active="/map" bookingUrl={settings.booking_url} />

      <header className="explore-head">
        <h1 className="explore-head__title">
          {/* Figma TEXT_PATH I550:771;300:685 exported as SVG (outlined ITC Flora + texture),
              R1 T1 — the TEXT_PATH box is not where the pixels are. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="explore-head__title-img"
            src="/images/map/titles/explore.svg"
            width={662}
            height={92}
            alt="Explore the grounds"
          />
        </h1>
        <p className="explore-head__lede">
          Tap a numbered stop to see what grows there
        </p>
      </header>

      <MapExplorer places={map.places} plants={map.plants} />

      <SiteFooter />
    </div>
  );
}
