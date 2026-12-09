
import { useState } from "react";
import { books as initialBooks, genres } from "./data/books";
import BookCard from "./components/BookCard";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [genre, setGenre] = useState("Todos");

  // livro pelo genero
  let visible = books;

  if (genre !== "Todos") {
    visible = books.filter((book) => book.genre === genre);
  }

  return (
    <div className="min-h-screen bg-[#8fcfd6] text-slate-800 dark:bg-cyan-900 dark:text-white">

      <header className="bg-amber-700 border-b-4 border-amber-900 py-3 text-center text-xl font-bold text-white">
        Biblioteca Digital
      </header>

      <main className="p-4">

        {/* botao pro genero */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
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

        {/* lista de livro */}
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
          {visible.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

      </main>
    </div>
  );
}
