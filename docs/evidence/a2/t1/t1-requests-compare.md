# A2 T1 — tracking requests, before and after

`bash node_modules/.cache/a1/a1.sh requests` (each public page in a fresh browser, no stored
consent, `ga_measurement_id` = `G-TEST12345`, test database `a1-pg`).

## Before (`40732c8`, A1's `/privacy` page)

```text
/ status=200 banner=yes tracking=0
/about status=200 banner=yes tracking=0
/map status=200 banner=yes tracking=0
/species status=200 banner=yes tracking=0
/faq status=200 banner=yes tracking=0
/privacy status=200 banner=yes tracking=0
total tracking requests: 0
```

## After (T1: privacy dialog, Cookie settings pill, `/privacy` → 308 `/`)

`requests.mjs` no longer lists `/privacy` (A2 Appendix D.1); `privacy.mjs` P1 checks the redirect.

```text
/ status=200 banner=yes tracking=0
/about status=200 banner=yes tracking=0
/map status=200 banner=yes tracking=0
/species status=200 banner=yes tracking=0
/faq status=200 banner=yes tracking=0
total tracking requests: 0
```

```text
PASS P1 /privacy status=308 location=/
```

Still no tracking request before Accept on any page. Opening the privacy dialog sends none either
(P2, P3 in `t1-privacy.md`).
