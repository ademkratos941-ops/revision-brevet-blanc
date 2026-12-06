"use client";

/**
 * Révision quotidienne personnalisée : 5 exercices choisis chaque jour en priorité
 * dans les matières les plus faibles et parmi les exercices pas encore réussis.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, PartyPopper, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { exercisesByGrade } from "@/data/exercises";
import { SUBJECTS, SUBJECT_MAP } from "@/data/subjects";
import { dayKey } from "@/lib/badges";
import type { Exercise, ExerciseResult } from "@/lib/types";
import { ExerciseCard } from "@/components/ExerciseCard";
import { PageHeader, ProgressBar } from "@/components/ui";

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export default function RevisionDuJourPage() {
  const { progress, user, ready, markDailyDone, grade } = useApp();
  const today = dayKey();
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});

  // Sélection figée pour la journée (ne change pas quand la progression évolue pendant la séance)
  const { picks, weakest } = useMemo(() => {
    const avg = (id: string) => {
      const l = progress.attempts.filter((a) => a.subject === id);
      return l.length ? l.reduce((s, a) => s + a.on20, 0) / l.length : 10; // matière jamais travaillée = priorité moyenne
    };
    const ranked = [...SUBJECTS].sort((a, b) => avg(a.id) - avg(b.id));
    const seed = hash(today + (user?.id ?? "invite"));
    const score = (e: Exercise) => {
      const subjRank = ranked.findIndex((s) => s.id === e.subject);
      const notDone = progress.doneExercises.includes(e.id) ? 0 : 10;
      const noise = (hash(e.id + seed) % 100) / 25;
      return notDone + (SUBJECTS.length - subjRank) + noise;
    };
    const sorted = [...exercisesByGrade(grade)].filter((e) => e.type !== "redaction").sort((a, b) => score(b) - score(a));
    // 5 exercices, au maximum 2 par matière
    const out: Exercise[] = [];
    const per: Record<string, number> = {};
    for (const e of sorted) {
      if ((per[e.subject] ?? 0) >= 2) continue;
      per[e.subject] = (per[e.subject] ?? 0) + 1;
      out.push(e);
      if (out.length === 5) break;
    }
    return { picks: out, weakest: ranked[0] };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, today, user?.id, grade]);

  const doneCount = Object.keys(results).length;
  const alreadyDone = progress.dailyDone.includes(today);
  const total = Object.values(results).reduce((s, r) => s + r.earned, 0);
  const max = Object.values(results).reduce((s, r) => s + r.max, 0);

  const onDone = (r: ExerciseResult) => {
    setResults((prev) => {
      const next = { ...prev, [r.exerciseId]: r };
      if (Object.keys(next).length === picks.length) markDailyDone();
      return next;
    });
  };

  if (!ready) return <p className="text-slate-500">Chargement…</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        icon={Sparkles}
        title="Révision du jour"
        subtitle={new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + ` · ${grade} · 5 exercices choisis pour toi`}
      />

      <div className="card mb-5">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span>
            {doneCount}/{picks.length} exercices
          </span>
          <span className="text-accent-600">+50 XP à la fin</span>
        </div>
        <ProgressBar value={(doneCount / picks.length) * 100} color="#f97316" />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Priorité aujourd&apos;hui : <b>{SUBJECT_MAP[weakest.id].emoji} {weakest.name}</b>.{" "}
          <Link href={`/fiches/${weakest.id}`} className="inline-flex items-center gap-1 font-semibold text-brand-600">
            <BookOpen size={14} /> Relire la fiche
          </Link>
        </p>
        {alreadyDone && doneCount === 0 && (
          <p className="mt-2 text-sm font-semibold text-green-600">✔ Tu as déjà terminé ta révision du jour. Tu peux la refaire pour t&apos;entraîner !</p>
        )}
      </div>

      {doneCount === picks.length && (
        <div className="card mb-5 text-center animate-pop">
          <PartyPopper className="mx-auto text-accent-500" size={40} />
          <h2 className="mt-2 text-xl font-extrabold">Révision du jour terminée !</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Score : {String(total).replace(".", ",")} / {max} points. Reviens demain pour garder ta série 🔥
          </p>
          <Link href="/tableau-de-bord" className="btn-primary mt-4">
            Voir mes badges
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {picks.map((ex, i) => (
          <ExerciseCard key={ex.id} ex={ex} index={i} onDone={onDone} />
        ))}
      </div>
    </div>
  );
}
