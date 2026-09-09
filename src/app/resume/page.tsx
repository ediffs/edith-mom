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
            Originally this page was a copy-paste web formatted version of my resume,
            but it became too much effort to maintain two resumes at once!
          </p>
          <p className="max-w-xl text-lg leading-10 text-[#f4ecd6] dark:text-[#f4ecd6]">
            As an alternative, the following is a summary of the key learning experiences from my resume, with
            my full resume at the bottom.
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
              ∗ My role as a Teaching Assistant taught me about the experience of teaching a university course
              &amp; the struggle of getting students to learn.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ I learned that it&apos;s okay not to have the answer,
              &amp; that confidently giving a wrong answer can be detrimental to learning,
              when you could redirect the student instead.
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Director of Advocacy
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Extracurricular Activity</p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ To give some background, I&apos;ve spent some time advocating for
              proportional representation in the Canadian voting system, which includes meeting with MPs.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              ∗ This role is a way to use my previous experience as a community-oriented advocate
              and apply it to a field I&apos;m passionate about. I&apos;m excited for what the year will bring!
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Portfolio Website
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Project</p>
            <p className="text-[#f4ecd6] mt-3">
              * This website is my main artistic outlet when I&apos;m not creating video games.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * It&apos;s very rewarding to have a silly idea and then realize it through this site,
              &amp; it showed me how web design can be a way to express my creativity!
            </p>
          </div>
          <div className="bg-[#2e2a5a] rounded-xl p-6 shadow-md w-full">
            <h3 className="text-xl font-semibold text-[#f4ecd6]">
              Bilingualism
            </h3>
            <p className="text-sm text-gray-300 mt-1">Key Skill</p>
            <p className="text-[#f4ecd6] mt-3">
              * In Canada, bilingualism is a skill that is often brushed off as only being valuable within a government context.
            </p>
            <p className="text-[#f4ecd6] mt-3">
              * I disagree with this notion, learning to orally communicate in a new language was a
              process which deepened my understanding of communication as a whole.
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
