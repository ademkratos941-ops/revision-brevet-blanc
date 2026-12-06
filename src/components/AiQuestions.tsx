"use client";

/** Questions inventées à la demande par l'IA (ou tirées de la banque sans clé IA). */
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import type { Exercise, SubjectId } from "@/lib/types";
import { SUBJECTS } from "@/data/subjects";
import { useApp } from "@/lib/store";
import { haptic } from "@/lib/fx";
import { ExerciseCard } from "./ExerciseCard";

export function AiQuestions() {
  const { grade } = useApp();
  const [subject, setSubject] = useState<SubjectId>("maths");
  const [theme, setTheme] = useState("");
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<Exercise[]>([]);
  const [mode, setMode] = useState<"ia" | "hors-ligne" | null>(null);

  const go = async () => {
    haptic(10);
    setLoading(true);
    try {
      const res = await fetch("/api/generer-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, grade, theme, count: 5 }),
      });
      const data = (await res.json()) as { exercises: Exercise[]; mode: "ia" | "hors-ligne" };
      setList(data.exercises);
      setMode(data.mode);
    } catch {
      setList([]);
      setMode("hors-ligne");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mt-6 overflow-hidden">
      <div className="-mx-5 -mt-5 mb-4 h-1.5 bg-gradient-to-r from-brand-500 via-violet-500 to-accent-500 bg-[length:200%_100%] animate-shine" />
      <h2 className="flex items-center gap-2 text-lg font-extrabold">
        <Sparkles className="text-violet-500" size={20} /> Questions inventées par l&apos;IA
      </h2>
      <p className="mt-1 text-sm text-slate-500">Choisis une matière (et un thème si tu veux) : l&apos;IA crée des questions nouvelles de niveau {grade}, avec leur correction.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]">
        <select className="input" value={subject} onChange={(e) => setSubject(e.target.value as SubjectId)} aria-label="Matière">
          {SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.emoji} {s.name}
            </option>
          ))}
        </select>
        <input className="input" placeholder="Thème (facultatif) : fractions, Révolution…" value={theme} onChange={(e) => setTheme(e.target.value)} maxLength={100} />
        <button className="btn-accent" onClick={go} disabled={loading}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} Créer
        </button>
      </div>
      {mode === "hors-ligne" && (
        <p className="mt-3 rounded-lg bg-slate-100 p-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Mode hors-ligne : questions tirées de la banque de l&apos;application. Ajoute la clé IA gratuite pour des questions toujours nouvelles.
        </p>
      )}
      {list.length > 0 && (
        <div className="mt-4 space-y-4">
          {list.map((ex, i) => (
            <ExerciseCard key={ex.id} ex={ex} index={i} />
          ))}
        </div>
      )}
      {mode && list.length === 0 && !loading && <p className="mt-3 text-sm text-slate-500">Aucune question disponible pour ce choix.</p>}
    </div>
  );
}
