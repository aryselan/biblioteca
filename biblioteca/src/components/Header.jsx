export default function Header({ dark, onToggleTheme, loanCount, children }) {
  return (
    <header className="bg-amber-950 text-amber-50 p-4 border-b border-amber-800">
      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h1 className="text-6xl font-bold">Biblioteca</h1>

          <div className="flex items-center gap-3 text-sm">
            <p className="bg-amber-900 px-3 py-2 rounded border border-amber-700">
              Emprestados: <strong>{loanCount}</strong>
            </p>

            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3 py-2 rounded border border-amber-400 hover:bg-amber-400 hover:text-amber-950"
            >
              {dark ? "Tema Claro" : "Tema Escuro"}
            </button>
          </div>
        </div>

        <div>{children}</div>
      </div>
    </header>
  );
}