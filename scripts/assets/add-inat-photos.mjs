// C1 follow-up: fills the photos of plants with no free Wikimedia Commons photo from iNaturalist
// research-grade observations (CC0, CC BY, CC BY-SA photos only). Usage:
//   node scripts/assets/add-inat-photos.mjs <dir with the downloaded large.jpg files> 
// The picks are listed below; the files are <name>.jpg in <dir>.
import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const dir = path.resolve(process.argv[2]);
const FILE = path.resolve("db/content-defaults.mjs");
const PICKS = [
  { plant: "Philippine Tree Fern", slug: "philippine-tree-fern", photos: [
    { file: "fern1", obs: 324499312, user: "bencostamagna", licence: "CC BY 4.0", alt: "a tree fern beside a road, with a wide crown of fronds" },
    { file: "fern4", obs: 72426097, user: "jeanpaulboerekamps", licence: "CC0", alt: "a tree fern in the forest understorey" },
  ] },
  { plant: "Apitong", slug: "apitong", photos: [
    { file: "ap1", obs: 74020673, user: "amkamal12", licence: "CC BY 4.0", alt: "a fallen pink flower held in the hand" },
    { file: "ap2", obs: 347467916, user: "pjeganathan", licence: "CC BY 4.0", alt: "a winged fruit on the ground" },
  ] },
];
const q = JSON.stringify;
let source = await readFile(FILE, "utf8");
for (const { plant, slug, photos } of PICKS) {
  const entries = photos.map((p, k) => {
    const dest = `${slug}-${k + 1}.webp`;
    execFileSync("magick", [path.join(dir, `${p.file}.jpg`), "-auto-orient", "-resize", "1600x1600>", "-strip", "-quality", "68", "-define", "webp:method=6", path.resolve("public/images/plants", dest)]);
    return `      {\n        src: ${q(`/images/plants/${dest}`)},\n        alt: ${q(`${plant}: ${p.alt}`)},\n        credit: ${q(`Photo: ${p.user} (iNaturalist), ${p.licence} — https://www.inaturalist.org/observations/${p.obs}`)},\n      },`;
  });
  const start = source.indexOf(`common_name: ${q(plant)}`);
  const at = source.indexOf("photos: [", start);
  const end = source.indexOf("],", at) + 2;
  if (!/^photos: \[\s*\]/.test(source.slice(at, end))) throw new Error(`${plant} already has photos`);
  source = source.slice(0, at) + `photos: [\n${entries.join("\n")}\n    ],` + source.slice(end);
}
await writeFile(FILE, source);
console.log("done");
