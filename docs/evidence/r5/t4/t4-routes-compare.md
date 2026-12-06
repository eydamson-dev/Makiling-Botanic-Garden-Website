# T4 routes and admin, before / after

## Before (HEAD b3b7940)
```
├ ƒ /admin/map/stations/new
├ ƒ /admin/settings
├ ƒ /api/inquiries
├ ƒ /api/media
├ ƒ /faq
├ ƒ /map
├ ƒ /map2
└ ƒ /species


ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

---
/admin/inquiries: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin%2Finquiries
/admin/inquiries/3: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin%2Finquiries%2F3
/inquiries: 308 http://127.0.0.1:3001/faq
/dos-and-donts: 308 http://127.0.0.1:3001/faq
POST /api/inquiries: 422
GET /admin signed out: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin
```

## After
```
/admin/inquiries: 308 http://127.0.0.1:3001/admin
/admin/inquiries/3: 308 http://127.0.0.1:3001/admin
/inquiries: 308 http://127.0.0.1:3001/faq
/dos-and-donts: 308 http://127.0.0.1:3001/faq
POST /api/inquiries: 404
GET /admin signed out: 307 http://127.0.0.1:3001/admin/login?next=%2Fadmin
after sign-in: /admin
admin nav: Dashboard | Map & Plants | Contact & hours | FAQs | View site ↗
dashboard stats: Total species | Published | Hidden
settings fields: Facebook Messenger | Email | Phone | Office hours | Location | Booking form URL
/admin/inquiries lands on: /admin
settings save toast: Settings saved.
faq add toast: FAQ added.
/faq after add: 6 items, last "R5 test?"
faq delete toast: FAQ deleted.
/faq after delete: 5 items, last "Is the garden suitable for kids and seniors?"
/admin/map/plants: 9 cards, first badge admin-badge admin-badge--tag bg rgb(230, 238, 246) color rgb(42, 77, 110)
/admin/map/stations: 5 cards, first badge admin-badge admin-badge--tag bg rgb(230, 238, 246) color rgb(42, 77, 110)
```

## Greps
- `grep -rni inquir app lib proxy.js`: no output
- `grep -n inquir next.config.mjs`: lines 21, 43, 44, 45
- admin inbox class grep: no output
