import BookCard from "./BookCard";

export default function BookGrid({ books, onToggle, onReserve, onCheck, canReserve }) {
  if (books.length === 0) return <p className="py-8 text-center">Nenhum livro encontrado.</p>;
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onToggle={onToggle} onReserve={onReserve}
          onCheck={onCheck} canReserve={canReserve} />
      ))}
    </div>
  );
}
