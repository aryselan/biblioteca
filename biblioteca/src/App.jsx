import { useState } from "react";
import { books as initialBooks } from "./data/books";
import BookCard from "./components/BookCard";

export default function App() {
  const [books, setBooks] = useState(initialBooks);

  return (
    <div className="min-h-screen bg-sky-200 p-4 dark:bg-slate-800">
      <h1 className="mb-4 text-center text-2xl font-bold">Biblioteca Digital</h1>
      <div className="grid grid-cols-2 md:grid-cols-4">
        {books.map((b) => <BookCard key={b.id} book={b} />)}
      </div>
    </div>
  );
}