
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

const wait = (duration) =>
  new Promise((resolve) => setTimeout(resolve, duration));

const validEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [genre, setGenre] = useState("Todos");
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState([]);
  const [checking, setChecking] = useState(null);
  const [message, setMessage] = useState("");
  const [dark, setDark] = useState(false);

  const visibleBooks =
    genre === "Todos"
      ? books
      : books.filter((book) => book.genre === genre);

  const loanCount = books.filter((book) => !book.available).length;

  function addActivity(description) {
    emit("activity", description);
  }

  function toggleBook(id) {
    const book = books.find((item) => item.id === id);

    if (!book) return;

    setBooks((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, available: !item.available }
          : item
      )
    );

    addActivity(
      `${book.available ? "Emprestou" : "Devolveu"}: ${book.title}`
    );
  }

  function reserveBook(book) {
    const userEmail = email.trim();

    if (!validEmail(userEmail)) {
      setMessage("Digite um e-mail válido (ex.: voce@exemplo.com).");
      return;
    }

    if (book.available) {
      setMessage("Este livro está disponível para empréstimo e não precisa de reserva.");
      return;
    }

    setReserved((current) => [
      ...current,
      {
        id: `${book.id}-${Date.now()}`,
        title: book.title,
        email: userEmail,
      },
    ]);

    setMessage(`Reserva de "${book.title}" realizada!`);
    addActivity(`Reservou: ${book.title}`);
  }

  useEffect(() => {
    if (checking === null) return;

    let cancelled = false;

    setMessage("Consultando livro...");

    async function consultBook() {
      await wait(900);

      if (cancelled) return;

      const book = books.find((item) => item.id === checking);

      if (book) {
        setMessage(
          `${book.title}: ${book.available ? "disponível" : "emprestado"}.`
        );

        addActivity(`Consultou: ${book.title}`);
      }

      setChecking(null);
    }

    consultBook();

    return () => {
      cancelled = true;
    };
  }, [checking, books]);

  return (
    <div
      className={`flex min-h-screen flex-col overflow-x-hidden ${
        dark
          ? "bg-[#30251f] text-[#f4e8d8]"
          : "bg-[#ead8bd] text-[#49372b]"
      }`}
    >
      <Header
        dark={dark}
        onToggleTheme={() => setDark((current) => !current)}
        loanCount={loanCount}
      >
        <FilterBar
          genres={genres}
          selectedGenre={genre}
          onSelect={setGenre}
        />
      </Header>

      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-start gap-7 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_310px] lg:px-8">
        <div className="flex min-w-0 flex-col gap-6">
          <ReservationForm
            email={email}
            onEmailChange={setEmail}
            reservations={reserved}
            message={message}
            onClearMessage={() => setMessage("")}
          />

          <section className="overflow-hidden rounded-sm border-[10px] border-[#75451f] bg-[#9b6335] p-2 shadow-[inset_0_0_18px_#452713] sm:p-4">
            <div className="mb-4 flex items-center justify-between border-b-2 border-[#d6a46a] px-2 pb-3 text-[#fff0d9]">
              <h2 className="text-lg font-bold uppercase tracking-wider sm:text-xl">
                Acervo da biblioteca
              </h2>

              <span className="text-xs font-semibold sm:text-sm">
                {visibleBooks.length} livros
              </span>
            </div>

            <BookGrid
              books={visibleBooks}
              onToggle={toggleBook}
              onReserve={reserveBook}
              onCheck={(id) => {
                setMessage("");
                setChecking(id);
              }}
              canReserve={validEmail(email)}
            />
          </section>
        </div>

        <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-5">
          <LoanPanel books={books} onReturn={toggleBook} />
          <ActivityPanel />
        </aside>
      </main>

      <Footer />
    </div>
  );
}
