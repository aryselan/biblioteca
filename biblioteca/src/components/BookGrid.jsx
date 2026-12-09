
import BookCard from "./BookCard";

export default function BookGrid({ books, onToggle, onReserve, onCheck, canReserve }) {
  if (books.length === 0) {
    return (
      <p className="rounded bg-[#f4e8d8] p-6 text-center text-[#49372b]">
        Nenhum livro encontrado.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-y-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onToggle={onToggle}
          onReserve={onReserve}
          onCheck={onCheck}
          canReserve={canReserve}
        />
      ))}
    </div>
  );
}
