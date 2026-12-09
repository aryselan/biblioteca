
export default function BookCard({ book, onToggle, onReserve, onCheck, canReserve }) {
  return (
    <article
      tabIndex={0}
      aria-label={`${book.title}, de ${book.author}`}
      className="group relative flex min-w-0 flex-col items-center justify-end px-1 pb-4 pt-3 transition-transform hover:-translate-y-1"
    >
      {/* Capa do livro */}
      <div className="relative h-[170px] w-[112px] overflow-hidden rounded-r-sm bg-[#69452d] shadow-md transition-shadow group-hover:shadow-lg sm:h-[205px] sm:w-[136px]">
        <img
          src={`/capas/${book.id}.jpg`}
          alt={book.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <span
          className={`absolute right-1 top-1 rounded-sm px-1.5 py-1 text-[9px] font-bold uppercase ${
            book.available
              ? "bg-[#e8f0df] text-[#32623e]"
              : "bg-[#38271f] text-white"
          }`}
        >
          {book.available ? "Livre" : "Emprestado"}
        </span>
      </div>

      {/* Prateleira */}
      <div className="mt-2 h-2 w-full rounded-full bg-[#d9a66b] shadow-[0_5px_0_#75451f]" />

      {/* Informações e ações */}
      <div className="invisible absolute left-1/2 top-1/2 z-30 w-[min(220px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-sm border border-[#c79b6b] bg-[#fff4e4] p-3 text-[#49372b] opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <h3 className="text-xs font-bold uppercase text-[#9b542f]">
          {book.title}
        </h3>

        <p className="mt-1 text-xs">{book.author}</p>

        <p className="mt-1 text-[11px] text-[#80604b]">
          {book.genre} · {book.pages} págs.
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onToggle(book.id)}
            className="rounded-sm bg-[#a65335] px-2 py-1.5 text-[10px] font-bold uppercase text-white hover:bg-[#813d28]"
          >
            {book.available ? "Emprestar" : "Devolver"}
          </button>

          <button
            type="button"
            onClick={() => onCheck(book.id)}
            className="rounded-sm border border-[#a65335] px-2 py-1.5 text-[10px] font-bold uppercase text-[#87472e] hover:bg-[#f1dfc8]"
          >
            Consultar
          </button>

          {!book.available && (
            <button
              type="button"
              disabled={!canReserve}
              onClick={() => onReserve(book)}
              className="rounded-sm border border-[#a65335] px-2 py-1.5 text-[10px] font-bold uppercase text-[#87472e] hover:bg-[#f1dfc8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reservar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
