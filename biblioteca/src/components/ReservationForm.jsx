export default function ReservationForm({ email, onEmailChange, reservations, message, onClearMessage }) {
  return (
    <section className="rounded-sm border border-[#d7b990] bg-[#fff4e4] p-4 text-[#49372b] shadow-lg sm:p-5" aria-labelledby="reservation-title">
      <h2 id="reservation-title" className="mb-3 text-sm font-black uppercase tracking-wider text-[#985331]">Reservar um livro</h2>
      <label htmlFor="reservation-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wide">E-mail para reservas</label>
      <input id="reservation-email" type="email" value={email} onChange={(event) => { onEmailChange(event.target.value); onClearMessage(); }} placeholder="voce@exemplo.com" autoComplete="email"
        className="w-full rounded-sm border border-[#cbb394] bg-white px-3 py-2.5 text-sm text-[#49372b] placeholder:text-[#a99987] transition focus:border-[#a65335] focus:outline-none focus:ring-2 focus:ring-[#a65335]/20" />
      {message && <p className="mt-2 text-xs font-semibold text-[#985331]" role="status">{message}</p>}
      {reservations.length > 0 && <div className="mt-4"><h3 className="mb-2 text-xs font-black uppercase tracking-wider text-[#985331]">Minhas reservas</h3><ul className="flex flex-col gap-2 text-xs">{reservations.map((item) => <li key={item.id} className="border-t border-[#dfc8aa] pt-2">{item.title} <span className="block text-[#806b5a]">{item.email}</span></li>)}</ul></div>}
    </section>
  );
}
