import AcknowledgeBar from "../AcknowledgeBar";
import PageHeader from "../PageHeader";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Do's & Don'ts — Makiling Botanic Gardens",
  description:
    "Simple rules that keep the plants, the wildlife, and every visitor safe at the Makiling Botanic Garden.",
};

const DOS = [
  "Stay on marked trails and walkways",
  "Carry your trash out with you",
  "Keep a respectful distance from wildlife",
  "Follow staff and guide instructions",
  "Bring water and wear comfortable shoes",
  "Take only photos, leave only footprints",
];

const DONTS = [
  "Pick, uproot, or collect plants and seeds",
  "Feed or chase animals",
  "Litter, smoke, or start fires",
  "Play loud music or make loud noise",
  "Enter closed or restricted zones",
  "Touch labeled specimens or signage",
];

const SAFETY = [
  {
    title: "Weather & trails",
    body: "Trails can be slippery after rain. Check the forecast and ask staff about trail conditions.",
  },
  {
    title: "Emergency contacts",
    body: "Garden office: [contact number] · UPLB Security: [contact number]",
  },
  {
    title: "First aid",
    body: "Ask the nearest staff or guard — first aid help is available at the entrance.",
  },
];

export default async function DosAndDontsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="page">
      <SiteNav active="/dos-and-donts" bookingUrl={settings.booking_url} />

      <PageHeader
        eyebrow="protecting the garden starts with us"
        title="Do's & Don'ts"
        lede="Simple rules that keep the plants, the wildlife, and every visitor safe."
      />

      <section className="section" aria-label="Garden guidelines">
        <div className="shell rules">
          <div className="rules__card rules__card--do">
            <h2 className="rules__title">
              <span className="rules__icon" aria-hidden="true">
                ✓
              </span>
              Do
            </h2>
            <ul className="rules__list">
              {DOS.map((rule) => (
                <li className="rules__item" key={rule}>
                  <span className="rules__dot" aria-hidden="true">
                    ✓
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="rules__card rules__card--dont">
            <h2 className="rules__title">
              <span className="rules__icon rules__icon--no" aria-hidden="true">
                ✕
              </span>
              Don&apos;t
            </h2>
            <ul className="rules__list">
              {DONTS.map((rule) => (
                <li className="rules__item" key={rule}>
                  <span className="rules__dot rules__dot--no" aria-hidden="true">
                    ✕
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="safety-title">
        <div className="shell">
          <div className="section-head section-head--center">
            <p className="section-eyebrow">STAY SAFE</p>
            <h2 className="section-head__title" id="safety-title">
              Good to know before you walk
            </h2>
          </div>
          <ul className="grid grid--3 safety">
            {SAFETY.map((item) => (
              <li className="safety__card" key={item.title}>
                <h3 className="safety__title">{item.title}</h3>
                <p className="safety__body">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AcknowledgeBar bookingUrl={settings.booking_url} />

      <SiteFooter bookingUrl={settings.booking_url} />
    </div>
  );
}
