// Makes small WebP copies of every photo in public/images, so pages never load a full-size original.
// Runs by itself before `npm run dev` and `npm run build`. Add photos to public/images as usual.
import { mkdir, readdir, stat } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../public/images");
const OUT = join(ROOT, "sized");
const SKIP = ["sized", "clients", "schools", "logos", "company_logos", "map"]; // logos and maps, already small
const WIDTHS = [160, 480, 800, 1280, 1920]; // keep in step with src/data/photo.ts
const WIDE = 3200; // extra copy for the wide page openers

async function* photos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP.includes(relative(ROOT, p))) yield* photos(p); }
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p;
  }
}

let made = 0;
async function convert(file) {
  const base = join(OUT, relative(ROOT, file));
  const { mtimeMs } = await stat(file);
  const { width, height } = await sharp(file).metadata();
  await mkdir(dirname(base), { recursive: true });
  for (const w of width / height > 2.5 ? [...WIDTHS, WIDE] : WIDTHS) {
    const out = `${base}-${w}.webp`;
    if ((await stat(out).catch(() => null))?.mtimeMs > mtimeMs) continue;
    // rotate() applies the camera's orientation tag, which WebP copies would otherwise lose.
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    made++;
  }
}

const files = [];
for await (const f of photos(ROOT)) files.push(f);
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => { while (files.length) await convert(files.pop()); }));
console.log(`photos: ${made} new copies`);
