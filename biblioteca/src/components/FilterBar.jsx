export default function FilterBar({ genres, selectedGenre, onSelect }) {
  return (
    <div className="mb-5 flex flex-wrap justify-center gap-2" aria-label="Filtrar livros por gênero">
      {["Todos", ...genres].map((genre) => (
        <button
          key={genre}
          type="button"
          aria-pressed={selectedGenre === genre}
          onClick={() => onSelect(genre)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selectedGenre === genre ? "bg-amber-700 text-white" : "bg-white/80 text-slate-800 hover:bg-amber-100"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
