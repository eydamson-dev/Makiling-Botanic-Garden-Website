import ForestBackdrop from "../ForestBackdrop";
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
    <div className="page species-page page--forest">
      <ForestBackdrop shade={0.69} height={2250} src="/images/forest-full.webp" />
      <SiteNav active="/species" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="every plant has a name and a story"
        title="Species & Plants"
        lede="Browse the flora of Makiling Botanic Garden. Explore modeled plants in 3D, or find them on the garden map."
      />

      <SpeciesExplorer species={species} categories={SPECIES_CATEGORIES} />

      <SiteFooter />
    </div>
  );
}
