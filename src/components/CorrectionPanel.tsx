"use client";

/**
 * Correction détaillée : score, explication, erreurs fréquentes, conseil de progression,
 * réponse modèle (rédaction) et accès à l'assistant IA.
 */
import { AlertTriangle, BookOpenCheck, Lightbulb, Medal } from "lucide-react";
import type { Exercise, ExerciseResult } from "@/lib/types";
import { percent } from "@/lib/scoring";
import { LevelBadge } from "./ui";
import { AiAssistant } from "./AiAssistant";

export function CorrectionPanel({ ex, result }: { ex: Exercise; result: ExerciseResult }) {
  const pct = percent(result.earned, result.max);
  const perfect = result.earned >= result.max;

  return (
    <div className="mt-4 space-y-3 animate-fade-up">
      <div
        className={`flex flex-wrap items-center gap-3 rounded-xl p-3 ${
          perfect ? "bg-green-50 dark:bg-green-500/10" : pct >= 50 ? "bg-amber-50 dark:bg-amber-500/10" : "bg-red-50 dark:bg-red-500/10"
        }`}
      >
        <Medal className={perfect ? "text-green-600" : pct >= 50 ? "text-amber-500" : "text-red-500"} />
        <p className="font-extrabold">
          {perfect ? "Bravo, c'est parfait !" : pct >= 50 ? "Pas mal, presque !" : "Ce n'est pas encore ça."}{" "}
          <span className="font-semibold">
            {String(result.earned).replace(".", ",")} / {result.max} pt{result.max > 1 ? "s" : ""}
          </span>
        </p>
        <span className="ml-auto">
          <LevelBadge pct={pct} />
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
        <h4 className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-100">
          <BookOpenCheck size={18} /> Correction détaillée
        </h4>
        <p className="mt-1 leading-relaxed">{ex.correction}</p>
        {ex.type === "redaction" && (
          <div className="mt-3 rounded-lg bg-brand-50 p-3 text-[15px] leading-relaxed dark:bg-brand-900/30">
            <p className="mb-1 text-sm font-bold text-brand-700 dark:text-brand-100">Exemple de réponse attendue</p>
            {ex.modelAnswer}
            <p className="mt-2 text-xs text-slate-500">
              La note de rédaction est indicative (longueur + notions attendues). Compare ta copie au modèle pour t&apos;auto-évaluer.
            </p>
          </div>
        )}
      </div>

      {!perfect && ex.commonErrors && (
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 dark:border-red-500/30 dark:bg-red-500/5">
          <h4 className="flex items-center gap-2 font-bold text-red-700 dark:text-red-400">
            <AlertTriangle size={18} /> Explication de l&apos;erreur
          </h4>
          <p className="mt-1">{ex.commonErrors}</p>
        </div>
      )}

      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-500/30 dark:bg-amber-500/5">
        <h4 className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400">
          <Lightbulb size={18} /> Conseil de progression
        </h4>
        <p className="mt-1">{ex.tip}</p>
      </div>

      <AiAssistant ex={ex} result={result} />
    </div>
  );
}
