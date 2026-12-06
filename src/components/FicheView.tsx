"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, Brain, Lightbulb, ListChecks, PencilLine, Printer, BookMarked, Sigma } from "lucide-react";
import { getFiche } from "@/data/fiches";
import { GradePicker } from "./GradePicker";
import { SUBJECT_MAP } from "@/data/subjects";
import type { SubjectId } from "@/lib/types";
import { useApp } from "@/lib/store";

/** Affiche la fiche de révision complète d'une matière. */
export function FicheView({ subjectId }: { subjectId: SubjectId }) {
  const { markFicheRead, grade } = useApp();
  const fiche = getFiche(subjectId, grade);
  const subject = SUBJECT_MAP[subjectId];

  // La fiche est marquée comme lue après 5 secondes de consultation.
  useEffect(() => {
    const t = setTimeout(() => markFicheRead(subjectId), 5000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId]);

  return (
    <article className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link href="/fiches" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
          <ArrowLeft size={16} /> Toutes les fiches
        </Link>
        <GradePicker />
      </div>

      <header
        className="relative overflow-hidden rounded-3xl p-6 text-white shadow-lg animate-fade-up sm:p-8"
        style={{ background: `linear-gradient(135deg, ${subject.color}, #1e3a8a)` }}
      >
        <p className="text-5xl">{subject.emoji}</p>
        <h1 className="mt-2 text-3xl font-extrabold">
          {subject.name} <span className="rounded-lg bg-white/20 px-2 py-0.5 text-xl align-middle">{grade}</span>
        </h1>
        <p className="mt-2 max-w-2xl text-white/90">{fiche.intro}</p>
        <div className="no-print mt-5 flex flex-wrap gap-2">
          <Link href={`/exercices/${subject.id}`} className="btn bg-white text-slate-800 hover:bg-white/90">
            <PencilLine size={16} /> S&apos;entraîner
          </Link>
          <Link href={`/cartes-mentales?matiere=${subject.id}`} className="btn bg-white/15 hover:bg-white/25">
            <Brain size={16} /> Carte mentale
          </Link>
          <button onClick={() => window.print()} className="btn bg-white/15 hover:bg-white/25">
            <Printer size={16} /> Imprimer
          </button>
        </div>
      </header>

      {/* Cours synthétique */}
      <section className="grid gap-4 md:grid-cols-2">
        {fiche.cours.map((sec, i) => (
          <div key={sec.title} className="card animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="grid h-7 w-7 place-items-center rounded-lg text-sm text-white" style={{ background: subject.color }}>
                {i + 1}
              </span>
              {sec.title}
            </h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
              {sec.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: subject.color }} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Définitions */}
        <section className="card">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <BookMarked size={20} className="text-brand-600" /> Définitions importantes
          </h2>
          <dl className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {fiche.definitions.map((d) => (
              <div key={d.term} className="py-2.5">
                <dt className="font-bold text-brand-700 dark:text-brand-100">{d.term}</dt>
                <dd className="text-[15px] text-slate-700 dark:text-slate-300">{d.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Dates / formules */}
        <section className="card">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Sigma size={20} className="text-accent-500" /> {fiche.keyItemsTitle}
          </h2>
          <ul className="mt-3 space-y-2">
            {fiche.keyItems.map((k) => (
              <li key={k.label} className="flex flex-col rounded-xl bg-accent-500/5 px-3 py-2 sm:flex-row sm:gap-3">
                <span className="shrink-0 font-extrabold text-accent-600 sm:w-48">{k.label}</span>
                <span className="text-[15px]">{k.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Méthodes */}
      <section className="card">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <ListChecks size={20} className="text-green-600" /> Méthodes
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {fiche.methodes.map((m) => (
            <div key={m.title} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="font-bold">{m.title}</h3>
              <ol className="mt-2 space-y-1.5 text-[15px]">
                {m.steps.map((s, i) => (
                  <li key={s} className="flex gap-2">
                    <span className="font-bold text-green-600">{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Astuces */}
      <section className="card border-amber-300/60 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/5">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Lightbulb size={20} className="text-amber-500" /> Astuces
        </h2>
        <ul className="mt-2 space-y-1.5 text-[15px]">
          {fiche.astuces.map((a) => (
            <li key={a}>💡 {a}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
