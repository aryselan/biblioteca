export default function Header({ dark, onToggleTheme, loanCount }) {
  return (
    <>
      <header className="border-b-4 border-amber-900 bg-amber-700 px-4 py-4 text-center text-xl font-bold text-white">
        Biblioteca Digital
      </header>
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3">
        <p className="rounded bg-white/80 px-3 py-1 text-sm font-semibold text-slate-800">
          Livros emprestados: {loanCount}
        </p>
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded bg-white/80 px-3 py-1 text-sm text-slate-800"
          aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
        >
          {dark ? "☀️ Claro" : "🌙 Escuro"}
        </button>
      </div>
    </>
  );
}
