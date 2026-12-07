import Image from "next/image";
import Link from "next/link";

// RESULT footer (Figma New Footer 662:6401 + mountain band 662:6866).
// Contact values are fixed copy from the design (docs/redesign/R0-foundation.md D4).
const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Explore Map", href: "/map" },
  { label: "Species & Plants", href: "/species" },
];

const CONTACT = [
  { label: "Viber: +639399845991", href: "tel:+639399845991" },
  // URL from the RESULT FAQ contact card (Figma 358:274), R5 D3.
  {
    label: "Facebook: UPLB Makiling Botanic Gardens",
    href: "https://web.facebook.com/makilingbotanicgardens",
    external: true,
  },
  { label: "Email: mcme.uplb@up.edu.ph", href: "mailto:mcme.uplb@up.edu.ph" },
  { label: "Makiling Botanic Garden, UPLB, Los Baños, Laguna" },
];

export default function SiteFooter({ band = true }) {
  return (
    <footer className={band ? "footer footer--band" : "footer"}>
      {band ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="footer__band"
          src="/images/decor/footer-mountain.svg"
          alt=""
          aria-hidden="true"
          width={1442}
          height={290}
        />
      ) : null}
      <div className="footer__body">
        <div className="footer__row">
          <div className="footer__brand">
            <Image
              className="footer__logo"
              src="/images/logo-mark.png"
              alt=""
              width={141}
              height={150}
            />
            <div className="footer__brand-text">
              <p className="footer__brand-title">MBG Botanic Gardens</p>
              <p className="footer__copy">
                © 2026 MBG Botanic Gardens. All rights reserved.
                <span className="footer__sep" aria-hidden="true"> · </span>
                <Link className="footer__privacy" href="/privacy">
                  Privacy
                </Link>
              </p>
            </div>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <div className="footer__col footer__col--explore">
              <p className="footer__col-title">Explore</p>
              <ul className="footer__col-list">
                {EXPLORE.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__col footer__col--contact">
              <p className="footer__col-title">Contact</p>
              <ul className="footer__col-list">
                {CONTACT.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {c.label}
                      </a>
                    ) : (
                      <span>{c.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
}
