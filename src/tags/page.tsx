import { getTags } from "@/lib/posts";
import { TagPageView } from "@/components/TagPageView";

export function generateStaticParams() {
  return getTags().map((a) => ({ tag: a.tag, count: a.count }));
}

export default async function Page({ params }: { params: Promise<{ tag: string, count: number }> }) {
  const { tag, count } = await params;
  return <TagPageView tag={tag} n={count} />;
}
