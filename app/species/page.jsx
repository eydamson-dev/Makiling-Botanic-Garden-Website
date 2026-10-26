import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import SpeciesExplorer from "../SpeciesExplorer";
import { getPublicSpecies, SPECIES_CATEGORIES } from "../../lib/species";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Species & Plants — Makiling Botanic Gardens",
  description:
    "Browse the flora of Makiling Botanic Garden — native, endemic, and endangered plants of the Philippine lowland forest.",
};

export default async function SpeciesPage() {
  const [species, settings] = await Promise.all([
    getPublicSpecies(),
    getSiteSettings(),
  ]);

  return (
    <div className="page species-page">
      <SiteNav active="/species" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="every plant has a name and a story"
        title="Species & Plants"
        lede="Browse the flora of Makiling Botanic Garden. Tap any card to rotate the 3D model and read the plant's profile."
      />

      <SpeciesExplorer species={species} categories={SPECIES_CATEGORIES} />

      <div className="mountain-band" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/decor/mountain-band.svg" alt="" />
      </div>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
