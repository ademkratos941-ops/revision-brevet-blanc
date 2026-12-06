"use client";

/** Détecte le passage à un rang supérieur et affiche une célébration (confettis, son, vibration). */
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { rankFor, type Rank } from "@/lib/ranks";
import { celebrate } from "@/lib/fx";

const K = "rbb:last-rank";

export function RankUpWatcher() {
  const { ready, progress } = useApp();
  const [shown, setShown] = useState<Rank | null>(null);
  const { rank, index } = rankFor(progress.xp);

  useEffect(() => {
    if (!ready) return;
    const prev = Number(localStorage.getItem(K) ?? "-1");
    if (prev >= 0 && index > prev) {
      setShown(rank);
      setTimeout(() => celebrate(true), 150);
    }
    localStorage.setItem(K, String(index));
  }, [ready, index, rank]);

  if (!shown) return null;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/60 p-6 backdrop-blur-sm animate-fade-up" onClick={() => setShown(null)}>
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl animate-bounce-in dark:bg-slate-900">
        <p className="text-sm font-bold uppercase tracking-widest text-accent-500">Nouveau rang !</p>
        <div className="mx-auto mt-4 grid h-28 w-28 place-items-center rounded-full text-6xl shadow-xl animate-float" style={{ background: shown.gradient }}>
          {shown.emoji}
        </div>
        <p className="mt-4 text-3xl font-extrabold">{shown.name}</p>
        <p className="mt-1 text-slate-500">Bravo, ton travail paie. Continue comme ça !</p>
        <button className="btn-accent mt-5 w-full" onClick={() => setShown(null)}>
          Génial !
        </button>
      </div>
    </div>
  );
}
