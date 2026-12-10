import { useState } from "react";
import { books as livrosIniciais, genres } from "./data/books";
import { emit } from "./utils/eventBus";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";

export default function App() {
  const [books, setBooks] = useState(livrosIniciais);
  const [genre, setGenre] = useState("Todos");
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState([]);
  const [message, setMessage] = useState("");
  const [dark, setDark] = useState(false);

  let listaLivros = books;
  if (genre !== "Todos") {
    listaLivros = books.filter((livro) => livro.genre === genre);
  }
  let emprestados = 0;
  books.forEach((livro) => {
    if (!livro.available) {
      emprestados++;
    }
  });

  function toggleBook(id) {
    const novaLista = books.map((livro) => {
      if (livro.id == id) {
        if (livro.available) {
          emit("activity", "Emprestou: " + livro.title);
        } else {
          emit("activity", "Devolveu: " + livro.title);
        }
        return { ...livro, available: !livro.available };
      }
      return livro;
    });
    setBooks(novaLista);
  }

  function reserveBook(livro) {
    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Digite um e-mail válido.");
      return;
    }
    if (livro.available == true) {
      setMessage("Esse livro já está disponível.");
      return;
    }
    const novaReserva = {
      id: Date.now(),
      title: livro.title,
      email: email,
    };
    setReserved([...reserved, novaReserva]);
    setMessage("Reserva feita!");
    emit("activity", "Reservou: " + livro.title);
  }

  function checkBook(id) {
    const livro = books.find((item) => item.id == id);
    if (livro) {
      if (livro.available) {
        setMessage(livro.title + ": disponível.");
      } else {
        setMessage(livro.title + ": emprestado.");
      }
      emit("activity", "Consultou: " + livro.title);
    }
  }

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-gray-900 text-white"
          : "min-h-screen bg-amber-50 text-gray-900"
      }
    >
      <Header
        dark={dark}
        onToggleTheme={() => setDark(!dark)}
        loanCount={emprestados}
      >
        <FilterBar genres={genres} selectedGenre={genre} onSelect={setGenre} />
      </Header>

      <main className="max-w-5xl mx-auto p-6 mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex flex-col gap-6">
          <ReservationForm
            email={email}
            onEmailChange={setEmail}
            reservations={reserved}
            message={message}
            onClearMessage={() => setMessage("")}
          />

          <section className="border p-6 mt-2 rounded bg-[#75451f] text-gray-900">
            <div className="flex justify-between mb-6">
              <h2 className="font-bold text-lg text-white">Acervo da biblioteca</h2>
              <span className="font-bold text-lg text-white">{listaLivros.length} livros</span>
            </div>
            <div className="mt-4 [&>div]:gap-4">
              <BookGrid
                books={listaLivros}
                onToggle={toggleBook}
                onReserve={reserveBook}
                onCheck={checkBook}
                canReserve={email.includes("@") && email.includes(".")}
              />
            </div>
          </section>
        </div>
        <aside className="flex flex-col gap-6">
          <LoanPanel books={books} onReturn={toggleBook} />
          <ActivityPanel />
        </aside>
      </main>
      <Footer />
    </div>
  );
}