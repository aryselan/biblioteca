export default function LoanPanel({ books, onReturn }) {
  const emprestados = books.filter((b) => !b.available);

  return (
    <div className="rounded-sm border border-[#d7b990] bg-[#fff4e4] p-4 text-[#49372b] shadow-md">
      <div className="mb-4 flex items-center justify-between border-b border-[#dfc8aa] pb-3">
        <h2 className="text-sm font-bold uppercase text-[#985331]">
          Livros emprestados
        </h2>
        <span className="rounded-full bg-[#a65335] px-2.5 py-0.5 text-xs font-bold text-white">
          {emprestados.length}
        </span>
      </div>

      {emprestados.length === 0 ? (
        <p className="text-sm text-[#806b5a]">
          Nenhum livro emprestado no momento.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {emprestados.map((book) => (
            <li
              key={book.id}
              className="border-b border-dashed border-[#dfc8aa] pb-3 last:border-0"
            >
              <p className="text-sm font-bold">{book.title}</p>
              <p className="mb-2 text-xs text-[#806b5a]">{book.author}</p>

              <button
                type="button"
                onClick={() => onReturn(book.id)}
                className="rounded-sm bg-[#47734d] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#345b3a]"
              >
                Devolver livro
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}