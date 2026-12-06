import type { ReactNode } from "react";
// just the question
export function Ask({ asker, children }: { asker?: string; children: ReactNode }) {
  const name = asker ?? "anonymous";
  return (
    <div className="my-4 rounded-xl border-l-4 border-[#ff99c9] bg-[#1b1a36] p-4 shadow-inner">
      <p className="mb-2 text-sm font-bold text-[#ff99c9]">
        💌{" "}
        {asker ? (
          <a href={`https://${asker}.tumblr.com`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">
            {name}
          </a>
        ) : (
          <span className="italic">{name}</span>
        )}{" "}
        asked:
      </p>
      <div className="italic text-gray-200">{children}</div>
    </div>
  );
}
