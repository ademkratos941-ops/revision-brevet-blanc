"use client";

/**
 * Générateur de sujets de brevet : sujet aléatoire selon les matières choisies.
 * Chaque sujet a un lien unique et partageable.
 */
import Link from "next/link";
import { useState } from "react";
import { Play, RefreshCw, Wand2 } from "lucide-react";
import type { Evaluation, SubjectId } from "@/lib/types";
import { DEFAULT_GENERATOR_SUBJECTS, generateSubject } from "@/data/evaluations";
import { EXERCISE_MAP, TYPE_LABELS } from "@/data/exercises";
import { SUBJECTS, SUBJECT_MAP } from "@/data/subjects";
import { PageHeader, SubjectChip } from "@/components/ui";
import { GradePicker } from "@/components/GradePicker";
import { useApp } from "@/lib/store";
import { AiQuestions } from "@/components/AiQuestions";

export default function GenerateurPage() {
  const [subjects, setSubjects] = useState<SubjectId[]>(DEFAULT_GENERATOR_SUBJECTS);
  const [perSubject, setPerSubject] = useState(3);
  const [includeRedaction, setIncludeRedaction] = useState(true);
  const [subject, setSubject] = useState<Evaluation | null>(null);
  const { grade } = useApp();

  const toggle = (id: SubjectId) => setSubjects((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const generate = () => setSubject(generateSubject({ subjects, perSubject, includeRedaction, grade }));

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader icon={Wand2} title="Générateur de sujets" subtitle={`Compose un sujet aléatoire de ${grade}, différent à chaque fois.`}>
        <GradePicker />
      </PageHeader>

      <div className="card space-y-5">
        <div>
          <p className="label">Matières</p>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => {
              const on = subjects.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggle(s.id)}
                  className={`btn !py-1.5 ${on ? "text-white" : "btn-ghost"}`}
                  style={on ? { background: s.color } : undefined}
                >
                  {s.emoji} {s.short}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Astuce : au brevet, l&apos;épreuve de sciences porte sur 2 disciplines parmi SVT, physique-chimie et technologie.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="per">Exercices par matière : {perSubject}</label>
            <input id="per" type="range" min={1} max={6} value={perSubject} onChange={(e) => setPerSubject(Number(e.target.value))} className="w-full accent-orange-500" />
          </div>
          <label className="flex cursor-pointer items-center gap-2 self-end text-sm font-semibold">
            <input type="checkbox" checked={includeRedaction} onChange={(e) => setIncludeRedaction(e.target.checked)} className="h-4 w-4 accent-orange-500" />
            Inclure des exercices de rédaction
          </label>
        </div>

        <button className="btn-accent w-full text-base" disabled={subjects.length === 0} onClick={generate}>
          <Wand2 size={18} /> Générer un sujet
        </button>
      </div>

      {subject && (
        <div className="card mt-5 animate-fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-extrabold">{subject.title}</h2>
            <span className="text-sm text-slate-500">
              · {subject.exerciseIds.length} exercices · {subject.durationMin} min
            </span>
          </div>
          <ol className="mt-4 space-y-2">
            {subject.exerciseIds.map((id, i) => {
              const ex = EXERCISE_MAP[id];
              return (
                <li key={id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/50">
                  <span className="font-bold text-slate-400">{i + 1}</span>
                  <SubjectChip subject={SUBJECT_MAP[ex.subject]} />
                  <span className="min-w-0 flex-1 truncate">{ex.prompt}</span>
                  <span className="hidden text-xs text-slate-500 sm:inline">{TYPE_LABELS[ex.type]}</span>
                </li>
              );
            })}
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={`/evaluations/${subject.id}`} className="btn-primary">
              <Play size={16} /> Passer ce sujet
            </Link>
            <button className="btn-ghost" onClick={generate}>
              <RefreshCw size={16} /> Un autre sujet
            </button>
          </div>
        </div>
      )}
      <AiQuestions />
    </div>
  );
}
