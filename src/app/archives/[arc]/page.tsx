// /archives/<name>: an arc if <name> is an arc slug, otherwise a tag.
// Both share this one route because Next.js allows only one dynamic folder
// per level, so [arc] and [tag] can't sit side by side under /archives.
import { notFound } from "next/navigation";
import { getArcs, getTags, getPostsByTag } from "@/lib/posts";
import { ArcPageView } from "@/components/ArcPageView";
import { TagView } from "@/components/TagView";

// URL segments can arrive percent-encoded ("not%20canon"), so decode first.
function decode(param: string) {
  try { return decodeURIComponent(param); } catch { return param; }
}

export function generateStaticParams() {
  const arcSlugs = new Set(getArcs().map((a) => a.slug));
  const tags = getTags()
    .map((t) => t.tag)
    .filter((tag) => !arcSlugs.has(tag));       // an arc wins if a tag has the same name
  return [...arcSlugs, ...tags].map((name) => ({ arc: name }));
}

export default async function Page({ params }: { params: Promise<{ arc: string }> }) {
  const name = decode((await params).arc);

  if (getArcs().some((a) => a.slug === name)) return <ArcPageView arc={name} n={1} />;
  if (getPostsByTag(name).length > 0) return <TagView tag={name} />;
  notFound();
}
