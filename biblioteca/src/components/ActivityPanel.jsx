import { useEffect, useState } from "react";
import { subscribe } from "../utils/eventBus";

export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribe("activity", (activity) => {
      setActivities((current) => [activity, ...current].slice(0, 8));
    });
    return unsubscribe;
  }, []);

  return (
    <section className="mt-6 rounded-lg bg-white/85 p-4 text-sm text-slate-800 shadow dark:bg-slate-700 dark:text-white" aria-labelledby="activity-title">
      <h2 id="activity-title" className="mb-2 font-bold">Atividade</h2>
      {activities.length === 0 ? <p>Nenhuma atividade ainda.</p> : (
        <ul className="space-y-1">{activities.map((item, index) => <li key={`${item}-${index}`}>• {item}</li>)}</ul>
      )}
    </section>
  );
}
