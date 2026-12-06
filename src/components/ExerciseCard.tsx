"use client";

/**
 * Un exercice autonome : réponse → validation → correction détaillée → réessayer.
 */
import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import type { Exercise, ExerciseResult } from "@/lib/types";
import { emptyAnswer, grade, isAnswered, type Answer } from "@/lib/grading";
import { TYPE_LABELS } from "@/data/exercises";
import { useApp } from "@/lib/store";
import { ExerciseInput } from "./ExerciseInput";
import { CorrectionPanel } from "./CorrectionPanel";

export function ExerciseCard({ ex, index, onDone }: { ex: Exercise; index?: number; onDone?: (r: ExerciseResult) => void }) {
  const { progress, recordAttempt } = useApp();
  const [answer, setAnswer] = useState<Answer>(() => emptyAnswer(ex));
  const [result, setResult] = useState<ExerciseResult | undefined>();
  const already = progress.doneExercises.includes(ex.id);

  const submit = () => {
    const r = grade(ex, answer);
    setResult(r);
    recordAttempt(
      { kind: "exercice", refId: ex.id, title: ex.prompt.slice(0, 60), subject: ex.subject, earned: r.earned, max: r.max },
      r.earned >= r.max ? [ex.id] : [],
    );
    onDone?.(r);
  };

  const retry = () => {
    setAnswer(emptyAnswer(ex));
    setResult(undefined);
  };

  return (
    <div className="card animate-fade-up">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
        {index !== undefined && <span className="chip bg-brand-600 text-white">Exercice {index + 1}</span>}
        <span className="chip bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{TYPE_LABELS[ex.type]}</span>
        <span className="chip bg-accent-500/10 text-accent-600">{"★".repeat(ex.difficulty)}{"☆".repeat(3 - ex.difficulty)}</span>
        <span className="text-slate-500">{ex.points} pt{ex.points > 1 ? "s" : ""}</span>
        {already && (
          <span className="ml-auto inline-flex items-center gap-1 text-green-600">
            <CheckCircle2 size={14} /> Déjà réussi
          </span>
        )}
      </div>
      <p className="mb-4 text-[17px] font-semibold leading-relaxed">{ex.prompt}</p>

      <ExerciseInput ex={ex} answer={answer} onChange={setAnswer} result={result} />

      {!result ? (
        <button className="btn-primary mt-4 w-full sm:w-auto" onClick={submit} disabled={!isAnswered(answer)}>
          Valider ma réponse
        </button>
      ) : (
        <>
          <CorrectionPanel ex={ex} result={result} />
          <button className="btn-ghost mt-3" onClick={retry}>
            <RotateCcw size={16} /> Réessayer
          </button>
        </>
      )}
    </div>
  );
}
