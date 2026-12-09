
import { useState, useEffect } from "react";
import { books as initialBooks, genres } from "./data/books";
import BookCard from "./components/BookCard";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [genre, setGenre] = useState("Todos");

  // reservas
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState([]);
  const [checking, setChecking] = useState(null);
  const [message, setMessage] = useState("");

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

  // fazer reserva
  function reserve(book) {
    if (!email.trim()) {
      setMessage("Digite seu e-mail primeiro.");
      return;
    }

    setReserved([...reserved, `${book.title} → ${email}`]);
    setMessage("Reserva realizada!");
  }

  // consultar livro
  useEffect(() => {
    if (!checking) return;

    setMessage("Consultando...");

    const timer = setTimeout(() => {
      const book = books.find((b) => b.id === checking);

      if (book) {
        setMessage(
          `${book.title}: ${book.available ? "disponível" : "emprestado"}`
        );
      }

      setChecking(null);
    }, 1500);

    return () => clearTimeout(timer);
  }, [checking]);

  // emprestados
  const loans = books.filter((book) => !book.available).length;

  return (
    <div className="min-h-screen bg-[#8fcfd6] text-slate-800 dark:bg-cyan-900 dark:text-white">

      {/* cabeçalho */}
      <header className="border-b-4 border-amber-900 bg-amber-700 py-3 text-center text-xl font-bold text-white">
        Biblioteca Digital
      </header>

      <main className="p-4">

        <p className="mx-auto mb-3 w-fit rounded bg-white/70 px-3 py-1 text-sm text-slate-800">
          Emprestados: {loans}
        </p>

        {/* campo de e-mail */}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Seu e-mail para reservas"
          className="mx-auto mb-2 block rounded px-2 py-1 text-slate-800"
        />

        <p className="mb-3 text-center text-sm">
          {message}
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
              onReserve={reserve}
              onCheck={() => setChecking(book.id)}
            />
          ))}
        </div>

        {/* reservas feitas */}
        {reserved.length > 0 && (
          <div className="mt-6 rounded bg-white/70 p-3 text-slate-800">
            <h2 className="mb-2 font-bold">Minhas reservas</h2>

            {reserved.map((item, index) => (
              <p key={index} className="text-sm">
                {item}
              </p>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
