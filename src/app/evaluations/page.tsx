"use client";

import Link from "next/link";
import { ClipboardCheck, Clock, FileText, Wand2 } from "lucide-react";
import { BILANS, BREVETS_BLANCS, MINI_TESTS } from "@/data/evaluations";
import { GradePicker } from "@/components/GradePicker";
import { SUBJECTS } from "@/data/subjects";
import { LEVELS } from "@/lib/scoring";
import { useApp } from "@/lib/store";
import { LevelBadge, PageHeader } from "@/components/ui";

export default function EvaluationsPage() {
  const { progress, grade } = useApp();
  const bigOnes = grade === "3e" ? BREVETS_BLANCS : BILANS.filter((b) => b.grade === grade);
  const best = (id: string) => {
    const list = progress.attempts.filter((a) => a.refId === id);
    return list.length ? Math.max(...list.map((a) => a.on20)) : null;
  };

  return (
    <>
      <PageHeader icon={ClipboardCheck} title="Évaluations notées" subtitle={grade === "3e" ? "Brevets blancs complets et mini-tests par chapitre, notés automatiquement." : `Contrôle bilan et mini-tests de ${grade}, notés automatiquement.`}>
        <GradePicker />
        <Link href="/generateur" className="btn-accent">
          <Wand2 size={16} /> Générer un sujet
        </Link>
      </PageHeader>

      {/* Légende des niveaux */}
      <div className="card mb-6">
        <p className="mb-2 text-sm font-bold">Les 4 niveaux de maîtrise</p>
        <div className="flex flex-wrap gap-2">
          {[...LEVELS].reverse().map((l, i, arr) => (
            <span key={l.level} className="chip px-3 py-1 text-white" style={{ background: l.color }}>
              {l.emoji} {l.level} · {i === arr.length - 1 ? `≥ ${l.min} %` : `${l.min}–${arr[i + 1].min - 1} %`}
            </span>
          ))}
        </div>
      </div>

      <h2 className="mb-3 text-xl font-extrabold">{grade === "3e" ? "🎓 Brevets blancs complets" : `📋 Contrôle bilan de ${grade}`}</h2>
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        {bigOnes.map((e) => {
          const b = best(e.id);
          return (
            <Link key={e.id} href={`/evaluations/${e.id}`} className="card card-hover relative overflow-hidden">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-brand-600 to-accent-500" />
              <h3 className="text-lg font-extrabold">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{e.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1"><Clock size={15} /> {e.durationMin} min</span>
                <span className="inline-flex items-center gap-1"><FileText size={15} /> {e.exerciseIds.length} exercices</span>
                {b !== null && (
                  <span className="ml-auto inline-flex items-center gap-2 font-bold">
                    Meilleure note : {String(b).replace(".", ",")}/20 <LevelBadge pct={b * 5} />
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      <h2 className="mb-3 text-xl font-extrabold">⏱️ Mini-tests par chapitre</h2>
      <div className="space-y-6">
        {SUBJECTS.map((s) => (
          <div key={s.id}>
            <h3 className="mb-2 font-bold" style={{ color: s.color }}>
              {s.emoji} {s.name}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MINI_TESTS.filter((m) => m.subject === s.id && m.grade === grade).map((m) => {
                const b = best(m.id);
                return (
                  <Link key={m.id} href={`/evaluations/${m.id}`} className="card card-hover !p-4">
                    <p className="font-bold">{m.title.split("— ")[1]}</p>
                    <p className="text-sm text-slate-500">
                      {m.exerciseIds.length} exercice(s) · {m.durationMin} min
                    </p>
                    {b !== null && (
                      <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                        {String(b).replace(".", ",")}/20 <LevelBadge pct={b * 5} />
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
