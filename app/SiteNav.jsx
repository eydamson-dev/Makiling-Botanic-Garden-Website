"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About MBG", href: "/about" },
  { label: "Explore Map", href: "/map" },
  { label: "Species & Plants", href: "/species" },
  { label: "Rentals", href: "/rentals" },
  // Getting Here has no page yet — keep it inert until it is built.
  { label: "Getting Here", href: "#" },
  { label: "Do's & Don'ts", href: "/dos-and-donts" },
  { label: "Nearby", href: "/nearby" },
  { label: "Inquiries", href: "/inquiries" },
];

const BOOK_HREF = "/book";

export default function SiteNav({ active }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={open ? "nav nav--open" : "nav"}>
      <div className="shell nav__inner">
        <Link className="nav__brand" href="/" onClick={close}>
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

        <div className="nav__actions">
          <Link className="nav__cta" href={BOOK_HREF} onClick={close}>
            Book a Visit
          </Link>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="primary-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav__toggle-bar" aria-hidden="true" />
            <span className="nav__toggle-bar" aria-hidden="true" />
            <span className="nav__toggle-bar" aria-hidden="true" />
          </button>
        </div>

        <nav id="primary-menu" className="nav__links" aria-label="Primary">
          {LINKS.map((link) =>
            link.href === "#" ? (
              <a key={link.label} className="nav__link" href="#" onClick={close}>
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                className="nav__link"
                href={link.href}
                onClick={close}
                aria-current={active === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>

      {/* Without JS the toggle cannot run, so keep the links reachable. */}
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html:
              "@media (max-width:1080px){.nav__links{opacity:1;visibility:visible;transform:none}.nav__toggle{display:none}}",
          }}
        />
      </noscript>
    </header>
  );
}
