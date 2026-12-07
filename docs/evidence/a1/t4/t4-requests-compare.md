# A1 T4 — `/privacy`, before vs after

Before: T3's `/privacy` rows (`docs/evidence/a1/t3/t3-consent.md`, `t3-requests-compare.md`), when
the page was a 404. After: the C7 rows of `t4-consent.md` (`consent.mjs on` with
`ga_measurement_id` = `G-TEST12345`, `off` with it blank) and `a1.sh requests` on the T4 code.

## Before (T3 code)

```text
/privacy status=404 banner=no tracking=0
INFO C2a /privacy not built yet
INFO C1 /privacy not built yet
INFO C7c /privacy not built yet
```

## After (T4 code)

`consent.mjs on`:

```text
PASS C2a /privacy banner=yes tracking=0
PASS C7a Cookie settings: banner=yes focused=true "You chose Accept."=true (_ga cookies before: _ga_TEST12345,_ga)
PASS C7b after Decline + reload: _ga cookies=none stored={"v":1,"choice":"declined","at":"2026-12-07T10:50:15.128Z"} tracking after reload=0
```

`consent.mjs off 480`:

```text
PASS C1 /privacy banner element=no tracking=0
PASS C7c /privacy Cookie settings button=no off-mode text=true
PASS C7c footer height /: 480 (T3: 480)
```

`a1.sh requests`:

```text
/ status=200 banner=yes tracking=0
/about status=200 banner=yes tracking=0
/map status=200 banner=yes tracking=0
/species status=200 banner=yes tracking=0
/faq status=200 banner=yes tracking=0
/privacy status=200 banner=yes tracking=0
total tracking requests: 0
```

## Reading

`/privacy` now serves (200), shows the banner like every other public page, and loads nothing
before a choice. gtag set real `_ga` cookies on `127.0.0.1`, so C7a needed no stand-in cookies.
Cookie settings reopens and focuses the banner ("You chose Accept."); Decline deletes both `_ga*`
cookies, stores `declined`, reloads, and nothing loads after. With the ID blank, the page has no
Cookie settings button and says analytics is off. The footer is still 480px tall at 1440: the
" · Privacy" link sits on the © line. Privacy shots: no horizontal page scroll at 1440 or 390; at
390 the cookie table scrolls sideways inside its own box.
