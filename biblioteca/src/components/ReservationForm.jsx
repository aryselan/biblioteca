export default function ReservationForm({ email, onEmailChange, reservations, message, onClearMessage }) {
  return (
    <section className="mx-auto mb-5 max-w-xl rounded-lg bg-white/80 p-4 text-slate-800 shadow" aria-labelledby="reservation-title">
      <h2 id="reservation-title" className="mb-2 font-bold">Reservar um livro</h2>
      <label htmlFor="reservation-email" className="mb-1 block text-sm">E-mail para reservas</label>
      <input id="reservation-email" type="email" value={email}
        onChange={(event) => { onEmailChange(event.target.value); onClearMessage(); }}
        placeholder="voce@exemplo.com" autoComplete="email"
        className="w-full rounded border border-slate-300 bg-white px-3 py-2" />
      {message && <p className="mt-2 text-center text-sm" role="status">{message}</p>}
      {reservations.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <h3 className="mb-2 font-semibold">Minhas reservas</h3>
          <ul className="space-y-1 text-sm">{reservations.map((item) => <li key={item.id}>{item.title} → {item.email}</li>)}</ul>
        </div>
      )}
    </section>
  );
}
