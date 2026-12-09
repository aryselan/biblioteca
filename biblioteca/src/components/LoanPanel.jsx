export default function LoanPanel({ books, onReturn }) {
  const loans = books.filter((book) => !book.available);
  return (
    <section className="rounded-sm border border-[#d7b990] bg-[#fff4e4] p-4 text-[#49372b] shadow-lg sm:p-5" aria-labelledby="loans-title">
      <h2 id="loans-title" className="mb-4 flex items-center justify-between border-b border-[#dfc8aa] pb-3 text-sm font-black uppercase tracking-wider text-[#985331]">Livros emprestados <span className="rounded-full bg-[#a65335] px-2.5 py-1 text-xs text-white">{loans.length}</span></h2>
      {loans.length === 0 ? <p className="text-sm text-[#806b5a]">Nenhum livro emprestado no momento.</p> : <ul className="flex flex-col gap-4">{loans.map((book) => <li key={book.id} className="border-b border-dashed border-[#dfc8aa] pb-3 last:border-0"><span className="block text-sm font-bold">{book.title}</span><span className="mb-2 block text-xs text-[#806b5a]">{book.author}</span><button type="button" onClick={() => onReturn(book.id)} className="rounded-sm bg-[#47734d] px-3 py-2 text-[10px] font-bold uppercase text-white transition hover:bg-[#345b3a]">Registrar devolução</button></li>)}</ul>}
    </section>
  );
}
