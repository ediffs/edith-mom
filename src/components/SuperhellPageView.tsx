import { notFound } from "next/navigation";
import { getSuperhellPage } from "@/lib/superhell";
import { Post } from "@/components/npf/Post";
import Link from "next/link";
import Image from "next/image";
import PageProgress from "./PageProgress";

export function SuperhellPageView() {
  const data = getSuperhellPage();
  if (!data) notFound();

  return (
    <main className="py-10 flex flex-col min-h-screen items-center justify-center font-sans bg-[url('https://64.media.tumblr.com/cc354241c5e816bae80e1020bf7f0c4e/6a3d170f01bbf5d3-53/s250x400/d7126dce4fa3b32171cea0c7ebbaa1e1fb98dda0.jpg')]">
      <div className="py-8 space-y-6 space-x-10">
        <Image
          width={400}
          height={400}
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
          Home
        </Link>
        <Link href={`/archives/${data.nextArc.slug}`} className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">Next Arc: {data.nextArc.title} →</Link>
      </div>
        {data.posts.map((p) => <Post key={p.id} post={p} />)}
    </main>
  );
}
