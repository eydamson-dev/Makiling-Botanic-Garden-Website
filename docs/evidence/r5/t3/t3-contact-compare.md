# R5 T3 — contact links and defaults

## Contact links (1440 FAQ footer/card)

Before (T2 code state, `ef9ded2`; output not saved at the time, derived from `app/SiteFooter.jsx`):

```
Viber: +639399845991 -> tel:+639399845991 target=null
Facebook: UPLB Makiling Botanic Gardens -> (no link, plain text)
Email: mcme.uplb@up.edu.ph -> mailto:mcme.uplb@up.edu.ph target=null
```

After (`r5.sh measure 1440 -`; the `/about` footer at 390 prints the same three):

```
[image: Makiling Botanic Gardens holiday schedul…] -> /images/faq/holiday-poster.webp target=_blank
Viber: +639399845991 -> tel:+639399845991 target=null
Facebook: UPLB Makiling Botanic Gardens -> https://web.facebook.com/makilingbotanicgardens target=_blank
Email: mcme.uplb@up.edu.ph -> mailto:mcme.uplb@up.edu.ph target=null
```

## Fresh database defaults (`mbg_fresh`, dropped afterwards)

```
       key        |                       value
------------------+---------------------------------------------------
 booking_url      |
 contact_email    | mcme.uplb@up.edu.ph
 contact_facebook | https://web.facebook.com/makilingbotanicgardens
 contact_phone    | 09399845991- Viber calls only
 location         | Makiling Botanic Garden, UPLB, Los Baños, Laguna
 office_hours     | Tue – Sun, 8:00 AM – 5:00 PM · Including Holidays
(6 rows)
```

`grep -rn response_time app lib db scripts`: no output.
Admin: `settings fields: Facebook Messenger | Email | Phone | Office hours | Location | Booking form URL`; `settings save toast: Settings saved.`
