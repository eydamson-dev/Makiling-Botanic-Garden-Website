import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About MBG", href: "#" },
  { label: "Explore Map", href: "/map" },
  { label: "Species & Plants", href: "#" },
  { label: "Rentals", href: "#" },
  { label: "Inquiries", href: "#" },
];

export default function SiteNav({ active }) {
  return (
    <header className="nav">
      <div className="shell nav__inner">
        <Link className="nav__brand" href="/">
          <Image
            className="nav__logo"
            src="/images/logo.png"
            alt=""
            width={66}
            height={71}
            priority
          />
          <span className="nav__wordmark">Makiling Botanic Gardens</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((link) =>
            link.href === "#" ? (
              <a key={link.label} className="nav__link" href="#">
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                className="nav__link"
                href={link.href}
                aria-current={active === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <a className="nav__cta" href="#">
          Book a Visit
        </a>
      </div>
    </header>
  );
}
