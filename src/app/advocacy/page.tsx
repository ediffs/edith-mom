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
            I am currently the Director of Advocacy for the
            <Link
              href="https://umanitobacssa.ca/"
              target="_blank"
              className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9]"
            >
            &nbsp;CSSA!
            </Link>
          </p>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Advocacy Updates
          </h2>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Update #1
            </h3>
            <p className="text-sm text-gray-300 mt-1">September 2nd, 2026</p>
            <p className="text-[#f4ecd6] mt-3">
              ∗
              Applications for the
              <Link
              href="https://forms.cloud.microsoft/r/zTTZQCwf4k"
              target="_blank"
              className="text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400"
            > 2026-2027 Advocacy Committee&nbsp;
              </Link>
              are now open!
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ Myself along with other CSSA executives are working on integrating the
              <Link
              href="https://umanitoba.ca/science/computer-science/help-centre"
              target="_blank"
              className="text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400"
            > CS Help Centre
              </Link> into the
              <Link
              href="https://discord.umanitobacssa.ca/"
              target="_blank"
              className="text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400"
            > UManitoba CS Discord.
              </Link>
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ The above involves creating an agreement between the CSSA and the CS Help Centre, as there is currently no precedent for CS faculty joining the server.
            </p>
          </div>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Purpose
          </h2>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            One of my goals this academic year is to increase
            transparency for the Advocacy role. I will be updating
            this page as frequently as possible across my term to give this role the transparency it requires.
          </p>
          <div className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            The purpose of the Advocacy role as I see it is primarily to ensure Computer Science students are adequately represented within the club and in their academic pursuits,
            and secondarily to function as a liasion between the CSSA and the CS Department.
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

// Update #2
// <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
//   <h3 className="text-xl font-semibold text-[#f4ecd6]">
//     Update #2
//   </h3>
//   <p className="text-sm text-gray-300 mt-1">September 16th, 2026</p>
//   <p className="text-[#f4ecd6] mt-3">
//     ∗ In progress...
//   </p>
// </div>
