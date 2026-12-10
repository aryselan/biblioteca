import { useState } from "react";

export default function BookCard({ book, onToggle, onReserve, onCheck, canReserve }) {
  const [aberto, setAberto] = useState(false);
  const livre = book.available == true;

  return (
    <div
      onMouseEnter={() => setAberto(true)}
      onMouseLeave={() => setAberto(false)}
      className="relative flex flex-col items-center pt-3 pb-4 px-1 hover:-translate-y-1 transition"
    >
      {/* capa do livro */}
      <div className="relative w-28 h-44 sm:w-32 sm:h-52 bg-amber-900 rounded-r overflow-hidden shadow">
        <img
          src={"/capas/" + book.id + ".jpg"}
          alt={book.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />

        <span
          className={
            livre
              ? "absolute top-1 right-1 bg-green-100 text-green-800 text-xs font-bold px-1.5 py-0.5 rounded"
              : "absolute top-1 right-1 bg-stone-900 text-white text-xs font-bold px-1.5 py-0.5 rounded"
          }
        >
          {livre ? "Livre" : "Emprestado"}
        </span>
      </div>

      {/* prateleira */}
      <div className="w-full h-2 bg-amber-700 rounded mt-2" />

      {/* popover */}
      {aberto && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 w-52 bg-amber-50 text-stone-900 border border-amber-800 rounded p-3 shadow-lg">
          <h3 className="text-xs font-bold uppercase text-amber-900">
            {book.title}
          </h3>

          <p className="text-xs text-stone-700 mt-1">{book.author}</p>

          <p className="text-xs text-stone-500 mt-1">
            {book.genre} - {book.pages} págs
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onToggle(book.id)}
              className="bg-amber-800 text-white text-xs px-2 py-1 rounded hover:bg-amber-900"
            >
              {livre ? "Emprestar" : "Devolver"}
            </button>

            <button
              type="button"
              onClick={() => onCheck(book.id)}
              className="border border-amber-800 text-amber-900 text-xs px-2 py-1 rounded hover:bg-amber-100"
            >
              Consultar
            </button>

            {!livre && (
              <button
                type="button"
                disabled={!canReserve}
                onClick={() => onReserve(book)}
                className="border border-amber-800 text-amber-900 text-xs px-2 py-1 rounded hover:bg-amber-100 disabled:opacity-40"
              >
                Reservar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}