# A1 T2 — tracking requests, before vs after

`bash node_modules/.cache/a1/a1.sh requests` (each public page in a fresh browser, no consent given).
T2 changes only Admin → Settings, so no public page changed.

## Before (`docs/evidence/a1/baseline/before-requests.md`)

```text
/ status=200 banner=no tracking=0
/about status=200 banner=no tracking=0
/map status=200 banner=no tracking=0
/species status=200 banner=no tracking=0
/faq status=200 banner=no tracking=0
/privacy status=404 banner=no tracking=0
total tracking requests: 0
```

## After (T2 code, `ga_measurement_id` = `G-TEST12345`)

```text
/ status=200 banner=no tracking=0
/about status=200 banner=no tracking=0
/map status=200 banner=no tracking=0
/species status=200 banner=no tracking=0
/faq status=200 banner=no tracking=0
/privacy status=404 banner=no tracking=0
total tracking requests: 0
```

Unchanged: zero tracking requests everywhere. `/privacy` is still 404 until T4.
