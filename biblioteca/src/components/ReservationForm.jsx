export default function ReservationForm({
  email,
  onEmailChange,
  reservations,
  message,
  onClearMessage,
}) {
  return (
    <div className="rounded-sm border border-[#d7b990] bg-[#fff4e4] p-4 text-[#49372b] shadow-md">
      <h2 className="mb-3 text-sm font-bold uppercase text-[#985331]">
        Reservar um livro
      </h2>

      <p className="mb-1 text-xs font-bold uppercase">
        Seu e-mail
      </p>

      <input
        type="email"
        value={email}
        onChange={(e) => {
          onEmailChange(e.target.value);
          onClearMessage();
        }}
        placeholder="digite seu e-mail..."
        className="w-full rounded-sm border border-[#cbb394] bg-white px-3 py-2 text-sm text-[#49372b] outline-none focus:border-[#a65335]"
      />

      {message && (
        <p className="mt-2 text-xs font-semibold text-[#985331]">
          {message}
        </p>
      )}

      {reservations.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase text-[#985331]">
            Minhas reservas
          </p>

          <ul className="flex flex-col gap-2 text-xs">
            {reservations.map((item) => (
              <li key={item.id} className="border-t border-[#dfc8aa] pt-2">
                <span>{item.title}</span>
                <span className="block text-[#806b5a]">{item.email}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}