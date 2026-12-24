import { notFound } from "next/navigation";
import { getArcs, getTags, getPostsByTag } from "@/lib/posts";
import { ArcPageView } from "@/components/ArcPageView";
import { TagView } from "@/components/TagView";
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ arc: string }>
}

export async function generateMetadata(
  { params }: Props,
): Promise<Metadata> {
  // read route params
  const name = decode((await params).arc);

  const arcInfo = getArcs().find((a) => a.slug === name);
  if (arcInfo) return {
    title: arcInfo.title,
    description: arcInfo.description,
    pagination: {
      next: `/croakerverse/${name}/page/${2}`
    }
  }

  // otherwise;
  return { title: "Tag - #".concat(name)}
}

// url segments can arrive percent-encoded
function decode(param: string) {
  try { return decodeURIComponent(param); } catch { return param; }
}

export function generateStaticParams() {
  const arcSlugs = new Set(getArcs().map((a) => a.slug));
  const tags = getTags()
    .map((t) => t.tag)
    .filter((tag) => !arcSlugs.has(tag)); // an arc wins if a tag has the same name
  return [...arcSlugs, ...tags].map((name) => ({ arc: name }));
}

export default async function Page({ params }: Props ) {
  const name = decode((await params).arc);

  if (getArcs().some((a) => a.slug === name)) return <ArcPageView arc={name} n={1} />;
  if (getPostsByTag(name).length > 0) return <TagView tag={name} />;
  notFound();
}
