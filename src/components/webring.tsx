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
          target="_blank"
          className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          <Image
            src="/left.svg"
            alt="arrow pointing left"
            width={22}
            height={22}
          ></Image>
        </Link>
        <h2 className="text-[#ff99c9] py-2 px-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">
          &quot;CSSA&quot; Webring
        </h2>
        <Link
          href={"" + right}
          target="_blank"
          className="transform scale-100 active:text-cyan-400 hover:text-cyan-400 text-[#ff99c9] py-2 px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
        >
          <Image
            src="/right.svg"
            alt="arrow pointing right"
            width={22}
            height={22}
          ></Image>
        </Link>
      </div>
    </div>
  );
}
