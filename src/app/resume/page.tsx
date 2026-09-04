"use client";
import dynamic from 'next/dynamic';

const Viewer = dynamic(() => import('@/components/pdfViewer'), {
  ssr: false,
});

export default function Resume() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-linear-to-r from-slate-950 via-cyan-950 to-slate-950">
      <main className="w-full max-w-3xl flex flex-col py-32 px-6 sm:px-12 bg-[#232143]">
        <div className="flex flex-col items-center gap-6 sm:items-start sm:text-left">
          <h1 className="flex max-w-lg text-3xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Resume
          </h1>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            Originally this page was a copy-paste web formatted version of my resume, but it became too much effort to maintain two resumes at once.
            I&apos;d also like to provide something more unique than CTRL-C + CTRL-V on my very own special beautiful custom website.
          </p>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            The following is a summary of the key experiences from my resume, and why they were important to me.
            If you don&apos;t care about that, that&apos;s okay! My full resume is at the bottom.
          </p>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Key Experiences
          </h2>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Teaching Assistant
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Work Experience</p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ My role as a Teaching Assistant taught me about the experience of teaching a university course &amp;
               how frustrating it can be to watch students repeat mistakes.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ I realized that you can&apos;t force students to learn if they aren&apos;t willing to try,
              &amp; it helped me empathize with instructors who have that same attitude about education.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ Genuinely, if you are a university student and have never been a TA, consider applying.
              I can&apos;t describe how fun and rewarding it is to watch a group of students grow throughout a term.
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Director of Advocacy
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Extracurricular Activity</p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ To give some background, I&apos;ve previously spent time advocating for 2SLGBTQIA+ liberation as well as
              proportional representation in the Canadian voting system, which included meeting with MPs.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ I always speak passionately about the issues that are important to me.
              I&apos;ve been described as &quot;loud and outspoken&quot; and
              &quot;really annoying&quot; and &quot;please stop talking&quot;.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ This role feels like a way to use my previous experience as a community-oriented advocate
              and apply it to a field I&apos;m extremely passionate about.
              I&apos;m excited to launch new initiatives &amp; see what this academic year will bring!
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Portfolio Website
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Project</p>
            <p className="text-[#f4ecd6] mt-3">
              * You&apos;re on the site right now! This is so meta!
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * This site has been a real blank canvas for me, which is hopefully apparent by the design.
              I wanted the site to scream &quot;Edith&quot; to anyone who knows me.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * It&apos;s so rewarding to have an idea and then realize it through this site.
              I often find that my dumb ideas (e.g. fish slider) are far easier to implement than I&apos;d have expected.
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Bilingualism
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Skill</p>
            <p className="text-[#f4ecd6] mt-3">
              * In Canadian postsecondary education, bilingualism is a skill that is often brushed off as only being valuable within the context of working for the government.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * I disagree with this notion, I find that being bilingual completely flips your understanding of language and communication.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * Having to learn to orally communicate in a new language is a slightly humiliating process which builds empathy and deepens your understanding of language as a whole.
              Seriously, you should try it!
            </p>
          </div>
          <h2 className="flex max-w-lg text-2xl font-semibold leading-10 tracking-tight text-[#f4ecd6] dark:text-[#f4ecd6] justify-center">
            Full Resume
          </h2>
          <Viewer fileUrl="Hohner-Edith-Resume.pdf" />
        </div>
      </main>
    </div>
  );
}
