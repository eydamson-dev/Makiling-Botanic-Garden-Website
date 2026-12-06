# R3 T3 — CurvedTitle and unused Landing images removed

## Before

```text
$ git grep -n -E "CurvedTitle|curved-title|garden-map|plant-band\.jpg" -- app lib scripts
app/CurvedTitle.jsx:3:export default function CurvedTitle({
app/CurvedTitle.jsx:16:    <Tag id={id} className={`curved-title ${className}`.trim()}>
app/CurvedTitle.jsx:18:        className="curved-title__svg"
app/CurvedTitle.jsx:25:        <text className="curved-title__text" fontSize={fontSize}>
app/globals.css:101:/* Heading on an SVG path (app/CurvedTitle.jsx). */
app/globals.css:102:.curved-title {
app/globals.css:108:.curved-title__svg {
app/globals.css:115:.curved-title__text {
```

## After

```text
$ git grep -n -E "CurvedTitle|curved-title|garden-map|plant-band\.jpg" -- app lib scripts
(no matches)
```

No layout change: `measure 1440` still passes every row and the other pages keep their heights.
