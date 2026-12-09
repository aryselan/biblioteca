import { useEffect, useState } from "react";
import { subscribe } from "../utils/eventBus";
export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);
  useEffect(() => subscribe("activity", (activity) => setActivities((current) => [activity, ...current].slice(0, 8))), []);
  return (
    <section className="rounded-sm border border-[#d7b990] bg-[#fff4e4] p-4 text-[#49372b] shadow-lg sm:p-5" aria-labelledby="activity-title">
      <h2 id="activity-title" className="mb-4 border-b border-[#dfc8aa] pb-3 text-sm font-black uppercase tracking-wider text-[#985331]">Atividade recente</h2>
      {activities.length === 0 ? <p className="text-sm text-[#806b5a]">Nenhuma atividade ainda.</p> : <ul className="flex flex-col gap-3">{activities.map((item, index) => <li key={`${item}-${index}`} className="border-b border-dashed border-[#dfc8aa] pb-2 text-xs last:border-0">{item}</li>)}</ul>}
    </section>
  );
}
