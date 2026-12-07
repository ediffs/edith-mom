// Removes posts (and their uploaded media) for blogs that are no longer listed in ingest.ts.
//
//   node scripts/clean-media.ts            dry run: only reports what would be removed
//   node scripts/clean-media.ts --apply    deletes the media from R2 and removes the posts
//
// Needs MEDIA_BASE_URL (and R2_BUCKET if it isn't "archive-media"), and `npx wrangler login`.
// Safe to re-run: posts whose media couldn't be deleted are kept, so the next run retries them.

import { readFileSync, writeFileSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const POSTS_FILE = "data/posts.json";
const INGEST_FILE = "scripts/ingest.ts";
const R2_BUCKET = process.env.R2_BUCKET ?? "archive-media";
const MEDIA_BASE_URL = (process.env.MEDIA_BASE_URL ?? "").replace(/\/+$/, "");
const JOBS = Number(process.env.JOBS ?? 6);                 // deletions running at once
const APPLY = process.argv.includes("--apply");
const FORCE = process.argv.includes("--force");

if (!MEDIA_BASE_URL) throw new Error("unset MEDIA_BASE_URL");

// ---- which blogs are still wanted: read the BLOGS list straight from ingest.ts ----

const norm = (b: string) =>
  b.toLowerCase().replace(/^https?:\/\//, "").replace(/\.tumblr\.com\/?$/, "").replace(/\/+$/, "");

const block = readFileSync(INGEST_FILE, "utf8").match(/const BLOGS\s*=\s*\[([\s\S]*?)\]\s*;/);
if (!block) throw new Error(`couldn't find the BLOGS list in ${INGEST_FILE}`);
const wanted = new Set(
  [...block[1].replace(/\/\/.*$/gm, "").matchAll(/"([^"]+)"|'([^']+)'/g)].map((m) => norm(m[1] ?? m[2])),
);
if (wanted.size === 0) throw new Error("BLOGS list looks empty; refusing to continue");

// ---- load posts and split into keep / remove ----

const text = readFileSync(POSTS_FILE, "utf8");
const pretty = text.startsWith("[\n");                       // keep the file's existing formatting
const posts: any[] = JSON.parse(text);

// every media url we uploaded appears as a string starting with MEDIA_BASE_URL
function mediaKeys(value: unknown, out = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    if (value.startsWith(MEDIA_BASE_URL + "/")) out.add(value.slice(MEDIA_BASE_URL.length + 1));
  } else if (Array.isArray(value)) {
    for (const v of value) mediaKeys(v, out);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) mediaKeys(v, out);
  }
  return out;
}

const keep = posts.filter((p) => wanted.has(norm(p.blog)));
const remove = posts.filter((p) => !wanted.has(norm(p.blog)));

// never delete a file that a post we're keeping still uses
const stillUsed = new Set<string>();
for (const p of keep) mediaKeys(p, stillUsed);

const perPost = new Map<string, string[]>();
for (const p of remove) perPost.set(p.id, [...mediaKeys(p)].filter((k) => !stillUsed.has(k)));
const keysToDelete = [...new Set([...perPost.values()].flat())];

// ---- report ----

const byBlog = new Map<string, number>();
for (const p of remove) byBlog.set(p.blog, (byBlog.get(p.blog) ?? 0) + 1);

console.log(`${posts.length} posts stored, ${wanted.size} blogs wanted.`);
console.log(`Would remove ${remove.length} posts and delete ${keysToDelete.length} media files from R2 (bucket "${R2_BUCKET}").`);
for (const [blog, n] of [...byBlog].sort((a, b) => b[1] - a[1])) console.log(`  ${blog}: ${n} posts`);

if (!APPLY) {
  console.log("\nDry run: nothing changed. Run again with --apply to do it.");
  process.exit(0);
}
if (remove.length === 0) process.exit(0);

// guard against a broken BLOGS list wiping the archive
if (remove.length > posts.length / 2 && !FORCE) {
  console.error(`\nThat would remove more than half of all posts. If that is really what you want, add --force.`);
  process.exit(1);
}

// ---- delete media, JOBS at a time ----

async function deleteKey(key: string): Promise<boolean> {
  for (let attempt = 1; ; attempt++) {
    try {
      await run("npx", ["wrangler", "r2", "object", "delete", `${R2_BUCKET}/${key}`, "--remote"], {
        maxBuffer: 10 * 1024 * 1024,
      });
      return true;
    } catch (err) {
      if (attempt >= 3) {
        const e = err as any;
        const detail = String(e.stderr || e.stdout || e.message).trim().split("\n").slice(-3).join(" | ");
        console.warn(`  could not delete ${key}: ${detail}`);
        return false;
      }
      await sleep(2000 * attempt);
    }
  }
}

const failed = new Set<string>();
let next = 0, done = 0;
async function worker() {
  while (next < keysToDelete.length) {
    const key = keysToDelete[next++];
    if (!(await deleteKey(key))) failed.add(key);
    if (++done % 100 === 0) console.log(`  deleted ${done}/${keysToDelete.length}`);
  }
}
await Promise.all(Array.from({ length: JOBS }, worker));

// ---- save: posts with a failed deletion stay, so a re-run retries them ----

const stuck = remove.filter((p) => perPost.get(p.id)!.some((k) => failed.has(k)));
const result = [...keep, ...stuck].sort((a, b) => posts.indexOf(a) - posts.indexOf(b));
writeFileSync(POSTS_FILE, (pretty ? JSON.stringify(result, null, 2) : JSON.stringify(result)) + "\n");

console.log(`\nRemoved ${remove.length - stuck.length} posts, deleted ${keysToDelete.length - failed.size} media files.`);
if (stuck.length) {
  console.log(`${stuck.length} post(s) kept because some media couldn't be deleted. Run the script again.`);
  process.exitCode = 1;
}
