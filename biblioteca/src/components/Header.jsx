export default function Header({ dark, onToggleTheme, loanCount }) {
  return (
    <header className="border-b-4 border-amber-950/30 bg-amber-950 text-amber-50 shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <h1 className="text-lg font-bold tracking-wide sm:text-xl">
          Biblioteca Digital
        </h1>

        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-full bg-amber-950/25 px-3 py-1.5">
            {loanCount} emprestado{loanCount === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-amber-100/50 px-3 py-1.5 transition-colors hover:bg-amber-100/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-100"
            aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {dark ? " Claro" : " Escuro"}
          </button>
        </div>
      </div>
    </header>
  );
}
