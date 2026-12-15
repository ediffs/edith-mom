import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { type Post, type Block, type TrailItem } from "./posts";
import { getExcluded } from "./exclude-server";
import { superhellNext } from "./arcs";

const FILE = path.join(process.cwd(), "data", "superhell.json");

// convert to html block
const toBlocks = (content: unknown): Block[] =>
  Array.isArray(content) ? content : typeof content === "string" && content ? [{ type: "html", html: content }] : [];

function shape(raw: any): Post {
  let trail: TrailItem[] = (raw.trail ?? []).map((t: any) => ({ ...t, content: toBlocks(t.content), layout: t.layout ?? [] }));
  let content: Block[] = toBlocks(raw.content);
  let layout: any[] = raw.layout ?? [];

  // get content from last trail item (actual text of the post)
  const last = trail[trail.length - 1] as any;
  if (content.length === 0 && last?.is_current_item) {
    content = last.content;
    layout = last.layout ?? [];
    trail = trail.slice(0, -1);
  }
  return { ...raw, content, layout, trail, tags: raw.tags ?? [] }; //
}

let cache: Post[] | null = null;

function load(): Post[] {
  if (cache && process.env.NODE_ENV !== "development") return cache; // exclude
  if (!existsSync(FILE)) return (cache = []);
  const excluded = getExcluded();
  cache = (JSON.parse(readFileSync(FILE, "utf8")) as any[]).filter((p) => !excluded.has(p.id)).map(shape);
  return cache;
}

export function getSuperhellPage() {
  const all = load();
  return { page: 1, pageCount: 1, total: all.length, posts: all, slug: superhellNext() };
}
