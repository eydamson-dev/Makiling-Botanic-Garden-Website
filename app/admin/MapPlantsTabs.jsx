import Link from "next/link";

const TABS = [
  { key: "stations", label: "Stations", href: "/admin/map/stations" },
  { key: "plants", label: "Plants", href: "/admin/map/plants" },
];

// Shared segmented header for the merged Map & Plants section.
export default function MapPlantsTabs({ active }) {
  return (
    <nav className="admin-tabs" aria-label="Map and plants">
      {TABS.map((tab) => (
        <Link
          key={tab.key}
          className={`admin-tab${active === tab.key ? " is-active" : ""}`}
          href={tab.href}
          aria-current={active === tab.key ? "page" : undefined}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
