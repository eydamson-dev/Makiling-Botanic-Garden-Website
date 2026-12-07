import ForestBackdrop from "../ForestBackdrop";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import SiteAnalytics from "../SiteAnalytics";
import SpeciesBrowser from "./SpeciesBrowser";
import { getSpeciesPage } from "../../lib/species";
import { getAnalyticsConfig, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Species & Plants — Makiling Botanic Gardens",
  description:
    "Browse the plants of Makiling Botanic Garden by area, open each plant's profile, and explore modeled plants in 3D.",
};

export default async function SpeciesPage() {
  const [{ plants, areas }, settings] = await Promise.all([
    getSpeciesPage(),
    getSiteSettings(),
  ]);

  return (
    <div className="page species-page page--forest">
      {/* Whole page, so the footer band sits on the photo however long the list is (R2 D27). */}
      <ForestBackdrop shade={0.69} src="/images/forest-full.webp" />
      <SiteAnalytics {...getAnalyticsConfig(settings)} />
      <SiteNav active="/species" bookingUrl={settings.booking_url} />

      <header className="species-head">
        <div className="species-head__inner">
          <h1 className="species-head__title">
            {/* Figma I550:773;572:922 exported as SVG (outlined ITC Flora + texture), R2 D21. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="species-head__title-img"
              src="/images/species/titles/species.svg"
              width={1098}
              height={79}
              alt="Every plant has a name and story!"
            />
          </h1>
          <p className="species-head__lede">
            Browse any plant of Makiling Botanic Garden. Tap cards to read the plant&apos;s
            profile.
          </p>
        </div>
      </header>

      <SpeciesBrowser plants={plants} areas={areas} />

      <SiteFooter />
    </div>
  );
}
