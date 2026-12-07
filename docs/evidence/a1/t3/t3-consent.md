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
PASS C8a 1440: .explore-zoom centre hits div.explore-zoom
PASS C8b 1440: .explore-legend centre hits span.explore-legend__label
PASS C8c 1440: scrolled to the end, footer bottom 813 <= banner top 813 + 1
PASS C8a 390: .explore-zoom centre hits div.explore-zoom
PASS C8b 390: .explore-legend centre hits li.explore-legend__item
PASS C8c 390: scrolled to the end, footer bottom 717 <= banner top 717 + 1
summary (on): 21 PASS, 0 FAIL, 2 INFO
PASS shot docs/evidence/a1/t3/t3-banner-home-1440.png banner=yes
footer height /: 480
PASS shot docs/evidence/a1/t3/t3-banner-home-390.png banner=yes
PASS shot docs/evidence/a1/t3/t3-banner-map-1440.png banner=yes
PASS shot docs/evidence/a1/t3/t3-banner-map-390.png banner=yes
summary (shots): 4 PASS, 0 FAIL, 0 INFO
PASS C1 / banner element=no tracking=0
PASS C1 /about banner element=no tracking=0
PASS C1 /map banner element=no tracking=0
PASS C1 /species banner element=no tracking=0
PASS C1 /faq banner element=no tracking=0
INFO C1 /privacy not built yet
INFO C7c /privacy not built yet
summary (off): 5 PASS, 0 FAIL, 2 INFO
