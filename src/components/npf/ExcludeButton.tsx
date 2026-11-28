"use client";
import { useState, useTransition } from "react";
import { excludePost } from "@/app/actions/exclude";

export default function ExcludeButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);

  return (
    <button
      className="bg-red-700 disabled:opacity-50"
      disabled={pending || done}
      onClick={() => startTransition(async () => { await excludePost(id); setDone(true); })}
    >
      {done ? "excluded" : pending ? "…" : "EX"}
    </button>
  );
}
