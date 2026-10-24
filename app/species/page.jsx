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
    <div className="page">
      <SiteNav active="/species" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="every plant has a name and a story"
        title="Species & Plants"
        lede="Browse the flora of Makiling Botanic Garden. Tap any card to rotate the 3D model and read the plant's profile."
      />

      <SpeciesExplorer species={species} categories={SPECIES_CATEGORIES} />

      <section className="section section--tint" aria-labelledby="help-title">
        <div className="shell help-strip">
          <div>
            <h2 className="help-strip__title" id="help-title">
              Can&apos;t find a plant?
            </h2>
            <p className="help-strip__body">
              Ask the MBG team about any species, label, or 3D model you spotted
              on your walk.
            </p>
          </div>
          <a className="btn btn--peach" href="/inquiries">
            Send an Inquiry
          </a>
        </div>
      </section>

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
