// every post with one tag, oldest first, across all arcs.
import Link from "next/link";
import { getArcs, getPostsByTag } from "@/lib/posts";
import { Post } from "@/components/npf/Post";

export function TagView({ tag }: { tag: string }) {
  const posts = getPostsByTag(tag);
  const arcTitles = new Map(getArcs().map((a) => [a.slug, a.title]));

  return (
  <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-indigo-950 via-green-300 to-indigo-950">
      <h1 className="text-2xl font-bold text-indigo-950 pt-24">#{tag.toLowerCase()}</h1>
      <p className="mb-6 block text-sm text-indigo-950 font-bold">
        {posts.length} post{posts.length === 1 ? "" : "s"}
      </p>

      {posts.map((p) => (
        <div key={p.id}>
          <Post post={p} />
        </div>
      ))}
    </main>
  );
}
