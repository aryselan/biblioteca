
import { useState } from "react";
import { books as initialBooks, genres } from "./data/books";
import BookCard from "./components/BookCard";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [genre, setGenre] = useState("Todos");

  // filtro
  let visible = books;

  if (genre !== "Todos") {
    visible = books.filter((book) => book.genre === genre);
  }

  // emprestar, devolver
  function toggle(id) {
    setBooks(
      books.map((book) => {
        if (book.id === id) {
          return { ...book, available: !book.available };
        }
        return book;
      })
    );
  }

  // emprestados
  const loans = books.filter((book) => !book.available).length;

  return (
    <div className="min-h-screen bg-[#8fcfd6] text-slate-800 dark:bg-cyan-900 dark:text-white">

      {/* Cabeçalho */}
      <header className="border-b-4 border-amber-900 bg-amber-700 py-3 text-center text-xl font-bold text-white">
        Biblioteca Digital
      </header>

      <main className="p-4">

        <p className="mx-auto mb-3 w-fit rounded bg-white/70 px-3 py-1 text-sm text-slate-800">
          Emprestados: {loans}
        </p>

        {/* filtros por gênero */}
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {["Todos", ...genres].map((g) => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`rounded-full px-3 py-1 text-sm ${
                genre === g
                  ? "bg-amber-700 text-white"
                  : "bg-white/70"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* lista */}
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
          {visible.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onToggle={toggle}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
