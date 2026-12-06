"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BookOpen, ClipboardCheck } from "lucide-react";
import type { ExerciseType, SubjectId } from "@/lib/types";
import { SUBJECT_MAP } from "@/data/subjects";
import { TYPE_LABELS, chaptersOf, exercisesBySubject } from "@/data/exercises";
import { miniTestId } from "@/data/evaluations";
import { useApp } from "@/lib/store";
import { GradePicker } from "./GradePicker";
import { ExerciseCard } from "./ExerciseCard";

/** Liste des exercices d'une matière, filtrable par chapitre et par type. */
export function ExerciseList({ subjectId }: { subjectId: SubjectId }) {
  const subject = SUBJECT_MAP[subjectId];
  const { grade } = useApp();
  const chapters = chaptersOf(subjectId, grade);
  const [chapterState, setChapter] = useState<string>("all");
  // Si on change de niveau, le chapitre choisi peut ne plus exister : on revient à « tous ».
  const chapter = chapterState === "all" || chapters.includes(chapterState) ? chapterState : "all";
  const [type, setType] = useState<ExerciseType | "all">("all");

  const list = useMemo(
    () =>
      exercisesBySubject(subjectId, grade).filter(
        (e) => (chapter === "all" || e.chapter === chapter) && (type === "all" || e.type === type),
      ),
    [subjectId, chapter, type, grade],
  );
  const types = [...new Set(exercisesBySubject(subjectId, grade).map((e) => e.type))];

  return (
    <div className="space-y-5">
      <Link href="/exercices" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
        <ArrowLeft size={16} /> Toutes les matières
      </Link>
      <header className="flex flex-wrap items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl text-2xl" style={{ background: subject.color + "22" }}>
          {subject.emoji}
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold">
            Exercices de {subject.name} · {grade}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">{list.length} exercice(s)</p>
        </div>
        <GradePicker />
        <Link href={`/fiches/${subjectId}`} className="btn-ghost">
          <BookOpen size={16} /> Fiche
        </Link>
        {chapter !== "all" && (
          <Link href={`/evaluations/${miniTestId(grade, subjectId, chapter)}`} className="btn-accent">
            <ClipboardCheck size={16} /> Mini-test noté
          </Link>
        )}
      </header>

      <div className="space-y-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["all", ...chapters].map((c) => (
            <button
              key={c}
              onClick={() => setChapter(c)}
              className={`btn shrink-0 !py-1.5 ${chapter === c ? "bg-brand-600 text-white" : "btn-ghost"}`}
            >
              {c === "all" ? "Tous les chapitres" : c}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(["all", ...types] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`chip shrink-0 px-3 py-1 ${
                type === t ? "bg-accent-500 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {t === "all" ? "Tous les types" : TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {list.map((ex, i) => (
          <ExerciseCard key={ex.id} ex={ex} index={i} />
        ))}
      </div>
    </div>
  );
}
