PASS P1 /privacy status=308 location=/
PASS P2 dialog {"open":true,"title":"Privacy","mailto":true,"google":true,"npc":true} tracking=0
PASS P3 after Escape: dialog open=false focus=button.consent-banner__link banner=yes tracking=0
PASS P4 banner before=no pill={"text":"Cookie settings","w":120.2,"h":34,"left":16,"bottom":16} after click: banner=yes "You chose Decline."=true
PASS P5 before reload "You chose Accept."=true (_ga cookies: _ga_TEST12345,_ga); after Decline + reload: _ga cookies=none stored={"v":1,"choice":"declined","at":"2026-12-07T15:49:29.159Z"} tracking after reload=0 pill=yes
PASS P6 / 1440: pill [16,850 120×34], under it: none
PASS P6 /about 1440: pill [16,850 120×34], under it: none
PASS P6 /map 1440: pill [16,850 120×34], under it: none
PASS P6 /species 1440: pill [16,850 120×34], under it: none
PASS P6 /faq 1440: pill [16,850 120×34], under it: none
PASS P6 / 390: pill [16,794 120×34], under it: none
PASS P6 /about 390: pill [16,794 120×34], under it: none
PASS P6 /map 390: pill [16,794 120×34], under it: none
PASS P6 /species 390: pill [16,794 120×34], under it: none
PASS P6 /faq 390: pill [16,794 120×34], under it: none
summary (on): 15 PASS, 0 FAIL, 0 INFO
PASS shot docs/evidence/a2/t1/t1-dialog-1440.png dialog open=true
PASS shot docs/evidence/a2/t1/t1-dialog-390.png dialog open=true
PASS shot docs/evidence/a2/t1/t1-pill-home-1440.png pill=yes
PASS shot docs/evidence/a2/t1/t1-pill-home-390.png pill=yes
PASS shot docs/evidence/a2/t1/t1-pill-map-1440.png pill=yes
PASS shot docs/evidence/a2/t1/t1-pill-map-390.png pill=yes
summary (shots): 6 PASS, 0 FAIL, 0 INFO
PASS P7 / {"banner":0,"pill":0,"dialog":0} tracking=0
PASS P7 /faq {"banner":0,"pill":0,"dialog":0} tracking=0
PASS P1 /privacy status=308 location=/
summary (off): 3 PASS, 0 FAIL, 0 INFO
