import Link from "next/link";
import { arcs } from "@/lib/arcs";

export default function Archives() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-purple-400 to-slate-950">
      <main className="w-full max-w-3xl py-10 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <Link
            href={`/`}
            className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
          >Escape The Muppet Hole</Link>
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
            Croakerverse Archives
          </h1>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            The Croakerverse consists of a chain of Tumblr blogs, revolving around user
            <Link
              href="https://www.tumblr.com/the-muppet-joker/"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;the-muppet-joker
            </Link>
            . The tale that has sprung from these blogs is a fascinating case study for an increasingly prevalent medium of storytelling—online performance art.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            The Croakerverse is difficult to read linearly, given the multi-blog nature of the story, as well as Tumblr&apos;s horrible search function. While some
            <Link
              href="https://youtu.be/lYtY8q8gj40?si=zs1ykQV_Hg2lzsW9"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;videos
            </Link>
            &nbsp;have tried to streamline certain arcs, the full madness of the Muppet Joker has never been contained in one place.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            My goal for this project is to build an archival which provides the full narrative experience of the Croakerverse, while removing the fluff, and providing readers the story in its most digestible fashion.
          </p>
          <p className="text-lg leading-8 p-2 outline-[#ff99c9] outline-2 rounded-xl text-[#f4ecd6] dark:text-[#f4ecd6]">
            Content Warnings: NSFW Language, Gore, Blood, Sexual Content, Misogyny. These pages were curated for internet archival and storytelling purposes, and were created to demonstrate my interest in Internet Archaeology. I do not necessarily endorse any of the views expressed in this story, it is purely fictional.
          </p>
          <h2 className="text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">Index</h2>

          {arcs.map((arc) => (
            <div key={arc.slug} className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
              <h3 className="text-xl font-semibold text-[#f4ecd6] dark:text-[#f4ecd6]">
                <Link
                  href={`/archives/${arc.slug}`}
                  className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
                >
                  {arc.title}
                </Link>
              </h3>
              <p className="text-sm text-[#f4ecd6] dark:text-[#f4ecd6] mt-1">{arc.description}</p>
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
          {/*<h1 className="text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
            The Process
          </h1>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            As someone who was introduced to The Croakerverse during the Jessica arc, one of the trickiest parts of this whole process was figuring out which blogs to include.
            One of the great joys of this medium is the little stories that spring off of the main blog. People create OCs and naturally integrate them into the story, and I wanted to include that, to an extent.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            There is no objective &quot;best&quot; way to tell this story, and to think so is hubris.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            So, it was a little trickier than I anticipated, but is it not the ethos of The Croaker to stick to the bit?
          </p>
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
            Dive Deeper
          </h1>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            Here are some resources if you are interested in diving deeper into The Croakerverse:
          </p>
          <ul>
            <li>HELLP</li>
          </ul>*/}
        </div>
      </main>
    </div>
  );
}
