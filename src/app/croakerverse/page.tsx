import Link from "next/link";
import { arcs } from "@/lib/arcs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Croakerverse Archives",
    description: "Archive of all Muppet Joker arcs."
};

export default function Croakerverse() {
  return (
    <main className="flex min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-purple-400 to-slate-950">
      <div className="w-full max-w-3xl py-10 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <h1 className="pt-20 text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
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
            My goal for this project is to build an archival which provides the full narrative experience of The Croakerverse, while removing the fluff, and providing readers the story in its most digestible fashion.
          </p>
          <p className="text-lg leading-8 p-2 outline-[#ff99c9] outline-2 rounded-xl text-[#f4ecd6] dark:text-[#f4ecd6]">
            Content Warnings: NSFW Language, Gore, Blood, Sexual Content, Misogyny. These pages were curated for internet archival and storytelling purposes, and were created to demonstrate my interest in Internet Archaeology. I do not necessarily endorse any of the views expressed in this story, it is purely fictional.
          </p>
          <h2 className="text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">Index</h2>

          {arcs.map((arc) => (
            <div key={arc.slug} className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
              <h3 className="text-xl font-semibold text-[#f4ecd6] dark:text-[#f4ecd6]">
                <Link
                  href={`/croakerverse/${arc.slug}`}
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
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
            The Process
          </h1>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            As someone who was introduced to The Croakerverse relatively recently, one of the trickiest parts of this whole process was figuring out which blogs to include.
            One of the great joys of this medium is the little stories that spring off the main blog. People create OCs and integrate them into the story, and I included that where I could!
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            This is not the &quot;complete&quot; version of The Croakerverse&apos;s narrative. These blogs are too massive to chronical in a coherent fashion.
            I kept the blogs that were most interesting to me, and that might be completely different to the blogs others enjoyed. If there&apos;s a character or series of posts you want me to include, send me an email and I&apos;d be happy to hear you out.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            Another hurdle was the temporary nature of Tumblr blogs. The character <Link
              href="https://www.tumblr.com/alexandria-thornton"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Alexandria Thornton
            </Link>
            &mdash;who plays a major role in the Monastery arc&mdash;was banned by Tumblr in an ongoing campaign by their staff to erase transgender people from the site.
            <Link
              href="https://www.tumblr.com/lifedoesntdiscriminate"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Milton
            </Link>
            &apos;s blog was either taken down or deleted, for a reason we don&apos;t yet know. We definitively can&apos;t afford to let corporations like Tumblr be the sole arbiter of who lives, who dies, and who tells your story.
          </p>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            I don&apos;t have the time to archive every single Croakerverse-adjacent blog, and you might not either, so it&apos;s important that we cherish this story and community while it lasts.
            A few Croakerverse blogs I enjoyed but didn&apos;t know how to include in my archival were
            <Link
              href="https://www.tumblr.com/n0ctur4v4mp1r4"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Sybil
            </Link>
            ,
            <Link
              href="https://www.tumblr.com/statleragainstposers"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Statler
            </Link>
            ,
            <Link
              href="https://www.tumblr.com/my-blue-birdie"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Birdie
            </Link>
            ,
            <Link
              href="https://www.tumblr.com/scarlet-worms"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Scarlet
            </Link>
            ,
            <Link
              href="https://www.tumblr.com/paperthin-carapace"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Mal
            </Link>
            , and of course,
            <Link
              href="https://youtu.be/4_pBJ6i71Bk"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400 active:text-cyan-400"
            > Bethany Rage
            </Link>
            &nbsp;(RIP).
          </p>
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6]">
            Dive Deeper
          </h1>
          <p className="text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            Here are some more resources if you are interested in diving deeper into The Croakerverse.
          </p>
          <div className="flex items-center gap-2 flex-col sm:flex-row">
            <div className="flex items-center gap-2 bg-[#2e2a5a] rounded-xl p-6 shadow-md">
              {" "}
              <Link
                href="mailto:croaker@emarsh.ca"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                Archival Email
              </Link>
              <Link
                href="https://www.zeffy.com/en-CA/ticketing/the-dashcon-2-vods"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                Dashcon 2 Vods
              </Link>
            </div>
            <div className="flex items-center gap-2 bg-[#2e2a5a] rounded-xl p-6 shadow-md">
              <Link
                href="https://croakerverse.miraheze.org/wiki"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                Croakerverse Wiki
              </Link>
              <Link
                href="https://knowyourmeme.com/sensitive/memes/the-muppet-joker"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                KYM Summary
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
