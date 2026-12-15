import Link from "next/link";
import Image from "next/image";

export default async function Webring() {
  let left;
  let right;
  const webring_url = "https://aidang.cc/webring/https://edith.mom";

  try {
    await fetch(webring_url)
      .then((response) => response.json())
      .then((obj) => {
        left = obj.left;
        right = obj.right;
        if (left) {
          left = left.url;
        }
        if (right) {
          right = right.url;
        }
      });
  } catch (error: Error | unknown) {
    console.log(error);
  }

  return (
    <div>
      <div className="flex items-center gap-2  bg-[#2e2a5a] rounded-xl h-max w-max shadow-md p-6">
        <Link
          href={"" + left}
          className="group py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          <svg width="22px" height="22px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-[#ff99c9] hover:stroke-cyan-400 active:stroke-cyan-400">
          <g id="SVGRepo_bgCarrier" strokeWidth="0"/>
          <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>
          <g id="SVGRepo_iconCarrier"> <path d="M13 8L9 12M9 12L13 16M9 12H21M19.4845 7C17.8699 4.58803 15.1204 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C15.1204 21 17.8699 19.412 19.4845 17" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </g>
          </svg>
        </Link>
        <h2 className="text-[#ff99c9] py-2 px-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">
          &quot;CSSA&quot; Webring
        </h2>
        <Link
          href={"" + right}
          className="transform scale-100 py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          <svg width="22px" height="22px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-[#ff99c9] hover:stroke-cyan-400 active:stroke-cyan-400">
          <g id="SVGRepo_bgCarrier" strokeWidth="0"/>
          <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>
          <g id="SVGRepo_iconCarrier"> <path d="M11 16L15 12M15 12L11 8M15 12H3M4.51555 17C6.13007 19.412 8.87958 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C8.87958 3 6.13007 4.58803 4.51555 7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/> </g>
          </svg>
        </Link>
      </div>
    </div>
  );
}
