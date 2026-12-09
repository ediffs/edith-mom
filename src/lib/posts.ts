import "server-only";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { arcs, type Arc } from "./arcs";
import { getExcluded } from "./exclude-server";
import { tagSlug } from "./tag-slug";

export type Block = { type: string; [key: string]: any };
export type LayoutEntry = { type: string; [key: string]: any };

export type TrailItem = {
  post?: { id: string };
  blog?: { name: string };
  broken_blog_name?: string;
  content: Block[];
  layout: LayoutEntry[];
};

export type Post = {
  id: string;
  blog: string;
  timestamp: number;
  url: string;
  tags: string[];
  content: Block[];
  layout: LayoutEntry[];
  trail: TrailItem[];
};

export type PlacedPost = Post & { arc: string; indexInArc: number };

export const PAGE_SIZE = 15;

// - loading & indexing -

type Index = {
  all: PlacedPost[];
  byId: Map<string, PlacedPost>;
  byArc: Map<string, PlacedPost[]>;
  byTag: Map<string, PlacedPost[]>;
};

let index: Index | null = null;

const EXCLUDE_FILE = path.join(process.cwd(), "data", "exclude.json");
let excludeStamp = -1;

function excludeMtime() {
  try { return statSync(EXCLUDE_FILE).mtimeMs; } catch { return 0; }
}

function arcFor(post: Post): Arc | null {
  const t = post.timestamp * 1000;
  return (
    arcs.find(
      (a) => t >= Date.parse(a.start) && (!a.end || t < Date.parse(a.end)),
    ) ?? null
  );
}

function load(): Index {
  if (process.env.NODE_ENV === "development") {      // dev only: pick up new exclusions
    const stamp = excludeMtime();
    if (stamp !== excludeStamp) { excludeStamp = stamp; index = null; }
  }
  if (index) return index;

  const file = path.join(process.cwd(), "data", "posts.json");
  const raw: Post[] = JSON.parse(readFileSync(file, "utf8"));

  const byArc = new Map<string, PlacedPost[]>(arcs.map((a) => [a.slug, []]));
  const all: PlacedPost[] = [];
  const excluded = getExcluded();

  for (const post of raw) {
    if (excluded.has(post.id)) continue; // skip excluded
    const arc = arcFor(post);
    if (!arc) continue;
    const list = byArc.get(arc.slug)!;
    const placed = { ...post, arc: arc.slug, indexInArc: list.length };
    list.push(placed);
    all.push(placed);
  }

  const byId = new Map(all.map((p) => [p.id, p]));
  const byTag = new Map<string, PlacedPost[]>();
  for (const p of all) {
    const slugs = new Set(p.tags.map(tagSlug).filter(Boolean));
    for (const key of slugs) {
      if (!byTag.has(key)) byTag.set(key, []);
      byTag.get(key)!.push(p);
    }
  }

  index = { all, byId, byArc, byTag };
  return index;
}

// - queries -
export function getArcs() {
  const { byArc } = load();
  return arcs.map((a) => {
    const posts = byArc.get(a.slug)!;
    return {
      ...a,
      postCount: posts.length,
      pageCount: Math.max(1, Math.ceil(posts.length / PAGE_SIZE)),
      firstPostId: posts[0]?.id,
    };
  });
}

export function getArcPage(arcSlug: string, page: number) {
  const posts = load().byArc.get(arcSlug);
  if (!posts) return null;
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (page < 1 || page > pageCount) return null;

  const i = arcs.findIndex((a) => a.slug === arcSlug);
  return {
    arc: arcs[i],
    page,
    pageCount,
    posts: posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    prevArc: arcs[i - 1] ?? null,
    nextArc: arcs[i + 1] ?? null,
  };
}

export function getPost(id: string) {
  const { all, byId } = load();
  const post = byId.get(id);
  if (!post) return null;
  const i = all.indexOf(post);
  return {
    post,
    prev: all[i - 1] ?? null,
    next: all[i + 1] ?? null,
    page: Math.floor(post.indexInArc / PAGE_SIZE) + 1,   // for "back to arc" links
  };
}

export function getAllPostIds() {
  return load().all.map((p) => p.id);
}

export function getTags() {
  return [...load().byTag.entries()]
    .map(([tag, posts]) => ({ tag, count: posts.length }))
    .sort((a, b) => b.count - a.count);
}

export function getPostsByTag(tag: string) {
  return load().byTag.get(tagSlug(tag)) ?? [];
}

// validates arcs good
export function testArcs() {
  const problems: string[] = [];
  for (let i = 1; i < arcs.length; i++) {
    const prev = arcs[i - 1];
    if (!prev.end) problems.push(`arc "${prev.slug}" has no end but isn't the last arc`); // end is last arc
    else if (Date.parse(prev.end) > Date.parse(arcs[i].start))
      problems.push(`arcs "${prev.slug}" and "${arcs[i].slug}" overlap`);  // overlap
  }
  const placed = load().all.length;
  const total = JSON.parse(
    readFileSync(path.join(process.cwd(), "data", "posts.json"), "utf8"),
  ).length;
  if (placed !== total) problems.push(`${total - placed} post(s) fall outside every arc`); // posts outside of arcs
  return problems;
}
