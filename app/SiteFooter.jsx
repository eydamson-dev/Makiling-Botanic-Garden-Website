import Image from "next/image";
import Link from "next/link";

// Footer link columns from the UPDATED HI-FRAME footer, adapted to the new IA:
// Rentals / Getting Here / Nearby are cut, Do's & Don'ts lives on /inquiries,
// and the design's "Services" slot maps to Explore Map (there is no services
// page). See docs/REBRAND_PLAN.md.
const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Explore Map", href: "/map2" },
      { label: "Species & Plants", href: "/species" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Do's and don'ts", href: "/inquiries" },
      // Resolved at render from the admin-editable booking URL (M2). Unset
      // falls back to the Inquiries page so the link is never inert.
      { label: "Bookings", booking: true },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Inquiries", href: "/inquiries" },
      { label: "Office hours", href: "/inquiries" },
      { label: "Directions", href: "/map2" },
      { label: "Support", href: "/inquiries" },
    ],
  },
];

export default function SiteFooter({ bookingUrl }) {
  const bookingHref = bookingUrl || "/inquiries";
  const bookingExternal = Boolean(bookingUrl);

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <Image
          className="footer__logo"
          src="/images/logo-mark.png"
          alt=""
          width={143}
          height={152}
        />

        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__brand-title">MBG Botanic Gardens</p>
            <p className="footer__tagline">
              Stay in the loop on blooms, events and visiting updates.
            </p>
            <div className="footer__subscribe">
              <input
                type="email"
                name="email"
                placeholder="Enter your email address..."
                aria-label="Email address (newsletter sign-up coming soon)"
              />
            </div>
          </div>

          <div className="footer__links">
            {COLUMNS.map((column) => (
              <div className="footer__col" key={column.title}>
                <p className="footer__col-title">{column.title}</p>
                <ul className="footer__col-links">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.booking ? (
                        bookingExternal ? (
                          <a
                            href={bookingHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={bookingHref}>{link.label}</Link>
                        )
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="shell footer__bottom">
        <p>© 2026 MBG Botanic Gardens. All rights reserved.</p>
        <p>Privacy Policy&nbsp;&nbsp;·&nbsp;&nbsp;Terms &amp; Conditions</p>
      </div>
    </footer>
  );
}
