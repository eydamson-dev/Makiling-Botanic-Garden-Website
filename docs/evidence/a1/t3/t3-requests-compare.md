# A1 T3 — tracking requests, before vs after

Before: `bash node_modules/.cache/a1/a1.sh requests` on the pre-A1 code (each public page in a
fresh browser). After: the C1–C4 and C6 rows of `t3-consent.md` (`consent.mjs on` with
`ga_measurement_id` = `G-TEST12345`, `off` with it blank).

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

## After (T3 code)

```text
PASS C2a / banner=yes tracking=0
PASS C2a /about banner=yes tracking=0
PASS C2a /map banner=yes tracking=0
PASS C2a /species banner=yes tracking=0
PASS C2a /faq banner=yes tracking=0
INFO C2a /privacy not built yet
PASS C2b markup {"role":"region","label":"Cookie consent","text":"We use Google Analytics to see how visitors use this site. Privacy","linkText":"Privacy","linkHref":"/privacy","buttons":["Accept","Decline"]}
PASS C2b first Tab focuses a "Privacy"
PASS C2c buttons {"backgroundColor":"rgb(255, 255, 255)","color":"rgba(32, 46, 19, 0.87)","fontSize":"14px","fontWeight":"700","padding":"14px 28px","borderRadius":"5px"}
PASS C3 banner gone=true stored={"v":1,"choice":"declined","at":"2026-12-07T10:36:21.030Z"} tracking before reload=0 after=0 banner after reload=no
PASS C4a banner gone=true gtag=true collect=true consent#0 ["consent","default",{"ad_storage":"denied","ad_user_data":"denied","ad_personalization":"denied","analytics_storage":"granted"}] config#2
INFO C4b second page view needs the real property (AD10)
PASS C4c reload: banner=no gtag without a click=true
PASS C4d 366 days old: banner=yes tracking=0
PASS C4d version 0: banner=yes tracking=0
PASS C6 /admin banner=no tracking=0
PASS C6 /admin/settings banner=no tracking=0
PASS C1 / banner element=no tracking=0
PASS C1 /about banner element=no tracking=0
PASS C1 /map banner element=no tracking=0
PASS C1 /species banner element=no tracking=0
PASS C1 /faq banner element=no tracking=0
INFO C1 /privacy not built yet
```

Before, no page loaded anything from Google and there was no banner. After, with an ID set, the
banner shows on every public page and nothing from Google loads until **Accept** (C2a), after
**Decline** (C3), with an expired or old-version choice (C4d), or on `/admin` (C6). After Accept,
`gtag.js` loads and a `page_view` is sent, with the Consent Mode defaults pushed before `config`
(C4a); a later full load needs no click (C4c). C4b is `INFO`: the client-side page view needs the
real GA4 property (AD10). With the ID blank, no banner and no requests (C1). `/privacy` is still
404 until T4.
