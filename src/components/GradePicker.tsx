"use client";

/** Sélecteur du niveau de classe (6e, 5e, 4e, 3e). */
import { GRADES } from "@/lib/types";
import { useApp } from "@/lib/store";

export function GradePicker({ compact = false }: { compact?: boolean }) {
  const { grade, setGrade } = useApp();
  return (
    <div
      role="radiogroup"
      aria-label="Niveau de classe"
      className={`inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 ${compact ? "" : "shadow-inner"}`}
    >
      {GRADES.map((g) => (
        <button
          key={g}
          role="radio"
          aria-checked={grade === g}
          onClick={() => {
            setGrade(g);
            navigator.vibrate?.(10);
          }}
          className={`rounded-lg font-extrabold transition-all duration-200 active:scale-90 ${compact ? "px-2 py-1 text-xs" : "px-3.5 py-1.5 text-sm"} ${
            grade === g ? "bg-white text-brand-700 shadow dark:bg-brand-600 dark:text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
