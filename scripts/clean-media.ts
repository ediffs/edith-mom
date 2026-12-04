// Housekeeping for public/media:
//   1. deletes the media folder of every post listed in data/exclude.json
//   2. recompresses images above a size threshold (in place, same filename)
//
// Usage:  node scripts/clean-media.ts --dry     (only report what would happen)
//         node scripts/clean-media.ts           (do it)
// Needs sharp:  npm i -D sharp

import { existsSync, readFileSync } from "node:fs";
import { readdir, rm, stat, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MEDIA_DIR = path.join("public", "media");
const EXCLUDE_FILE = path.join("data", "exclude.json");
const MAX_BYTES = 500 * 1024;   // compress images bigger than this
const MAX_WIDTH = 1600;         // and shrink anything wider than this
const DRY = process.argv.includes("--dry");

const mb = (n: number) => (n / 1024 / 1024).toFixed(1) + " MB";

// ---- 1. delete excluded posts' folders -------------------------------------

async function deleteExcluded() {
  const ids: string[] = existsSync(EXCLUDE_FILE) ? JSON.parse(readFileSync(EXCLUDE_FILE, "utf8")) : [];
  let removed = 0;
  for (const id of ids) {
    if (!/^\d+$/.test(id)) continue;                 // post IDs are digits; never build odd paths
    const dir = path.join(MEDIA_DIR, id);
    if (!existsSync(dir)) continue;
    console.log(`${DRY ? "would delete" : "deleting"} ${dir}`);
    if (!DRY) await rm(dir, { recursive: true, force: true });
    removed++;
  }
  console.log(`${removed} excluded folder(s) ${DRY ? "found" : "deleted"}\n`);
}

// ---- 2. compress big images ------------------------------------------------

async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

async function compress() {
  if (!existsSync(MEDIA_DIR)) return;
  let count = 0, saved = 0;

  for await (const file of walk(MEDIA_DIR)) {
    const ext = path.extname(file).toLowerCase();
    // GIFs are skipped: they're usually animated and re-encoding can break them.
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

    const before = (await stat(file)).size;
    if (before <= MAX_BYTES) continue;

    if (DRY) { console.log(`would compress ${file} (${mb(before)})`); count++; continue; }

    try {
      let img = sharp(file).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
      if (ext === ".png") img = img.png({ compressionLevel: 9, effort: 8 });
      else if (ext === ".webp") img = img.webp({ quality: 80 });
      else img = img.jpeg({ quality: 80, mozjpeg: true });

      const tmp = file + ".tmp";
      await img.toFile(tmp);
      const after = (await stat(tmp)).size;

      if (after < before * 0.95) {                   // only keep it if it's meaningfully smaller
        await rename(tmp, file);
        saved += before - after;
        count++;
        console.log(`${file}: ${mb(before)} → ${mb(after)}`);
      } else {
        await rm(tmp);
      }
    } catch (err) {
      console.warn(`could not compress ${file}: ${(err as Error).message}`);
    }
  }
  console.log(`\n${count} image(s) ${DRY ? "would be compressed" : "compressed"}${DRY ? "" : `, saved ${mb(saved)}`}`);
}

await deleteExcluded();
await compress();
