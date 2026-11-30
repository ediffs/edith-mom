export default function PageProgress({ currPage, finalPage }: { currPage: number; finalPage: number }) {
  return (
    <div className="w-full">
      <label htmlFor="page-progress" className="mb-1 block text-sm text-indigo-950 font-bold">
        Page {currPage} of {finalPage}
      </label>
      <progress
        id="page-progress"
        value={currPage}
        max={finalPage}
        className="
          h-3 w-full appearance-none overflow-hidden rounded-2xl
          [&::-webkit-progress-bar]:bg-linear-to-br
          [&::-webkit-progress-bar]:from-indigo-950
          [&::-webkit-progress-bar]:to-slate-900
          [&::-webkit-progress-value]:rounded-2xl
          [&::-webkit-progress-value]:bg-[#ff99c9]
          [&::-moz-progress-bar]:rounded-2xl
          [&::-moz-progress-bar]:bg-[#ff99c9]
          bg-linear-to-br from-indigo-950 to-slate-900
        "
      />
    </div>
  );
}
