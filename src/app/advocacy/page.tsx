"use client";
import Link from "next/link";

export default function Advocacy() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-purple-400 to-slate-950">
      <main className="w-full max-w-3xl flex flex-col py-32 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="flex max-w-lg text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Director of Advocacy
          </h1>
          <p className="max-w-md text-lg leading-8 text-[#f4ecd6] dark:text-[#f4ecd6]">
            I am currently the Director of Advocacy for the CSSA!
          </p>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            One of my initiatives from when I was campaigning was to increase
            transparency when it comes to the Advocacy role. I will be updating
            this page periodically throughout the year to track my own progress
            and to give this role the transparency it requires.
          </p>
          <div className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            The 2026-2027 advocacy committee will be formed in August 2026. If
            you are interested in joining, please keep an eye out for an
            announcement in the
            <Link
              href="https://discord.umanitobacssa.ca/"
              target="_blank"
              className="text-[#ff99c9] hover:text-cyan-400"
            >
              &nbsp;UofM Computer Science Discord.
            </Link>
          </div>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Campaign Promises
          </h2>
          <ul className="list-inside md:list-disc max-w-2xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            <li>
              Be an active voice for all students when communicating to the CS
              department.
            </li>
            <li>
              Launch frequent, small initiatives to ensure students are being
              advocated for.
            </li>
            <li>
              Pick a diverse committee so that all students are
              well-represented.
            </li>
            <li>
              Run surveys for the student body to track our advocacy throughout
              my term.{" "}
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
