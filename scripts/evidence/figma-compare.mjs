// Old | New | Figma comparison with the task's changes boxed and numbered, everything else
// dimmed, and a legend underneath (one JPEG per page, 1440-wide sources).
//
//   node scripts/evidence/figma-compare.mjs --old <url> --new <url> --config <file.json> --out <dir>
//
// Usually run through compare.sh with FIGMA_CONFIG set. The config (e.g.
// docs/evidence/r0/t5/t5-figma.json) names the task and, per page, the routes, a 1x Figma
// render (PNG or JPEG, exported with the Figma MCP; kept in <task-dir>/figma-src/), and the
// regions. A region is drawn on each panel that defines it:
//   old/new: { "sel": ".css-selector", "y0": 0, "y1": -240 }   (px from the element's top;
//            negative = from its bottom; defaults 0 and the element's height)
//   figma:   { "rect": [x, y, w, h] }                            (px in the Figma frame)
// Writes <out>/<task>-<name>-figma.jpg. Playwright: set PLAYWRIGHT_MODULE and CHROMIUM as for
// compare.mjs.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const args = process.argv.slice(2);
const opt = {};
while (args.length) opt[args.shift().slice(2)] = args.shift();
if (!opt.old || !opt.new || !opt.config || !opt.out) {
  console.error("usage: figma-compare.mjs --old <url> --new <url> --config <file.json> --out <dir>");
  process.exit(2);
}
const cfg = JSON.parse(readFileSync(opt.config, "utf8"));
const cfgDir = dirname(resolve(opt.config));

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const WIDTH = 1440;
const PANEL = 600; // px per panel in the output
const COLORS = ["#ff2e88", "#19b5fe", "#ffb000", "#7c4dff", "#00c853"];

