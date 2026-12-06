// C1 T4: turns the picks (node_modules/.cache/c1/picks.txt, one line per plant:
// `slug|n:what it shows|n:what it shows`) into public/images/plants/<slug>-<k>.webp and fills
// each plant's `photos` in db/content-defaults.mjs. Run after fetch-plant-photos.mjs.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { DEFAULT_PLANTS } from "../../db/content-defaults.mjs";

const CACHE = path.resolve("node_modules/.cache/c1");
const OUT = path.resolve("public/images/plants");
const FILE = path.resolve("db/content-defaults.mjs");
const slugify = (name) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const index = JSON.parse(await readFile(path.join(CACHE, "photos.json"), "utf8"));
const picks = (await readFile(path.join(CACHE, "picks.txt"), "utf8")).split("\n").filter(Boolean);
await mkdir(OUT, { recursive: true });
let source = await readFile(FILE, "utf8");
const q = (s) => JSON.stringify(s);

for (const line of picks) {
  const [slug, ...items] = line.split("|");
  const plant = DEFAULT_PLANTS.find((p) => slugify(p.common_name) === slug);
  if (!plant) throw new Error(`no plant for ${slug}`);
  const entries = [];
  for (const [k, item] of items.entries()) {
    const sep = item.indexOf(":");
    const n = Number(item.slice(0, sep));
    const alt = item.slice(sep + 1).trim();
    const c = (index[slug] || []).find((x) => x.n === n);
    if (!c) throw new Error(`${slug}: no candidate ${n}`);
    const dest = `${slug}-${k + 1}.webp`;
    execFileSync("magick", [c.file, "-auto-orient", "-resize", "1600x1600>", "-strip", "-quality", "68", "-define", "webp:method=6", path.join(OUT, dest)]);
    const licence = c.licence.replace(/^Public domain$/i, "Public domain");
    entries.push(
      `      {\n        src: ${q(`/images/plants/${dest}`)},\n        alt: ${q(`${plant.common_name}: ${alt}`)},\n        credit: ${q(`Photo: ${c.author}, ${licence}, Wikimedia Commons — ${c.pageUrl}`)},\n      },`,
    );
  }
  const start = source.indexOf(`common_name: ${q(plant.common_name)}`);
  if (start < 0) throw new Error(`${slug}: block not found`);
  const at = source.indexOf("photos: [", start);
  const end = source.indexOf("],", at) + 2;
  if (!/^photos: \[\s*\]/.test(source.slice(at, end)) && !source.slice(at, end).includes("src:")) throw new Error(slug);
  source = source.slice(0, at) + `photos: [\n${entries.join("\n")}\n    ],` + source.slice(end);
}
await writeFile(FILE, source);
console.log(`applied ${picks.length} plants`);
