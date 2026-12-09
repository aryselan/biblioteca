export default function LoanPanel({ books, onReturn }) {
  const loans = books.filter((book) => !book.available);
  return (
    <section className="mt-7 rounded-lg bg-white/85 p-4 text-slate-800 shadow" aria-labelledby="loans-title">
      <h2 id="loans-title" className="mb-3 text-lg font-bold">Livros emprestados ({loans.length})</h2>
      {loans.length === 0 ? <p className="text-sm">Nenhum livro emprestado no momento.</p> : (
        <ul className="space-y-2">
          {loans.map((book) => (
            <li key={book.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <span className="text-sm">{book.title} — {book.author}</span>
              <button type="button" onClick={() => onReturn(book.id)}
                className="rounded bg-emerald-700 px-3 py-1 text-sm text-white">Registrar devolução</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
