import Webring from "@/components/webring";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-900 via-blue-900 to-slate-900">
      <main className="w-full max-w-3xl flex flex-col py-32 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="flex max-w-lg text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            About Me
          </h1>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            Hi! My name is Edith (she/her) and I&apos;m a Computer Science
            Honours (Co-Op) student with a minor in Mathematics, working through my third
            year at the University of Manitoba.
          </p>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            I&apos;m currently interested in Software Development, Human-Computer
            Interaction, as well as discovering ways to make post-secondary CS education more accessible and efficient.
          </p>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            My other passions include video game design,
            <Link
              href="https://music.apple.com/ca/playlist/transcendental/pl.u-gxblqext5mzj2od"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;music
            </Link>
            &nbsp;(indie rock, folk, punk), and advocating for 2SLGBTQIA+ liberation as well as
            <Link
              href="https://www.fairvote.ca/fast-facts-on-proportional-representation/"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;electoral reform
            </Link>
            &nbsp;in Canada.
          </p>
          <p className="max-w-md text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]"></p>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            A few fun facts about me:
          </h2>
          <ul className="list-inside md:list-disc max-w-2xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6] bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <li>I have worked (and am continuing to work) as a TA for Introductory Computer Science II
              <Link
                href="https://umanitoba.ca/science/sites/science/files/2023-08/COMP-1020.pdf"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
              >
              &nbsp;(COMP 1020)
              </Link>
              &nbsp;&amp; Software Development I
              <Link
                href="https://umanitoba.ca/science/sites/science/files/2025-08/comp-2450.pdf"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
              >
              &nbsp;(COMP 2450).
              </Link>
              </li>
            <li>I am currently the
              <Link
                href="https://umanitobacssa.ca/"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
              >
              &nbsp;CSSA&apos;s
              </Link>
              &nbsp;Director of Advocacy, following my previous role as Director of Lounge Affairs.</li>
            <li>I am (occasionally) a
              <Link
                href="https://ediffs.itch.io/"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
              >
              &nbsp;video game developer.
              </Link>
            </li>
            <li>
              I am one of very few people below the age of sixty named
              <Link
                href="https://en.wikipedia.org/wiki/Edith"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
              >
                &nbsp;Edith.
              </Link>
            </li>
          </ul>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Links:
          </h2>
          <div className="flex items-center gap-2 flex-col sm:flex-row">
            <div className="flex items-center gap-2 bg-[#2e2a5a] rounded-xl p-6 shadow-md">
              {" "}
              <Link
                href="mailto:contact@edith.mom"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                Email
              </Link>
              <Link
                href="https://github.com/ediffs"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                Github
              </Link>
              <Link
                href="https://linkedin.com/in/edith-hohner"
                target="_blank"
                className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
              >
                LinkedIn
              </Link>
            </div>
            <Webring></Webring>
          </div>
        </div>
      </main>
    </div>
  );
}
