import type { Block } from "@/lib/posts";

type Answer = { client_id: string; answer_text: string };

export function Poll({ block }: { block: Block }) {
  const answers: Answer[] = block.answers ?? [];
  const results: Record<string, number> | undefined = block.results;
  const total = results ? Object.values(results).reduce((a, b) => a + b, 0) : 0;
  const top = results ? Math.max(0, ...Object.values(results)) : 0;

  return (
    <div className="my-4 rounded-xl border border-[#4a4590] bg-[#1b1a36] p-4">
      <p className="mb-1 text-m font-bold tracking-wider text-[#ff99c9]">
        📊 Poll{block.settings?.multiple_choice ? " · multiple choice" : ""}
      </p>
      <p className="mb-3 text-lg font-bold">{block.question}</p>

      <ul className="space-y-2">
        {answers.map((a) => {
          const votes = results?.[a.client_id] ?? 0;
          const pct = total ? Math.round((votes / total) * 100) : 0;
          const winner = results && votes === top && top > 0;
          return (
            <li key={a.client_id} className="relative overflow-hidden rounded-lg bg-[#2e2a5a]">
              {results && (
                <div
                  className={`absolute inset-y-0 left-0 ${winner ? "bg-[#ff99c9]/40" : "bg-[#4a4590]/60"}`}
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex justify-between gap-4 px-3 py-2">
                <span className={winner ? "font-bold" : ""}>{a.answer_text}</span>
                {results && <span className="tabular-nums text-gray-300">{pct}%</span>}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-sm text-gray-400">
        {results ? `${total.toLocaleString()} vote${total === 1 ? "" : "s"} · final results` : "Results not archived"}
      </p>
    </div>
  );
}
