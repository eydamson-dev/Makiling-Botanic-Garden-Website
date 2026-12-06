# C1 T5 — audit

C1 changes content and seed code only; no page or component changed, so the figma-fidelity audit
is not run (plan, *Header*). Check:

```
$ git diff 6dbb69a --stat -- app/
$ git diff 6dbb69a -- app/ | wc -l
0
```

Empty: nothing under `app/` differs from `6dbb69a` (the milestone start). `npm run build`
passes on the T4 tree. Screenshots: `t5-modal-1440.jpg` (Jade Vine pop-up with photo, credits under
References), `t5-card-1440.jpg` (map hover card of place 8 with the featured plant photo).
