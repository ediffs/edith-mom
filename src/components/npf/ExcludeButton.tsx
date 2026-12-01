"use client";
import { useState, useTransition } from "react";
import { excludePost } from "@/app/actions/exclude";

export default function ExcludeButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);

  return (
    <button
      className="hover:cursor-pointer disabled:opacity-50 text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400 py-0.5 px-0.5 md:px-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900"
      disabled={pending || done}
      onClick={() => startTransition(async () => { await excludePost(id); setDone(true); })}
    >
      {done ? "Done!" : pending ? "..." : "Exclude"}
    </button>
  );
}
