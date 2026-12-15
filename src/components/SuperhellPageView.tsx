import { notFound } from "next/navigation";
import { getSuperhellPage } from "@/lib/superhell";
import { Post } from "@/components/npf/Post";
import Link from "next/link";
import Image from "next/image";

export function SuperhellPageView() {
  const data = getSuperhellPage();
  if (!data) notFound();

  return (
    <main className="py-10 flex flex-col min-h-screen items-center justify-center font-sans bg-[url('/hell.jpg')]">
      <div className="py-8 space-y-6 space-x-10">
        <Image
          width={300}
          height={300}
          className="rounded-3xl m-auto pb-10"
          src="/superhell.gif"
          alt="Muppet Superhell"
          loading="lazy"
        >
        </Image>
      <Link
          href={`/archives/`}
          className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg transition-transform bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
      >
          Escape
        </Link>
        <Link href={`/archives/${data.slug}`} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Escape To Next Arc →</Link>
      </div>
        {data.posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