// Full-page screenshot plus the document rects of the regions' selectors.
async function shoot(browser, url, specs) {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1000);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(/\/map/.test(new URL(url).pathname) ? 6000 : 1500);
  const rects = await page.evaluate((specs) => specs.map((s) => {
    if (!s) return null;
    const el = document.querySelector(s.sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const top = b.top + scrollY;
    const at = (v, d) => (v === undefined ? d : v < 0 ? b.height + v : v);
    const y0 = at(s.y0, 0), y1 = at(s.y1, b.height);
    return [b.left, top + y0, b.width, y1 - y0];
  }), specs);
  const png = await page.screenshot({ fullPage: true });
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.close();
  return { png, rects, w: WIDTH, h: docH };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
// Inline `code` in legend text.
const md = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

const mime = (file) => (/\.jpe?g$/i.test(file) ? "image/jpeg" : "image/png");

function panel(title, sub, shot, regions) {
  const k = PANEL / shot.w;
  const h = Math.round(shot.h * k);
  const boxes = regions.map((r, i) => (r ? { n: i + 1, x: r[0] * k, y: r[1] * k, w: r[2] * k, h: r[3] * k } : null)).filter(Boolean);
  // Dim mask: the whole panel minus every region (even-odd).
  const hole = boxes.map((b) => `M${b.x},${b.y}h${b.w}v${b.h}h${-b.w}z`).join("");
  const svg = `<svg width="${PANEL}" height="${h}" viewBox="0 0 ${PANEL} ${h}">
    <path fill-rule="evenodd" fill="rgba(40,40,40,.4)" d="M0,0h${PANEL}v${h}h-${PANEL}z${hole}"/>
    ${boxes.map((b) => `<rect x="${b.x + 2}" y="${b.y + 2}" width="${b.w - 4}" height="${b.h - 4}" fill="none"
      stroke="${COLORS[(b.n - 1) % COLORS.length]}" stroke-width="4" ${b.n > 1 ? 'stroke-dasharray="12 6"' : ""}/>`).join("")}
  </svg>`;
  const badges = boxes.map((b) => `<span class="badge" style="left:${b.x + 8}px;top:${b.y + 8}px;
    background:${COLORS[(b.n - 1) % COLORS.length]}">${b.n}</span>`).join("");
  return `<figure><figcaption><b>${esc(title)}</b> ${esc(sub)}</figcaption>
    <div class="shot" style="height:${h}px"><img src="data:${shot.mime || "image/png"};base64,${shot.png.toString("base64")}">${svg}${badges}</div>
  </figure>`;
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean) });
mkdirSync(opt.out, { recursive: true });
for (const p of cfg.pages) {
  const oldShot = await shoot(browser, opt.old + p.old, p.regions.map((r) => r.old));
  const newShot = await shoot(browser, opt.new + p.new, p.regions.map((r) => r.new));
  const figPng = readFileSync(resolve(cfgDir, p.figma));
  const page0 = await browser.newPage();
  const figH = await page0.evaluate(async (src) => {
    const i = new Image(); i.src = src; await i.decode(); return i.naturalHeight;
  }, `data:${mime(p.figma)};base64,${figPng.toString("base64")}`);
  await page0.close();
  const figShot = { png: figPng, mime: mime(p.figma), rects: p.regions.map((r) => r.figma?.rect || null), w: WIDTH, h: figH };

  const legend = p.regions.map((r, i) => `<li><span class="badge" style="background:${COLORS[i % COLORS.length]}">${i + 1}</span>
    <div><b>${md(r.title)}</b>${["old", "new", "figma"].filter((k) => r[k + "Text"]).map((k) =>
      `<p><em>${k === "figma" ? "Figma" : k === "old" ? "Old" : "New"}:</em> ${md(r[k + "Text"])}</p>`).join("")}</div></li>`).join("");
  const notes = (p.notes || []).map((n) => `<p class="note">${md(n)}</p>`).join("");

  const page = await browser.newPage({ viewport: { width: PANEL * 3 + 64, height: 600 } });
  await page.setContent(`<style>
    body{margin:0;padding:16px;background:#fff;font:18px/1.4 system-ui,sans-serif;color:#222;width:${PANEL * 3 + 32}px}
    h1{font-size:24px;margin:0 0 12px}h1 span{color:#666;font-weight:400}
    .cols{display:flex;gap:16px;align-items:flex-start}
    figure{margin:0;width:${PANEL}px}figcaption{padding:6px 2px 10px;color:#555;font-size:20px}figcaption b{color:#000;letter-spacing:.04em}
    .shot{position:relative;width:${PANEL}px;overflow:hidden;background:#eee}
    .shot img{display:block;width:100%}.shot svg{position:absolute;inset:0}
    .badge{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;
      color:#fff;font-weight:700;font-size:17px;box-shadow:0 0 0 2px #fff}
    .shot .badge{position:absolute}
    ol{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:14px}
    li{display:flex;gap:12px;align-items:flex-start}li p{margin:2px 0}li em{font-style:normal;font-weight:600;color:#555}
    code{font:15px ui-monospace,monospace;background:#f2f2f2;padding:1px 4px;border-radius:3px}
    .note{margin:12px 0 0;color:#555;font-size:16px}</style>
    <h1>${esc(cfg.task.toUpperCase())} ${esc(p.label || p.new)} <span>· ${esc(cfg.title)}</span></h1>
    <div class="cols">
      ${panel("OLD", `${p.old} @ ${cfg.oldRef}`, oldShot, oldShot.rects)}
      ${panel("NEW", `${p.new} @ ${cfg.newRef}`, newShot, newShot.rects)}
      ${panel("FIGMA", p.figmaNode, figShot, figShot.rects)}
    </div>
    <ol>${legend}</ol>${notes}
    <p class="note">Dimmed: not meant to change in this task (later milestones own it). It stays readable: check it for side effects.</p>`, { waitUntil: "load" });
  const file = join(opt.out, `${cfg.task}-${p.name}-figma.jpg`);
  await page.screenshot({ path: file, fullPage: true, type: "jpeg", quality: 85 });
  await page.close();
  console.log(file);
}
await browser.close();
