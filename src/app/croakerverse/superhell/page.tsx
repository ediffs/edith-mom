import { SuperhellPageView } from "@/components/SuperhellPageView";
import { getArcs } from "@/lib/posts";
import type { Metadata } from 'next';

const arc = "superhell";

export async function generateMetadata(): Promise<Metadata> {

  const arcInfo = getArcs().find((a) => a.slug === arc);
  return {
    title: arcInfo?.title, description: arcInfo?.description,
  }
}
export default function Page() {
  return <SuperhellPageView></SuperhellPageView>
}
