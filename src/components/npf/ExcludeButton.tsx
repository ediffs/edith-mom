"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExcludeButton({ id }: { id: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function onClick() {
    setState("busy");
    try {
      const res = await fetch(`http://127.0.0.1:3001/exclude/${id}`, { method: "POST" });
      if (!res.ok) throw new Error();
      setState("done");
      router.refresh();         // reload the page's posts without the excluded one
    } catch {
      setState("error");         // usually: the exclude server isn't running
    }
  }

  return (
    <button
      className="hover:cursor-pointer disabled:opacity-50 text-[#ff99c9] active:text-cyan-400 hover:text-cyan-400 py-0.5 px-0.5 md:px-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900" disabled={state === "busy" || state === "done"} onClick={onClick}>
      {state === "done" ? "excluded" : state === "error" ? "failed: is exclude-server running?" : "Exclude"}
    </button>
  );
}
