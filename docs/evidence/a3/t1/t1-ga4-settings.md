# A3 T1 — GA4 property settings

- **Date:** 2026-12-08
- **Property name:** makilingbotanicgardens-dev
- **Property number:** 567720726
- **Web stream:** makilingbotanicgardens, stream ID 16498134529, Measurement ID `G-TN5F4R95YQ`
- **Stream URL:** https://makilingbotanicgardens.com
- Stream status at the time: "No data received in past 48 hours." (no site sends to this ID yet)

## Settings (Appendix A.3)

| Setting | UI label (exact) | Before | After |
|---|---|---|---|
| Enhanced measurement | Data streams → web stream → *Enhanced measurement*, switch "Enable enhanced measurement" | On | On (unchanged) |
| Page views from browser history events | *Configure enhanced measurement* (gear) → *Page views* → *Show advanced settings* → "Page changes based on browser history events" | On | On (unchanged; panel closed without saving) |
| Event data retention | Admin → Data collection and modification → *Data retention* → *Event data* → "Data retention" | 2 months | **14 months** (saved; reload shows 14 months) |
| Google signals data collection | Admin → Data collection and modification → *Data collection* → "Google signals data collection" | Off (page offers "Turn on") | Off (unchanged) |

User data retention was already 14 months with "Reset on new user activity" on; not changed.

## Custom dimensions (Appendix A.1)

All 12 created (scope *Event*) on 2026-12-08; `method` accepted, so AD2's fallback did not apply.
Form: *Create custom dimension* → "Dimension name", "Scope" (defaults to Event), "Description",
"Event parameter" → *Save*. Table: `t1-ga4-dimensions.png`.

## Key events (Appendix A.2)

Created by name (AD3 main path, no fallback): *Create event* → "Enter a event name" → switch
"Mark as key event" → default value "Don't set a default key event value" (the dialog pre-selects
"Set a default key event value", US$ 1) → counting "Once per event" (pre-selected) → *Create with
code* (the dialog pre-selects *Create without code*, which needs a page_view URL rule) → *Create*.
`book_now_click`, `plant_view`, `contact_click` now show starred on the *Key events* tab, next to
GA4's built-in `purchase` (left untouched). Table: `t1-ga4-key-events.png`.
