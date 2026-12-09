
const colors = [
  "bg-rose-600",
  "bg-amber-600",
  "bg-emerald-600",
  "bg-sky-600",
  "bg-violet-600"
];

export default function BookCard({ book, onToggle, onReserve, onCheck, canReserve }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-t border-b-[14px] border-amber-700 px-3 pb-3 text-center shadow-[0_8px_6px_-4px_rgba(0,0,0,.3)]">

      <p className="flex h-10 items-center text-base font-bold">
        {book.title}
      </p>

      <div
        className={`relative flex h-56 w-40 flex-col items-center justify-center rounded-r border-l-8 border-black/25 p-2 text-xs font-semibold text-white shadow-lg ${colors[book.id % colors.length]}`}
      >
        <img
          src={`/capas/${book.id}.jpg`}
          alt={book.title}
          onError={(e) => (e.target.style.display = "none")}
          className="absolute inset-0 h-full w-full rounded-r object-cover"
        />

        <span
          className={`absolute right-1 top-1 rounded px-1 text-xs ${
            book.available ? "bg-white text-emerald-700" : "bg-black/60 text-white"
          }`}
        >
          {book.available ? "Livre" : "Emprestado"}
        </span>

        <span className="mb-2 h-0.5 w-8 bg-white/60" />
        <p className="text-sm">{book.author}</p>
      </div>

      <p className="text-sm">
        {book.genre} · {book.pages} págs.
      </p>

      {/* botões */}
      <button
        onClick={() => onToggle(book.id)}
        className="w-40 rounded bg-sky-700 py-2 text-sm text-white transition hover:bg-sky-800"
      >
        {book.available ? "Emprestar" : "Devolver"}
      </button>

      <button
        onClick={() => onCheck(book.id)}
        className="w-full rounded bg-white/80 py-2 text-xs text-slate-800 transition hover:bg-white"
      >
        Consultar
      </button>

      {!book.available && (
        <button
          disabled={!canReserve}
          onClick={() => onReserve(book)}
          className="mb-2 w-full rounded bg-amber-700 py-2 text-xs text-white transition hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Reservar
        </button>
      )}
    </div>
  );
}
