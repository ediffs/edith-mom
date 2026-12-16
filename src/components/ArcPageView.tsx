import Link from "next/link";
import { notFound } from "next/navigation";
import { getArcPage } from "@/lib/posts";
import { Post } from "@/components/npf/Post";
import PageProgress from "./PageProgress";

export function ArcPageView({ arc, n }: { arc: string; n: number }) {
  const data = getArcPage(arc, n);
  if (!data) notFound();

  const pageHref = (p: number) => (p === 1 ? `/archives/${arc}` : `/archives/${arc}/page/${p}`);

  return (
    <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-indigo-950 via-green-300 to-indigo-950">
      <div className="py-8 space-y-6 space-x-10">
        <h1 className="pt-12 text-2xl font-bold text-indigo-950">{data.arc.title}</h1>
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        <Link
          href={`/archives/`}
          className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg transition-transform bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          Home
        </Link>
        {data.page > 1 && <Link href={pageHref(data.page - 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">← Prev</Link>}
        {data.page < data.pageCount ? (
          <Link href={pageHref(data.page + 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next →</Link>
        ) : data.nextArc ? (
          <Link href={`/archives/${data.nextArc.slug}`} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next Arc: {data.nextArc.title} →</Link>
        ) : null}
      </div>
      {data.posts.map((p) => <Post key={p.id} post={p} />)}
      <div className="py-8 space-y-6 space-x-10">
        <PageProgress currPage={data.page} finalPage={data.pageCount}></PageProgress>
        {data.page > 1 && <Link href={pageHref(data.page - 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">← Prev</Link>}
        {data.page < data.pageCount ? (
          <Link href={pageHref(data.page + 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next →</Link>
        ) : data.nextArc ? (
          <Link href={`/archives/${data.nextArc.slug}`} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next Arc: {data.nextArc.title} →</Link>
        ) : null}
      </div>
    </main>
  );
}
