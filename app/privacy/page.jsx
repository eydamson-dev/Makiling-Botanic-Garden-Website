import CookieSettingsButton from "./CookieSettingsButton";
import ForestBackdrop from "../ForestBackdrop";
import SiteAnalytics from "../SiteAnalytics";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import { getAnalyticsConfig, getSiteSettings } from "../../lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Privacy — Makiling Botanic Gardens",
  description:
    "How the Makiling Botanic Gardens website uses Google Analytics, the cookies it sets, and your choices.",
};

// No Figma frame: the /faq theme (docs/analytics/A1-foundation-consent.md AD13). Facts about
// Google Analytics were checked on its help pages on 2026-12-07; the owner reviews this wording
// with MBG before it ships.
export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  const analytics = getAnalyticsConfig(settings);
  const enabled = Boolean(analytics.gaId);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contact_email)
    ? settings.contact_email
    : null;
  const contact = email ? (
    <a href={`mailto:${email}`}>{email}</a>
  ) : (
    <a href="/faq">the contact details on our FAQ page</a>
  );

  return (
    <div className="page privacy-page page--forest">
      <ForestBackdrop shade={0.69} src="/images/forest-full.webp" />
      <SiteAnalytics {...analytics} />
      <SiteNav active="/privacy" bookingUrl={settings.booking_url} />

      <header className="privacy-head">
        <div className="shell privacy-head__inner">
          <h1 className="privacy-head__title">Privacy</h1>
          <p className="privacy-head__lede">
            How this website uses Google Analytics, and the choices you have.
          </p>
          <p className="privacy-head__updated">Last updated: December 2026</p>
        </div>
      </header>

      <section className="privacy-body" aria-label="Privacy notice">
        <div className="shell">
          <article className="privacy-card">
            <section className="privacy-section" aria-labelledby="privacy-who">
              <h2 id="privacy-who">Who we are</h2>
              <p>
                This website is run by Makiling Botanic Gardens (MBG), University of the
                Philippines Los Baños, Los Baños, Laguna. For anything about your personal data,
                write to us at {contact}.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-what">
              <h2 id="privacy-what">What we collect, and why</h2>
              <p>
                We want to know which pages, places and plants interest visitors and whether the
                site works on their devices, so that we can improve it. We use one tool for
                this, Google Analytics, and only if you choose Accept on the cookie banner.
              </p>
              <h3>Google Analytics (Google)</h3>
              <p>
                The pages you visit and how you arrived (for example from a search engine), what
                you do on the site (such as opening a plant profile or clicking Book Now),
                scrolling and clicks on links to other sites, your device type, browser, screen
                size and language, and your approximate location (city and country). Google uses
                your IP address to work out that location and then discards it; Google Analytics
                does not store IP addresses.
              </p>
              <p>
                We do not use Google Analytics to identify you, this site does not ask for your
                name or email address, and the data is not used for advertising: advertising
                features are switched off (the site tells Google so through its consent
                settings). Google may process the data outside the Philippines. Google&rsquo;s
                own notice:{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                  Google Privacy Policy
                </a>
                .
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies">Cookies and similar storage</h2>
              <div className="privacy-table-wrap">
                <table className="privacy-table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Set by</th>
                      <th scope="col">Purpose</th>
                      <th scope="col">Kept for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>mbg_consent</code> (browser storage)</td>
                      <td>This website</td>
                      <td>Remembers your Accept or Decline. Holds no personal data.</td>
                      <td>12 months</td>
                    </tr>
                    <tr>
                      <td><code>_ga</code></td>
                      <td>Google Analytics</td>
                      <td>A random ID that tells visitors apart</td>
                      <td>2 years</td>
                    </tr>
                    <tr>
                      <td><code>_ga_&lt;ID&gt;</code></td>
                      <td>Google Analytics</td>
                      <td>Keeps track of the current visit</td>
                      <td>2 years</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>Everything except <code>mbg_consent</code> is set only after you choose Accept.</p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-choice">
              <h2 id="privacy-choice">Your choice</h2>
              {enabled ? (
                <>
                  <p>
                    Nothing from Google loads until you choose Accept. If you choose Decline,
                    nothing loads and we remember your choice. You can change your mind at any
                    time; if you withdraw consent, we delete the Google Analytics cookies in your
                    browser and reload the page. We ask again after 12 months.
                  </p>
                  <div className="privacy-settings">
                    <CookieSettingsButton />
                  </div>
                </>
              ) : (
                <p>
                  Analytics is switched off on this website at the moment, so no analytics
                  cookies are set.
                </p>
              )}
            </section>

            <section className="privacy-section" aria-labelledby="privacy-keep">
              <h2 id="privacy-keep">How long the data is kept</h2>
              <p>
                Google Analytics keeps the data for 14 months, then deletes it automatically.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-rights">
              <h2 id="privacy-rights">Your rights</h2>
              <p>
                Under the Data Privacy Act of 2012 (Republic Act No. 10173) you have the right to
                be informed, to object, to access the personal data we hold about you, to have it
                corrected, to have it erased or blocked, to data portability, to claim damages,
                and to file a complaint with the National Privacy Commission (
                <a href="https://privacy.gov.ph" target="_blank" rel="noreferrer">
                  privacy.gov.ph
                </a>
                ). The quickest way to stop collection is Decline or Cookie settings above. For
                any other request, write to {contact}.
              </p>
            </section>

            <section className="privacy-section" aria-labelledby="privacy-changes">
              <h2 id="privacy-changes">Changes to this notice</h2>
              <p>
                We post any change on this page with a new date. If we add another tool, the
                cookie banner asks you again.
              </p>
            </section>
          </article>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
