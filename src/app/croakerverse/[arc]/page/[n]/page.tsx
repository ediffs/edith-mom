import { getArcs } from "@/lib/posts";
import { ArcPageView } from "@/components/ArcPageView";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Croakerverse Archives",
    description: "Archive of all Muppet Joker arcs."
};

export function generateStaticParams() {
  return getArcs().flatMap((a) =>
    Array.from({ length: a.pageCount - 1 }, (_, i) => ({ arc: a.slug, n: String(i + 2) })),
  );
}

export default async function Page({ params }: { params: Promise<{ arc: string; n: string }> }) {
  const { arc, n } = await params;
  return <ArcPageView arc={arc} n={Number(n)} />;
}
