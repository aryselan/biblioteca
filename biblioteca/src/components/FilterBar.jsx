export default function FilterBar({ genres, selectedGenre, onSelect }) {
  const opcoes = ["Todos", ...genres];

  return (
    <div className="flex flex-wrap gap-2 pt-3 border-t border-[#75451f]">
      {opcoes.map((item) => {
        const ativo = selectedGenre == item;

        return (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            className={
              ativo
                ? "bg-[#e0bd91] text-[#4b2e1b] px-3 py-1 rounded text-sm font-bold"
                : "border border-amber-700 text-amber-100 px-3 py-1 rounded text-sm hover:bg-amber-900"
            }
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}