import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

// blogs include:
// kermit and their main enemies
// all of the emos
// the monastery and alexandria's circle
const BLOGS = [
  "the-muppet-joker", "mydarlingathena", "minuseyes",
  "lifedoesntdiscriminate", "sarasometimes", "chronicallychthonic",
  "localbloodmage", "errrrorsans404", "marsha-landlord",
  "descimatedcroakernightmares", "statleragainstposers", "gordon-gordiacea",
  "humannematomorpha", "scarlet-worms", "alexandria-thornton",
  "brotherkit", "fungus-of-death", "n0ctur4v4mp1r4",
  "paperthin-carapace"
];
// blogs not currently included:
// birdie's circle
// bethany rage and any associates
// the landlords
// and any other miscellanious blogs

const API_KEY = process.env.TUMBLR_API_KEY;
if (!API_KEY) throw new Error("unset api key");

const POSTS_FILE = path.join("data", "posts.json");
const MEDIA_DIR = path.join("public", "media");
const MEDIA_URL = "/media";
const PAGE_SIZE = 20; // API maximum
const DELAY_MS = 300;

// ids excluded manually
const EXCLUDE_FILE = path.join("data", "exclude.json");
const EXCLUDE_IDS = new Set<string>(
  existsSync(EXCLUDE_FILE) ? JSON.parse(readFileSync(EXCLUDE_FILE, "utf8")) : [],
);

function keep(raw: any): boolean {
  return !EXCLUDE_IDS.has(raw.id_string);
}

// - typedefs -
type Block = { type: string;[key: string]: any };

type StoredPost = {
  id: string;
  blog: string;
  timestamp: number;
  url: string;
  tags: string[];
  content: Block[]; // content blocks
  layout: any[]; // rows, read more
  trail: any[]; // reblog trail, each item with its own content blocks
};

// - helpers -
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function exists(p: string) {
  try { await access(p); return true; } catch { return false; }
}

async function loadPosts(): Promise<StoredPost[]> {
  if (!(await exists(POSTS_FILE))) return [];
  return JSON.parse(await readFile(POSTS_FILE, "utf8"));
}

async function fetchPage(blog: string, before?: number): Promise<any[]> {
  const params = new URLSearchParams({
    api_key: API_KEY!,
    npf: "true",
    limit: String(PAGE_SIZE),
  });
  if (before !== undefined) params.set("before", String(before));
  const url = `https://api.tumblr.com/v2/blog/${blog}/posts?${params}`;

  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.status === 429 && attempt <= 5) {
      const wait = Number(res.headers.get("retry-after")) || 60 * attempt;
      console.warn(`  rate limited, waiting ${wait}s`);
      await sleep(wait * 1000);
      continue;
    }
    if (!res.ok) throw new Error(`${blog}: HTTP ${res.status} ${await res.text()}`);
    const json = await res.json();
    return json.response.posts ?? [];
  }
}

function normalize(p: any): StoredPost {
  return {
    id: p.id_string,
    blog: p.blog_name,
    timestamp: p.timestamp,
    url: p.post_url,
    tags: p.tags ?? [],
    content: p.content ?? [],
    layout: p.layout ?? [],
    trail: p.trail ?? [],
  };
}

// - media mirroring -
function isTumblrMedia(url: string) {
  try { return new URL(url).hostname.endsWith(".tumblr.com"); } catch { return false; }
}

async function download(url: string, postId: string): Promise<string> {
  const ext = path.extname(new URL(url).pathname) || ".bin";
  const name = createHash("sha1").update(url).digest("hex").slice(0, 16) + ext;
  const dir = path.join(MEDIA_DIR, postId);
  const dest = path.join(dir, name);

  if (!(await exists(dest))) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dir, { recursive: true });
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  }
  return `${MEDIA_URL}/${postId}/${name}`;
}

// downloads a media object and rewrites its url; keeps the original url on failure.
async function mirror(media: any, postId: string) {
  if (!media?.url || !isTumblrMedia(media.url)) return;
  try {
    media.original_url = media.url;
    media.url = await download(media.url, postId);
  } catch (err) {
    console.warn(`  could not mirror ${media.url}: ${(err as Error).message}`);
  }
}

async function mirrorBlocks(blocks: Block[], postId: string) {
  for (const b of blocks) {
    if (b.type === "image" && Array.isArray(b.media) && b.media.length) {
      // NPF gives several renditions; keep only the largest.
      const largest = b.media.reduce((a: any, m: any) => ((m.width ?? 0) > (a.width ?? 0) ? m : a));
      await mirror(largest, postId);
      b.media = [largest];
    }
    if ((b.type === "video" || b.type === "audio") && b.media) {
      await mirror(b.media, postId);   // only Tumblr-hosted files; YouTube etc. are left as embeds
    }
    if (Array.isArray(b.poster) && b.poster.length) {
      await mirror(b.poster[0], postId);
      b.poster = [b.poster[0]];
    }
  }
}

