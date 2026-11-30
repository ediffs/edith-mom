import Link from "next/link";
import { arcs } from "@/lib/arcs";

export default function Archives() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-purple-400 to-slate-950">
      <main className="w-full max-w-3xl py-32 px-6 sm:px-12 bg-[#232143] text-[#f4ecd6]">
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight">
            Croakerverse Archives
          </h1>
          <p className="text-lg leading-8">
            The Croakerverse is a chain of blogs, revolving around the Tumblr account
            <Link
              href="https://www.tumblr.com/the-muppet-joker/"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;the-muppet-joker
            </Link>
            . I believe the tale that has sprung from these blogs to be one of the greatest ever told in internet history.
          </p>
          <p className="text-lg leading-8">
            Despite its evident greatness, it is also difficult to read linearly, given the multi-blog nature of the story, as well as Tumblr&apos;s horrible search function. While some
            <Link
              href="https://youtu.be/lYtY8q8gj40?si=zs1ykQV_Hg2lzsW9"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;videos
            </Link>
            &nbsp;have tried to streamline certain arcs, the madness of the Muppet Joker has never truly been contained in one place.
          </p>
          <p className="text-lg leading-8">
            My goal for this project is to build an archival which provides the full narrative experience of the Croakerverse, while removing the fluff, and providing readers the story in the most digestible fashion.
          </p>
          <h2 className="text-2xl font-semibold leading-10 tracking-tight">Index</h2>

          {arcs.map((arc) => (
            <div key={arc.slug} className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
              <h3 className="text-xl font-semibold">
                <Link
                  href={`/archives/${arc.slug}`}
                  className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
                >
                  {arc.title}
                </Link>
              </h3>
              <p className="text-sm text-gray-300 mt-1">{arc.description}</p>
              {arc.resource != null ? (
                <Link
                  href={arc.resource.link}
                  target="_blank"
                  className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
                > {arc.resource.name}
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
