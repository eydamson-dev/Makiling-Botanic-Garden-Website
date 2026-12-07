# Website analytics: hand-over to Makiling Botanic Gardens

Written for MBG staff who manage the website. Last updated: December 2026.

## What is in place

- The website measures visits with **Google Analytics 4 (GA4)**, only for visitors who click
  **Accept** on the cookie banner. Visitors who click Decline, or do nothing, are not tracked.
- The banner's **Privacy** button opens the privacy notice; **Cookie settings** (bottom left)
  lets a visitor change their choice.
- The GA4 **Measurement ID** is set in **Admin → Settings → Analytics**. Blank means off: no
  banner and no tracking.
- Until you swap it, the ID belongs to a **test property in the developer's Google account**.
  Data collected under it stays there and is not moved.

## Move analytics to MBG's own Google account

For every click with pictures, use [the setup guide](ga4-setup/README.md) (also as a
[PDF](ga4-setup/MBG-Google-Analytics-setup.pdf)). The short version:

1. Sign in to the website admin and open **Settings**. Under *Analytics*, open **How to get
   this ID** and follow *Google Analytics* steps 1–6 with MBG's Google account (steps 5 and 6
   are required: the privacy notice promises 14 months of data retention).
2. Paste the new ID (it starts with `G-`) and click **Save**. The website switches at once.
3. Follow *Reports: custom dimensions and key events* in the same panel, in the new property.
4. Check: open the website in a private window, click Accept, and open **Reports → Realtime**
   in GA4. Your visit shows within a minute.

## What the reports measure

| Event | Sent when a visitor… | Key event |
|---|---|---|
| `page_view` | opens a page (GA4 sends it) | |
| `book_now_click` | clicks Book Now (`destination`: external form, or the FAQ while no booking form is set) | yes |
| `plant_view` | opens a plant in the map or species pop-up | yes |
| `contact_click` | clicks a phone, Facebook or email link in the footer or on the FAQ page | yes |
| `map_place_select` | selects a place on the map | |
| `model_view` / `model_error` | sees a 3D plant model load / fail | |
| `map_3d_unavailable` | cannot see the 3D map (old device or an error) | |
| `search`, `species_filter`, `species_sort` | searches, filters by area or sorts on Species | |
| `faq_open` | opens an FAQ question | |

## Keep in mind

- The numbers undercount: only visitors who accept are measured, and ad blockers stop GA4.
- Staff who browse the site and accept are counted too.
- `book_now_click` measures real booking interest only once a booking form URL is set in
  Settings.
- If MBG adds another tracking tool, the website's banner and privacy notice must change first;
  ask the website developer.
