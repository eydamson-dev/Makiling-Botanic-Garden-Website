import Link from "next/link";
import { logoutAction } from "./actions";

const NAV = [
  { key: "dashboard", label: "Dashboard", href: "/admin" },
  { key: "inquiries", label: "Inquiries", href: "/admin/inquiries" },
  { key: "bookings", label: "Bookings", href: "/admin/bookings" },
  { key: "species", label: "Species", href: "/admin/species" },
  { key: "rentals", label: "Rentals", href: "/admin/rentals" },
  { key: "nearby", label: "Nearby", href: "/admin/nearby" },
  { key: "settings", label: "Contact & hours", href: "/admin/settings" },
  { key: "email", label: "Email", href: "/admin/settings/email" },
  { key: "faqs", label: "FAQs", href: "/admin/faqs" },
];

// Chrome for the signed-in admin area. Rendered by each protected page (not a
// shared layout), so the auth check lives next to the data it protects.
export default function AdminShell({ user, active, children }) {
  return (
    <div className="admin">
      <header className="admin-topbar">
        <div className="admin-topbar__inner">
          <Link className="admin-brand" href="/admin">
            MBG Admin
          </Link>

          <nav className="admin-nav" aria-label="Admin">
            {NAV.map((item) => (
              <Link
                key={item.key}
                className={
                  active === item.key
                    ? "admin-nav__link admin-nav__link--active"
                    : "admin-nav__link"
                }
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
            <a className="admin-nav__link" href="/" target="_blank" rel="noreferrer">
              View site ↗
            </a>
          </nav>

          <div className="admin-user">
            <span className="admin-user__name">{user.name || user.email}</span>
            <form action={logoutAction}>
              <button className="admin-btn admin-btn--ghost" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="admin-main">{children}</main>
    </div>
  );
}
