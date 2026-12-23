import Link from "next/link";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Edith's Linkdump",
    description: "A collection of curated links."
};

export default function Linkdump() {
  return (
    <main className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-cyan-950 to-slate-950">
      <div className="w-full max-w-3xl flex flex-col py-32 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="flex max-w-lg text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Edith&apos;s Linkdump
          </h1>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            These are some curated links to things that I think you should check out! More will be added when I have the time!
          </p>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            For Stressed People
          </h2>
          <ul className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full mt-3 list-inside list-disc">
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://mynoise.net/"}
              >
                mynoise.net
              </Link>
              &nbsp;– Relaxing background noise.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://explore.org/livecams"}
              >
                explore.org
              </Link>
              &nbsp;– Live feeds of cute animals.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"http://www.pronouns.failedslacker.com/"}
              >
                pronouns.failedslacker.com
              </Link>
              &nbsp;– Try on pronouns, (good for dysphoria).
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://gradient.horse/"}
              >
                gradient.horse
              </Link>
              &nbsp;– Draw your horse and watch them run.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.neal.fun/"}
              >
                neal.fun
              </Link>
              &nbsp;– Really cool games and stuff.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://ciechanow.ski/mechanical-watch/"}
              >
                ciechanow.ski
              </Link>
              &nbsp;– Learn about mechanical watches (extremely cool).
            </li>
          </ul>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            My Friends
          </h2>
          <ul className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full mt-3 list-inside list-disc">
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://jambles.fun"}
              >
                jambles.fun
              </Link>
              &nbsp;– My brother&apos;s collection of games and tools.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://dextersig.ca"}
              >
                dextersig.ca
              </Link>
              &nbsp;– My friend Dexter&apos;s blog and curated nonsense.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://jjanzen.ca"}
              >
                jjanzen.ca
              </Link>
              &nbsp;– My friend Jane&apos;s website.
            </li>
          </ul>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Important YouTubers
          </h2>
          <ul className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full mt-3 list-inside list-disc">
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@STRANGEONS"}
              >
                STRANGE ÆONS
              </Link>
              &nbsp;– Tumblr archivist, internet happenings.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@JennyNicholson"}
              >
                Jenny Nicholson
              </Link>
              &nbsp;– Multi-hour ramblings about movies and hotels.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@superior.turbinate"}
              >
                $UPEREGO
              </Link>
              &nbsp;– Id, Ego, and Superego if they were girls.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@d-angelo."}
              >
                D&apos;Angelo
              </Link>
               &nbsp;– Commentary on celebrity nonsense.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@mossbag69"}
              >
                mossbag
              </Link>
              &nbsp;– Hollow Knight lore content.
            </li>
            <li className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
              <Link
                className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400"
                target="_blank"
                href={"https://www.youtube.com/@hbomberguy"}
              >
                hbomberguy
              </Link>
              &nbsp;– Essayist. At the bottom cause you already know him.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
