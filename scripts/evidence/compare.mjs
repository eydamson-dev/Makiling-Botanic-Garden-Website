// Old-vs-new screenshot comparison (one side-by-side JPEG per page, 1440 wide).
// Usually run through scripts/evidence/compare.sh, which builds and serves both commits.
//
//   node scripts/evidence/compare.mjs --old <url> --new <url> --out <dir> --prefix <tN> \
//     <name>=<route>[,<new-route>] ...
//
// <new-route> is for a page whose path changed (e.g. faq=/inquiries,/faq).
// Writes <out>/<prefix>-<name>-compare.jpg. Playwright is not a project dependency:
// set PLAYWRIGHT_MODULE to its package path (compare.sh does) and CHROMIUM to a browser
// binary if Playwright's own browsers are not installed.
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = {};
const pages = [];
while (args.length) {
  const a = args.shift();
  if (a.startsWith("--")) opt[a.slice(2)] = args.shift();
  else pages.push(a);
}
if (!opt.old || !opt.new || !opt.out || !opt.prefix || pages.length === 0) {
  console.error("usage: compare.mjs --old <url> --new <url> --out <dir> --prefix <tN> name=/route[,/new-route] ...");
  process.exit(2);
}

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const WIDTH = 1440;

async function shoot(browser, url) {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1000);
  // Scroll through once so lazy images load, then back to the top.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(/\/map/.test(new URL(url).pathname) ? 6000 : 1500);
  const png = await page.screenshot({ fullPage: true });
  await page.close();
  return png;
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: (process.env.CHROMIUM_ARGS || "").split(" ").filter(Boolean) });
mkdirSync(opt.out, { recursive: true });
for (const spec of pages) {
  const [name, routes] = spec.split("=");
  const [oldRoute, newRoute = oldRoute] = routes.split(",");
  const [oldPng, newPng] = [await shoot(browser, opt.old + oldRoute), await shoot(browser, opt.new + newRoute)];
  // Compose in the browser: two half-width columns, each labelled.
  const col = (label, sub, png) => `<figure><figcaption><b>${label}</b> ${sub}</figcaption>
    <img src="data:image/png;base64,${png.toString("base64")}"></figure>`;
  const page = await browser.newPage({ viewport: { width: WIDTH + 16, height: 600 } });
  await page.setContent(`<style>
    body{margin:0;display:flex;gap:16px;background:#fff;font:24px system-ui,sans-serif}
    figure{margin:0;width:${WIDTH / 2}px}figcaption{padding:10px 12px;height:28px}
    figcaption b{letter-spacing:.04em}figcaption{color:#555}figcaption b{color:#000}
    img{display:block;width:100%}</style>
    ${col("OLD", oldRoute, oldPng)}${col("NEW", newRoute, newPng)}`, { waitUntil: "load" });
  const file = join(opt.out, `${opt.prefix}-${name}-compare.jpg`);
  await page.screenshot({ path: file, fullPage: true, type: "jpeg", quality: 85 });
  await page.close();
  console.log(file);
}
await browser.close();
