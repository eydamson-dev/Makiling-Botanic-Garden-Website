import BookingForm from "../BookingForm";
import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";

export const metadata = {
  title: "Book Your Visit — Makiling Botanic Gardens",
  description:
    "Reserve a day visit, guided tour, group visit, or rental at the Makiling Botanic Garden in a few steps.",
};

export default function BookPage() {
  return (
    <div className="page">
      <SiteNav active="/book" />

      <PageHeader
        eyebrow="save your spot in the garden"
        title="Book Your Visit"
        lede="Reserve a day visit, guided tour, group visit, or rental in a few steps."
      />

      <BookingForm />

      <SiteFooter />
    </div>
  );
}
