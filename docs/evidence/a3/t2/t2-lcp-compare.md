# A3 T2 — check 9: LCP before vs after Accept

Method: local production build of `61e4915` (`a1.sh serve`, 127.0.0.1:3001), 2026-12-08; Playwright
Chromium, 1440×900, a new context (cold cache) per run, 3 runs per page and state; CDP
`Network.emulateNetworkConditions` latency 150 ms, down 204800 B/s, up 86400 B/s;
`Emulation.setCPUThrottlingRate` 4; `goto` until `load`, then 5 s, no input; LCP = the last
`largest-contentful-paint` entry. States: **off** = ID blank (no analytics), **banner** = ID
`G-TN5F4R95YQ`, no choice stored, **accepted** = ID set, `mbg_consent` accepted (gtag loads). Raw
output: `t2-lcp-off.txt`, `t2-lcp-banner.txt`, `t2-lcp-accepted.txt`.

| Page | Off (median; runs) | Banner (median; runs) | Accepted (median; runs) | Limit (off × 1.10 + 100) | LCP element (off / accepted) | Result |
|---|---|---|---|---|---|---|
| `/` | 1284; 1296, 1284, 1284 | 1096; 1096, 1056, 1100 | 1096; 1108, 1096, 1084 | 1512 | `img.landing-hero__title-img` / `img.landing-hero__title-img` | PASS |
| `/map` | 5196; 5248, 5196, 5192 | 5348; 5348, 5172, 5352 | 5632; 5648, 5608, 5632 | 5816 | `img.explore-stage__poster` / `img.explore-stage__poster` | PASS |

Values in ms. Rule (A3 plan D.3): banner median ≤ limit and accepted median ≤ limit.
