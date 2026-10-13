import PageHeader from "../PageHeader";
import RentalExplorer from "../RentalExplorer";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getPublicRentals, RENTAL_CATEGORIES } from "../../lib/rentals";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Rentals — Makiling Botanic Gardens",
  description:
    "Reserve spaces, equipment, and services at the Makiling Botanic Garden — picnic grounds, function halls, event lawns, tours, and shoots.",
};

const STEPS = [
  { n: 1, title: "Choose a rental", body: "Pick a venue, equipment, or service." },
  {
    n: 2,
    title: "Select your date",
    body: "Check availability — closed on Mondays.",
  },
  {
    n: 3,
    title: "Send your request",
    body: "Add guest count and event details.",
  },
  { n: 4, title: "Confirm & pay", body: "The MBG office confirms by email." },
];

const POLICIES = [
  "Rentals are subject to availability and must be reserved in advance.",
  "Damage to plants, grounds, or equipment is chargeable.",
  "Follow the Do's & Don'ts during your stay.",
];

export default async function RentalsPage() {
  const rentals = await getPublicRentals();

  return (
    <div className="page">
      <SiteNav active="/rentals" />

      <PageHeader
        eyebrow="a place to gather, rest, and celebrate"
        title="All Rentals"
        lede="Reserve spaces, equipment, and services for your visit — from picnic spots to function halls."
      />

      <RentalExplorer rentals={rentals} categories={RENTAL_CATEGORIES} />

      <section className="section section--mist" aria-labelledby="how-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">HOW IT WORKS</p>
            <h2 className="section-head__title" id="how-title">
              Rent in four simple steps
            </h2>
          </div>
          <ol className="grid grid--4 steps">
            {STEPS.map((step) => (
              <li className="step" key={step.n}>
                <span className="step__num" aria-hidden="true">
                  {step.n}
                </span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="policies-title">
        <div className="shell policies">
          <h2 className="policies__heading" id="policies-title">
            Good to know
          </h2>
          <ul className="policies__list">
            {POLICIES.map((policy) => (
              <li key={policy}>•&nbsp;&nbsp;{policy}</li>
            ))}
          </ul>
          <div className="policies__actions">
            <a className="btn btn--primary" href="/book">
              Go to Bookings
            </a>
            <a className="btn btn--secondary" href="/inquiries">
              Ask about a rental
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
