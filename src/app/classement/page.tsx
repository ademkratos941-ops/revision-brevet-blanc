"use client";

/**
 * Classement des utilisateurs par points d'expérience (XP).
 * - Avec Supabase : classement réel de tous les élèves inscrits.
 * - En mode local : classement de démonstration + l'élève courant.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { Crown, Trophy } from "lucide-react";
import { useApp } from "@/lib/store";
import { getSupabase } from "@/lib/supabase";
import { PageHeader, RankBadge } from "@/components/ui";

interface Row {
  id: string;
  name: string;
  avatar: string;
  classe: string;
  xp: number;
  me?: boolean;
}

const DEMO: Row[] = [
  { id: "d1", name: "Inès", avatar: "🦉", classe: "3e B", xp: 2480 },
  { id: "d2", name: "Lucas", avatar: "🚀", classe: "3e A", xp: 2115 },
  { id: "d3", name: "Sofia", avatar: "🐬", classe: "3e C", xp: 1870 },
  { id: "d4", name: "Nathan", avatar: "🦁", classe: "3e A", xp: 1540 },
  { id: "d5", name: "Lina", avatar: "⭐", classe: "3e D", xp: 1320 },
  { id: "d6", name: "Yanis", avatar: "🐯", classe: "3e B", xp: 990 },
  { id: "d7", name: "Chloé", avatar: "🎧", classe: "3e C", xp: 760 },
  { id: "d8", name: "Rayan", avatar: "🐸", classe: "3e E", xp: 420 },
];

export default function ClassementPage() {
  const { user, progress, mode } = useApp();
  const [rows, setRows] = useState<Row[]>([]);
  const [demo, setDemo] = useState(true);

  useEffect(() => {
    (async () => {
      const sb = getSupabase();
      if (sb && user) {
        const { data, error } = await sb.from("leaderboard").select("*");
        if (!error && data) {
          setDemo(false);
          setRows(
            data.map((d: { id: string; display_name: string; avatar: string; classe: string; xp: number }) => ({
              id: d.id,
              name: d.display_name,
              avatar: d.avatar,
              classe: d.classe,
              xp: d.id === user.id ? progress.xp : d.xp,
              me: d.id === user.id,
            })),
          );
          return;
        }
      }
      setDemo(true);
      const me: Row = { id: "me", name: user?.displayName ?? "Toi", avatar: user?.avatar ?? "🙂", classe: user?.classe ?? "3e", xp: progress.xp, me: true };
      setRows([...DEMO, me].sort((a, b) => b.xp - a.xp));
    })();
  }, [user, progress.xp]);

  const sorted = [...rows].sort((a, b) => b.xp - a.xp);
  const podium = sorted.slice(0, 3);
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader icon={Trophy} title="Classement" subtitle="Gagne des XP en réussissant des exercices, des évaluations et ta révision du jour." />

      {demo && (
        <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
          {mode === "supabase" && !user ? (
            <>
              <Link href="/connexion" className="font-bold underline">Connecte-toi</Link> pour voir le vrai classement.
            </>
          ) : (
            "Classement de démonstration : configure Supabase pour un classement entre tous les élèves inscrits."
          )}
        </p>
      )}

      {/* Podium */}
      <div className="mb-6 grid grid-cols-3 items-end gap-3">
        {[1, 0, 2].map((idx) => {
          const r = podium[idx];
          if (!r) return <div key={idx} />;
          const h = idx === 0 ? "h-32" : idx === 1 ? "h-24" : "h-20";
          return (
            <div key={r.id} className="text-center animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
              {idx === 0 && <Crown className="mx-auto text-accent-500" />}
              <p className="text-4xl">{r.avatar}</p>
              <p className="truncate font-bold">{r.name}</p>
              <p className="text-xs text-slate-500">{r.xp} XP</p>
              <div className={`${h} mt-2 grid place-items-center rounded-t-2xl text-3xl ${idx === 0 ? "bg-accent-500" : "bg-brand-600"} text-white`}>
                {medals[idx]}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card !p-0">
        {sorted.map((r, i) => (
          <div
            key={r.id}
            className={`flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0 dark:border-slate-800 ${
              r.me ? "bg-accent-500/10 font-bold" : ""
            }`}
          >
            <span className="w-7 text-center font-extrabold text-slate-400">{i < 3 ? medals[i] : i + 1}</span>
            <span className="text-2xl">{r.avatar}</span>
            <span className="min-w-0 flex-1 truncate">
              {r.name} {r.me && <span className="chip bg-accent-500 text-white">Toi</span>}
              <span className="mt-0.5 flex items-center gap-2 text-xs font-normal text-slate-500">
                {r.classe} <RankBadge xp={r.xp} />
              </span>
            </span>
            <span className="font-extrabold text-brand-700 dark:text-brand-100">{r.xp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
