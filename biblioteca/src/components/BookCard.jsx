
const colors = [
  "bg-rose-300",
  "bg-amber-200",
  "bg-emerald-300",
  "bg-sky-300",
  "bg-violet-300"
];

export default function BookCard({ book }) {
  const color = colors[book.id % colors.length];

  return (
    <div className="flex flex-col items-center gap-2 px-3 pt-4 text-center border-b-[14px] border-amber-700">

      <p className="text-sm font-bold text-slate-800 dark:text-white">
        {book.title}
      </p>

      <div className={`flex h-40 w-28 items-center justify-center rounded p-2 text-xs font-semibold text-slate-800 shadow-lg ${color}`}>
        {book.author}
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">
        {book.genre} · {book.pages} págs.
      </p>

    </div>
  );
}
