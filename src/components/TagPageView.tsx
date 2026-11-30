import Link from "next/link";
import { notFound } from "next/navigation";
import { getTags, getPostsByTag } from "@/lib/posts";
import { Post } from "@/components/npf/Post";

export function TagPageView({ tag, n }: { tag: string; n: number }) {
  const data = getPostsByTag(tag);
  if (!data) notFound();

  const pageHref = (p: number) => (p === 1 ? `/archives/${tag}` : `/archives/${tag}/page/${p}`);

  return (
    <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-indigo-950 via-green-300 to-indigo-950">
      <h1>{tag}</h1>
      <p>Page {data.page} of {data.pageCount}</p>
      {data.posts.map((p) => <Post key={p.id} post={p} />)}
      <div className="py-12 space-x-10">
        {data.page > 1 && <Link href={pageHref(data.page - 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">← Previous</Link>}
        {data.page < data.pageCount ? (
          <Link href={pageHref(data.page + 1)} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next →</Link>
        ) : data.nextArc ? (
          <Link href={`/archives/${data.nextArc.slug}`} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next Arc: {data.nextArc.title} →</Link>
        ) : null}
      </div>
    </main>
  );
}
