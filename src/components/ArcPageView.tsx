import Link from "next/link";
import { notFound } from "next/navigation";
import { getArcPage } from "@/lib/posts";
import { Post } from "@/components/npf/Post";
import PageProgress from "./PageProgress";

export function ArcPageView({ arc, n }: { arc: string; n: number }) {
  const data = getArcPage(arc, n);
  if (!data) notFound();

  const pageHref = (p: number) => (p === 1 ? `/croakerverse/${arc}` : `/croakerverse/${arc}/page/${p}`);

  // reused at top and bottom
  const pager = (
    <>
      {data.page > 1 && (
        <Link href={pageHref(data.page - 1)} className="site-link site-button">← Prev</Link>
      )}
      {data.page < data.pageCount ? (
        <Link href={pageHref(data.page + 1)} className="site-link site-button">Next →</Link>
      ) : data.nextArc ? (
        <Link href={`/croakerverse/${data.nextArc.slug}`} className="site-link site-button">Next Arc →</Link>
      ) : null}
    </>
  );

  return (
    <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-indigo-950 via-green-300 to-indigo-950">
      <div className="w-full max-w-3xl px-6 py-8 space-y-6 space-x-10 text-center">
        <h1 className="pt-12 text-2xl font-bold text-indigo-950 text-balance">{data.arc.title}</h1>
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        <Link
          href={`/croakerverse/`}
          className="site-link site-button text-sm md:text-lg px-3 md:px-4 transition-transform"
        >
          Home
        </Link>
        {pager}
      </div>
      {data.posts.map((p) => <Post key={p.id} post={p} />)}
      <div className="w-full max-w-3xl px-6 py-8 space-y-6 space-x-10 text-center">
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        {pager}
      </div>
    </main>
  );
}
