# T5 — migration 0008_faq_redesign

## Before

```
 inquiries 
-----------
         1

       key        |                      value                       
------------------+--------------------------------------------------
 booking_url      | 
 contact_email    | [official email address]
 contact_facebook | [Official MBG page]
 contact_phone    | [contact number]
 location         | Makiling Botanic Garden, UPLB, Los Baños, Laguna
 office_hours     | Tue – Sun, 8:00 AM – 5:00 PM · Closed Mondays
 response_time    | [__] business days
(7 rows)
```

contact_phone was then set to `0917 000 0000 (edited)` to test that edited values are kept.

## Migrate (twice)

```
skip 0005_bookings (already applied)
skip 0006_map2 (already applied)
skip 0007_station_models_removed (already applied)
applied 0008_faq_redesign
---second---
skip 0006_map2 (already applied)
skip 0007_station_models_removed (already applied)
skip 0008_faq_redesign (already applied)
```

## After

```
 inquiries_table 
-----------------
 
(1 row)

       key        |                       value                       
------------------+---------------------------------------------------
 booking_url      | 
 contact_email    | mcme.uplb@up.edu.ph
 contact_facebook | https://web.facebook.com/makilingbotanicgardens
 contact_phone    | 0917 000 0000 (edited)
 location         | Makiling Botanic Garden, UPLB, Los Baños, Laguna
 office_hours     | Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays
(6 rows)
```

Phone restored to `09399845991- Viber calls only` afterwards.

## Page check (serve + measure 1440)

17 PASS, 0 FAIL; page height 3220 (Figma 3221 ±12); no overflow. Contact links include
`https://web.facebook.com/makilingbotanicgardens` (target=_blank) and `mailto:mcme.uplb@up.edu.ph`.
