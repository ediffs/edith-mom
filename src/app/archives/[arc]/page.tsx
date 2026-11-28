import { getArcs } from "@/lib/posts";
import { ArcPageView } from "@/components/ArcPageView";

export function generateStaticParams() {
  return getArcs().map((a) => ({ arc: a.slug }));
}

export default async function Page({ params }: { params: Promise<{ arc: string }> }) {
  const { arc } = await params;
  return <ArcPageView arc={arc} n={1} />;
}
