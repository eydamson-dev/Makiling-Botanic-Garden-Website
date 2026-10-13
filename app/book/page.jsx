import BookingForm from "../BookingForm";
import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getPublicBookingConfig } from "../../lib/bookings";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Book Your Visit — Makiling Botanic Gardens",
  description:
    "Reserve a day visit, guided tour, group visit, or rental at the Makiling Botanic Garden in a few steps.",
};

export default async function BookPage() {
  const config = await getPublicBookingConfig();

  return (
    <div className="page">
      <SiteNav active="/book" />

      <PageHeader
        eyebrow="save your spot in the garden"
        title="Book Your Visit"
        lede="Reserve a day visit, guided tour, group visit, or rental in a few steps."
      />

      <BookingForm {...config} />

      <SiteFooter />
    </div>
  );
}
