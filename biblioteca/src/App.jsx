import { useEffect, useState } from "react";
import { books as initialBooks, genres } from "./data/books";
import { emit } from "./utils/eventBus";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [genre, setGenre] = useState("Todos");
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState([]);
  const [checking, setChecking] = useState(null);
  const [message, setMessage] = useState("");
  const [dark, setDark] = useState(false);

  const visibleBooks = genre === "Todos" ? books : books.filter((book) => book.genre === genre);
  const loanCount = books.filter((book) => !book.available).length;

  function addActivity(description) {
    emit("activity", description);
  }

  function toggleBook(id) {
    const book = books.find((item) => item.id === id);
    if (!book) return;
    setBooks((current) => current.map((item) => item.id === id ? { ...item, available: !item.available } : item));
    addActivity(`${book.available ? "Emprestou" : "Devolveu"}: ${book.title}`);
  }

  function reserveBook(book) {
    const normalizedEmail = email.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail);
    if (!emailIsValid) {
      setMessage("Digite um e-mail válido (ex.: voce@exemplo.com).");
      return;
    }
    if (book.available) {
      setMessage("Este livro está disponível para empréstimo e não precisa de reserva.");
      return;
    }
    setReserved((current) => [...current, { id: `${book.id}-${Date.now()}`, title: book.title, email: normalizedEmail }]);
    setMessage(`Reserva de “${book.title}” realizada!`);
    addActivity(`Reservou: ${book.title}`);
  }

  useEffect(() => {
    if (checking === null) return undefined;
    let cancelled = false;
    setMessage("Consultando livro...");

    async function consultBook() {
      await wait(900);
      if (cancelled) return;
      const book = books.find((item) => item.id === checking);
      if (book) {
        setMessage(`${book.title}: ${book.available ? "disponível" : "emprestado"}.`);
        addActivity(`Consultou: ${book.title}`);
      }
      setChecking(null);
    }

    consultBook();
    return () => { cancelled = true; };
  }, [checking, books]);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[#8fcfd6] text-slate-800 dark:bg-cyan-950 dark:text-white">
        <Header dark={dark} onToggleTheme={() => setDark((current) => !current)} loanCount={loanCount} />
        <main className="mx-auto max-w-7xl p-4 sm:p-6">
          <ReservationForm email={email} onEmailChange={setEmail} reservations={reserved}
            message={message} onClearMessage={() => setMessage("")} />
          <FilterBar genres={genres} selectedGenre={genre} onSelect={setGenre} />
          <BookGrid books={visibleBooks} onToggle={toggleBook} onReserve={reserveBook}
            onCheck={(id) => { setMessage(""); setChecking(id); }} canReserve={/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())} />
          <LoanPanel books={books} onReturn={toggleBook} />
          <ActivityPanel />
        </main>
        <Footer />
      </div>
    </div>
  );
}
