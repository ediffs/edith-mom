// every post with one tag, oldest first, across all arcs.
import Link from "next/link";
import { getPostsByTag } from "@/lib/posts";
import { Post } from "@/components/npf/Post";

export function TagView({ tag }: { tag: string }) {
  const posts = getPostsByTag(tag);

  return (
    <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-indigo-950 via-green-300 to-indigo-950">
      <div className="p-12">
        <h1 className="pt-12 text-2xl font-bold text-indigo-950">#{tag.toLowerCase()}</h1>
        <p className="mb-6 block text-sm text-indigo-950 font-bold">{posts.length} post{posts.length === 1 ? "" : "s"}</p>
        <Link
          href={`/croakerverse/`}
          className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg transition-transform bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          Home
        </Link>
      </div>

      {posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
