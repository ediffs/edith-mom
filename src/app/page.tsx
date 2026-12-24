import Webring from "@/components/webring";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Edith's Site",
    description: "Personal Website & Portfolio."
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-900 via-blue-900 to-slate-900">
      <main className="w-full max-w-3xl flex flex-col py-32 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="heading text-3xl">
            About Me
          </h1>
          <p className="body-text max-w-xl">
            Hi! Welcome to my internet space. Can anybody hear me in here?
          </p>
          <p className="body-text max-w-xl">
            I&apos;m a Computer Science Honours (Co-Op) student, working through my third
            year at the University of Manitoba.
          </p>
          <p className="body-text max-w-xl">
            I&apos;m currently interested in Media Archival, Software Engineering, and CS education.
          </p>
          <p className="body-text max-w-xl">
            My other passions include video game design,
            <Link
              href="https://music.apple.com/ca/playlist/transcendental/pl.u-gxblqext5mzj2od"
              target="_blank"
              className="site-link"
            >
            &nbsp;music
            </Link>
            &nbsp;(indie rock, folk, punk), and advocating for 2SLGBTQIA+ liberation as well as
            <Link
              href="https://www.fairvote.ca/fast-facts-on-proportional-representation/"
              target="_blank"
              className="site-link"
            >
            &nbsp;electoral reform
            </Link>
            &nbsp;in Canada.
          </p>
          <p className="body-text max-w-md"></p>
          <h2 className="heading text-2xl">
            A few &quot;fun&quot; facts about me:
          </h2>
          <ul className="panel body-text list-inside md:list-disc max-w-2xl w-full">
            <li>
              I have been called
              <Link
                href="/"
                className="site-link"
              >
                &nbsp;Edith.
              </Link>
              &nbsp;(she/her).
            </li>
            <li>I am (occasionally) a
              <Link
                href="https://ediffs.itch.io/"
                target="_blank"
                className="site-link"
              >
              &nbsp;video game developer.
              </Link>
            </li>
            <li>
              I am involved in many club and departmental happenings on campus.
            </li>
            <li>
              You want to know more than that? What, you a cop?
            </li>
          </ul>
          <h2 className="heading text-2xl">
            Links:
          </h2>
          <div className="flex items-center gap-2 flex-col sm:flex-row">
            <div className="panel flex items-center gap-2">
              {" "}
              <Link
                href="mailto:contact@emarsh.ca"
                target="_blank"
                className="site-link site-button"
              >
                Email
              </Link>
              <Link
                href="https://github.com/ediffs"
                target="_blank"
                className="site-link site-button"
              >
                Github
              </Link>
              <Link
                href="https://linkedin.com/in/edith-hohner"
                target="_blank"
                className="site-link site-button"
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
