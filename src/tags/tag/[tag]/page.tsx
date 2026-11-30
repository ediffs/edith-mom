import { getArcs } from "@/lib/posts";
import { TagPageView } from "@/components/TagPageView";

export function generateStaticParams() {
  return getArcs().flatMap((a) =>
    Array.from({ length: a.pageCount - 1 }, (_, i) => ({ arc: a.slug, n: String(i + 2) })),
  );
}

export default async function Page({ params }: { params: Promise<{ arc: string; n: string }> }) {
  const { tag, n } = await params;
  return <TagPageView tag={tag} n={Number(n)} />;
}
