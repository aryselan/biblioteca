import { useEffect, useState } from "react";
import { subscribe } from "../utils/eventBus";

export default function ActivityPanel() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const cancelar = subscribe("activity", (novaAtividade) => {
      setLista((anteriores) => {
        const atualizada = [novaAtividade, ...anteriores];
        if (atualizada.length > 8) {
          return atualizada.slice(0, 8);
        }
        return atualizada;
      });
    });

    return cancelar;
  }, []);

  return (
    <div className="bg-amber-50 text-stone-900 border border-amber-300 rounded p-4 shadow">
      <h2 className="font-bold text-sm uppercase text-amber-900 border-b border-amber-200 pb-2 mb-3">
        Atividade recente
      </h2>

      {lista.length == 0 ? (
        <p className="text-sm text-stone-600">Nenhuma atividade ainda.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {lista.map((item, index) => (
            <li
              key={index}
              className="text-xs border-b border-dashed border-amber-200 pb-2"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}