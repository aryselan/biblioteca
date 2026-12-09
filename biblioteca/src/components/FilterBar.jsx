export default function FilterBar({ genres, selectedGenre, onSelect }) {
  return (
    <nav className="flex flex-wrap gap-2 border-t border-[#80604b] pt-4" aria-label="Filtrar livros por gênero">
      {["Todos", ...genres].map((genre) => (
        <button key={genre} type="button" aria-pressed={selectedGenre === genre} onClick={() => onSelect(genre)}
          className={`rounded-sm border px-3 py-2 text-[11px] font-bold uppercase tracking-wider transition sm:text-xs ${selectedGenre === genre ? "border-[#e6ad78] bg-[#d88c55] text-[#38271f] shadow-inner" : "border-[#80604b] text-[#f4dfc7] hover:border-[#e6ad78] hover:bg-[#523b2d]"}`}>
          {genre}
        </button>
      ))}
    </nav>
  );
}