async function mirrorPost(post: StoredPost) {
  await mirrorBlocks(post.content, post.id);
  for (const item of post.trail) await mirrorBlocks(item.content ?? [], post.id);
}

function pollHasEnded(poll: Block): boolean {
  const started = poll.timestamp ?? (poll.created_at ? Date.parse(poll.created_at) / 1000 : 0);
  const length = poll.settings?.expire_after ?? 7 * 24 * 60 * 60;   // Tumblr default: 7 days
  return started > 0 && started + length < Date.now() / 1000;
}

async function addPollResults(post: StoredPost) {
  // Polls can be in the post itself or in a reblogged post in its trail;
  // results are looked up under whichever post originally had the poll.
  const sources = [
    { blog: post.blog, id: post.id, blocks: post.content },
    ...post.trail.map((t: any) => ({ blog: t.blog?.name, id: t.post?.id, blocks: t.content ?? [] })),
  ];

  for (const { blog, id, blocks } of sources) {
    if (!blog || !id) continue;
    for (const poll of blocks) {
      if (poll.type !== "poll" || poll.results_checked || !pollHasEnded(poll)) continue;

      const url = `https://api.tumblr.com/v2/polls/${blog}/${id}/${poll.client_id}/results?api_key=${API_KEY}`;
      try {
        const res = await fetch(url);
        if (res.ok) {
          const json = await res.json();
          if (json.response?.results) poll.results = json.response.results;
          poll.results_checked = true;          // only mark done on success
        } else {
          console.warn(`  poll results for ${blog}/${id}: HTTP ${res.status}`);
          if (res.status === 404) poll.results_checked = true;   // post or poll is gone
        }
      } catch (err) {
        console.warn(`  poll results for ${blog}/${id}: ${(err as Error).message}`);
      }
      await sleep(DELAY_MS);
    }
  }
}

// - ingest -
async function ingestBlog(blog: string, known: Map<string, StoredPost>) {
  const lastSeen = Math.max(
    0,
    ...[...known.values()].filter((p) => p.blog === blog || blog.startsWith(p.blog)).map((p) => p.timestamp),
  );
  console.log(`${blog}: ${lastSeen ? `fetching posts since ${new Date(lastSeen * 1000).toISOString()}` : "full fetch"}`);

  let before: number | undefined;
  let added = 0;
  let pageNum = 0;
  const seenThisRun = new Set<string>();

  while (true) {
    const page = await fetchPage(blog, before);
    pageNum++;

    // keep anything at or after lastSeen
    const unseen = page.filter((p) => !seenThisRun.has(p.id_string));
    for (const p of unseen) seenThisRun.add(p.id_string);
    if (unseen.length === 0) break;

    for (const raw of unseen) {
      if (raw.timestamp < lastSeen || known.has(raw.id_string) || !keep(raw)) continue;
      const post = normalize(raw);
      await mirrorPost(post);
      known.set(post.id, post);
      added++;
      console.log("added post " + post.id);
    }
    const regular = unseen.filter((p) => !p.is_pinned);
    if (regular.length === 0) break;
    const oldest = Math.min(...regular.map((p) => p.timestamp));

    if (oldest < lastSeen) break;

    if (before !== undefined && oldest + 1 >= before) {
      console.warn(`  ${blog}: pagination stopped moving at page ${pageNum}, stopping`);
      break;
    }

    before = oldest + 1;
    if (pageNum % 10 === 0) console.log(`  ${blog}: page ${pageNum}, ${added} new so far`);

    await sleep(DELAY_MS);
  }

  console.log(`${blog}: ${added} new post(s)`);
}

async function savePosts(known: Map<string, StoredPost>) {
  // one merged timeline across all blogs: oldest first, id as tie-breaker.
  const all = [...known.values()].sort(
    (a, b) => a.timestamp - b.timestamp || (BigInt(a.id) < BigInt(b.id) ? -1 : 1),
  );

  await mkdir(path.dirname(POSTS_FILE), { recursive: true });
  await writeFile(POSTS_FILE, JSON.stringify(all, null, 2) + "\n");
  console.log(`wrote ${all.length} posts to ${POSTS_FILE}`);
}

async function main() {
  const known = new Map((await loadPosts()).map((p) => [p.id, p]));
  // remove unwanted
  for (const [id, p] of known) if (!keep({ id_string: id, tags: p.tags, trail: p.trail })) known.delete(id);

  const failed: string[] = [];

  for (const blog of BLOGS) {
    const before = new Set(known.keys());
    try {
      await ingestBlog(blog, known);
    } catch (err) {
      console.error(`${blog}: FAILED: ${(err as Error).message}`);
      failed.push(blog);
      // drop this blog's partial results
      for (const id of known.keys()) if (!before.has(id)) known.delete(id);
    }
    // save after every blog so a crash never loses finished work
    await savePosts(known);
  }

  if (failed.length) {
    console.error(`\nfailed blogs: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
