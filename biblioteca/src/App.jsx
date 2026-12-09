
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

  // atividade e tema
  const [log, setLog] = useState([]);
  const [dark, setDark] = useState(false);

  function addLog(text) {
    setLog((l) => [text, ...l].slice(0, 5));
  }

  // filtro
  let visible = books;

  if (genre !== "Todos") {
    visible = books.filter((book) => book.genre === genre);
  }

  // emprestar, devolver
  function toggle(id) {
    const book = books.find((b) => b.id === id);
    if (!book) return;

    setBooks(
      books.map((b) => {
        if (b.id === id) {
          return { ...b, available: !b.available };
        }
        return b;
      })
    );

    addLog(`${book.available ? "Emprestou" : "Devolveu"}: ${book.title}`);
  }

  // fazer reserva
  function reserve(book) {
    if (!email.trim()) {
      setMessage("Digite seu e-mail primeiro.");
      return;
    }

    setReserved([...reserved, `${book.title} → ${email}`]);
    setMessage("Reserva realizada!");
    addLog("Reservou: " + book.title);
  }

  // consultar livro
  useEffect(() => {
    if (checking === null) return;

    setMessage("Consultando...");

    const timer = setTimeout(() => {
      const book = books.find((b) => b.id === checking);

      if (book) {
        setMessage(
          `${book.title}: ${book.available ? "disponível" : "emprestado"}`
        );
        setLog((l) => ["Consultou: " + book.title, ...l].slice(0, 5));
      }

      setChecking(null);
    }, 1500);

    return () => clearTimeout(timer);
  }, [checking, books]);

  // emprestados
  const loans = books.filter((book) => !book.available).length;

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[#8fcfd6] text-slate-800 dark:bg-cyan-900 dark:text-white">

        {/* cabeçalho */}
        <header className="border-b-4 border-amber-900 bg-amber-700 py-3 text-center text-xl font-bold text-white">
          Biblioteca Digital
        </header>

        <main className="p-4">

          {/* tema */}
          <button
            onClick={() => setDark(!dark)}
            className="mb-2 rounded bg-white/70 px-3 py-1 text-sm text-slate-800"
          >
            {dark ? "☀️ Claro" : "🌙 Escuro"}
          </button>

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

          {/* atividade */}
          <div className="mt-6 rounded bg-white/70 p-3 text-sm text-slate-800 dark:bg-slate-700 dark:text-white">
            <h2 className="font-bold">Atividade</h2>

            {log.length === 0 ? (
              <p>Nenhuma atividade ainda.</p>
            ) : (
              log.map((item, index) => (
                <p key={index}>• {item}</p>
              ))
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
