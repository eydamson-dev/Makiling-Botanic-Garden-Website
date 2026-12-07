// C1 T4 (docs/redesign/C1-content-seed.md, Appendix D): finds free-licence photo candidates on
// Wikimedia Commons for every placed default plant and downloads 1600-px copies to
// node_modules/.cache/c1/photos/<slug>/, with their credits in node_modules/.cache/c1/photos.json.
// Usage: node scripts/assets/fetch-plant-photos.mjs [slug …]   (no slugs = every plant)
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { DEFAULT_PLANTS } from "../../db/content-defaults.mjs";

const UA = "mbg-content-seed/1.0";
const API = "https://commons.wikimedia.org/w/api.php";
const CACHE = path.resolve("node_modules/.cache/c1");
const LICENCE = /^(CC0|Public domain|CC BY(-SA)? \d)/i;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const slugify = (name) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const strip = (html = "") =>
  html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();

async function get(url, tries = 1) {
  await wait(2000);
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
  if (res.status === 429) {
    const delay = Math.min(Number(res.headers.get("retry-after")) || 30, 120);
    console.error(`429 ${url.slice(0, 110)}`);
    if (tries <= 1) throw new Error("rate limited, skipped");
    await wait(delay * 1000);
    return get(url, tries - 1);
  }
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

async function candidates(scientific) {
  const params = new URLSearchParams({
    action: "query", format: "json", generator: "search", gsrnamespace: "6",
    gsrsearch: `${scientific} filetype:bitmap`, gsrlimit: "12", prop: "imageinfo",
    iiprop: "url|extmetadata|size|mime", iiurlwidth: "1920",
  });
  const json = await (await get(`${API}?${params}`)).json();
  const pages = Object.values(json.query?.pages || {}).sort((a, b) => a.index - b.index);
  const out = [];
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    const licence = info.extmetadata?.LicenseShortName?.value || "";
    if (!LICENCE.test(licence)) continue;
    if (info.width < 1000 || !["image/jpeg", "image/png"].includes(info.mime)) continue;
    out.push({
      title: page.title,
      pageUrl: info.descriptionurl,
      thumb: info.thumburl || info.url,
      author: strip(info.extmetadata?.Artist?.value) || "Unknown author",
      licence,
    });
  }
  return out;
}

const only = new Set(process.argv.slice(2));
let index = {};
try { index = JSON.parse(await readFile(path.join(CACHE, "photos.json"), "utf8")); } catch {}
const plants = DEFAULT_PLANTS.filter((p) => p.place && p.scientific_name);
for (const plant of plants) {
  const slug = slugify(plant.common_name);
  if (only.size && !only.has(slug)) continue;
  const dir = path.join(CACHE, "photos", slug);
  await mkdir(dir, { recursive: true });
  let list = [];
  try { list = await candidates(plant.scientific_name); } catch (e) { console.error(slug, e.message); }
  index[slug] = [];
  for (const [i, c] of list.slice(0, 6).entries()) {
    const file = path.join(dir, `${i + 1}.jpg`);
    try {
      await writeFile(file, Buffer.from(await (await get(c.thumb)).arrayBuffer()));
      index[slug].push({ slug, n: i + 1, file, pageUrl: c.pageUrl, author: c.author, licence: c.licence });
    } catch (e) { console.error(slug, c.title, e.message); }
  }
  console.log(slug, index[slug].length);
  await writeFile(path.join(CACHE, "photos.json"), JSON.stringify(index, null, 1));
}
