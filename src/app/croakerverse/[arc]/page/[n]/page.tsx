import { getArcs } from "@/lib/posts";
import { ArcPageView } from "@/components/ArcPageView";
import { Metadata } from "next";

type Props = {
  params: Promise<{ arc: string; n: string }>
}

export async function generateMetadata(
  { params }: Props,
): Promise<Metadata> {
  // read route params
  const { arc, n } = await params;

  const arcInfo = getArcs().find((a) => a.slug === arc);
  return {
    title: arcInfo?.title, description: arcInfo?.description,
    pagination: {
      previous: `/croakerverse/${arc}/page/${Number(n) - 1}`,
      next: `/croakerverse/${arc}/page/${Number(n) + 1}`
    }
  }
}

export function generateStaticParams() {
  return getArcs().flatMap((a) =>
    Array.from({ length: a.pageCount - 1 }, (_, i) => ({ arc: a.slug, n: String(i + 2) })),
  );
}

export default async function Page({ params }: Props) {
  const { arc, n } = await params;
  return <ArcPageView arc={arc} n={Number(n)} />;
}
