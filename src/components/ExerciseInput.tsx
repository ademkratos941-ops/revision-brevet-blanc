"use client";

/**
 * Zone de réponse d'un exercice, adaptée à son type.
 * Quand `result` est fourni, l'exercice est corrigé : les réponses sont colorées.
 */
import { Check, X } from "lucide-react";
import type { Exercise, ExerciseResult } from "@/lib/types";
import { countWords, type Answer } from "@/lib/grading";

export function ExerciseInput({
  ex,
  answer,
  onChange,
  result,
}: {
  ex: Exercise;
  answer: Answer;
  onChange: (a: Answer) => void;
  result?: ExerciseResult;
}) {
  const locked = !!result;

  switch (ex.type) {
    /* ------------------------------ QCM ------------------------------ */
    case "qcm": {
      const value = answer.type === "qcm" ? answer.value : null;
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {ex.choices.map((c, i) => {
            const selected = value === i;
            const isGood = locked && i === ex.answer;
            const isBad = locked && selected && i !== ex.answer;
            return (
              <button
                key={i}
                type="button"
                disabled={locked}
                onClick={() => onChange({ type: "qcm", value: i })}
                className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left font-semibold transition ${
                  isGood
                    ? "border-green-500 bg-green-50 dark:bg-green-500/10"
                    : isBad
                      ? "border-red-500 bg-red-50 dark:bg-red-500/10"
                      : selected
                        ? "border-brand-500 bg-brand-50 dark:bg-brand-900/30"
                        : "border-slate-200 hover:border-brand-500/50 dark:border-slate-700"
                }`}
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm ${
                    selected ? "bg-brand-600 text-white" : "bg-slate-100 dark:bg-slate-800"
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{c}</span>
                {isGood && <Check className="text-green-600" size={18} />}
                {isBad && <X className="text-red-600" size={18} />}
              </button>
            );
          })}
        </div>
      );
    }

    /* --------------------------- Texte à trous --------------------------- */
    case "trous": {
      const values = answer.type === "trous" ? answer.value : [];
      const parts = ex.text.split("___");
      return (
        <p className="text-[17px] leading-[2.6]">
          {parts.map((part, i) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 && (
                <span className="inline-flex items-center gap-1 align-middle">
                  <input
                    aria-label={`Trou ${i + 1}`}
                    disabled={locked}
                    value={values[i] ?? ""}
                    onChange={(e) => {
                      const next = [...values];
                      next[i] = e.target.value;
                      onChange({ type: "trous", value: next });
                    }}
                    className={`mx-1 w-36 rounded-lg border-2 bg-white px-2 py-1 text-center font-semibold outline-none dark:bg-slate-900 ${
                      locked
                        ? result?.details?.[i]
                          ? "border-green-500 text-green-700"
                          : "border-red-500 text-red-700"
                        : "border-dashed border-brand-500/60 focus:border-solid focus:border-brand-600"
                    }`}
                  />
                  {locked && !result?.details?.[i] && (
                    <span className="rounded bg-green-100 px-1.5 text-sm font-bold text-green-800 dark:bg-green-500/20 dark:text-green-300">
                      {ex.blanks[i][0]}
                    </span>
                  )}
                </span>
              )}
            </span>
          ))}
        </p>
      );
    }

    /* ----------------------------- Vrai / Faux ----------------------------- */
    case "vrai-faux": {
      const values = answer.type === "vrai-faux" ? answer.value : [];
      return (
        <ul className="space-y-3">
          {ex.statements.map((s, i) => {
            const v = values[i];
            const ok = result?.details?.[i];
            return (
              <li
                key={i}
                className={`rounded-xl border-2 p-3 ${
                  locked ? (ok ? "border-green-500/60" : "border-red-500/60") : "border-slate-200 dark:border-slate-700"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <p className="flex-1 font-medium">{s.text}</p>
                  <div className="flex gap-2">
                    {[true, false].map((b) => (
                      <button
                        key={String(b)}
                        type="button"
                        disabled={locked}
                        onClick={() => {
                          const next = [...values];
                          next[i] = b;
                          onChange({ type: "vrai-faux", value: next });
                        }}
                        className={`rounded-lg px-4 py-1.5 text-sm font-bold transition ${
                          v === b
                            ? b
                              ? "bg-green-600 text-white"
                              : "bg-red-600 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {b ? "Vrai" : "Faux"}
                      </button>
                    ))}
                  </div>
                </div>
                {locked && (
                  <p className={`mt-2 text-sm ${ok ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}>
                    {ok ? "✔" : "✘"} Réponse : <b>{s.answer ? "Vrai" : "Faux"}</b> — {s.why}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      );
    }

    /* ------------------------------ Rédaction ------------------------------ */
    case "redaction": {
      const value = answer.type === "redaction" ? answer.value : "";
      const words = countWords(value);
      return (
        <div>
          <textarea
            disabled={locked}
            value={value}
            onChange={(e) => onChange({ type: "redaction", value: e.target.value })}
            rows={8}
            placeholder="Rédige ta réponse ici…"
            className="input resize-y leading-relaxed"
          />
          <p className={`mt-1 text-right text-sm ${words >= ex.minWords ? "text-green-600" : "text-slate-500"}`}>
            {words} / {ex.minWords} mots minimum
          </p>
          {locked && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="text-sm font-semibold">Notions attendues :</span>
              {ex.keywords.map((k, i) => (
                <span
                  key={k}
                  className={`chip ${result?.details?.[i] ? "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}
                >
                  {result?.details?.[i] ? "✔" : "○"} {k}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    }

    /* ------------------------------- Calcul ------------------------------- */
    case "calcul": {
      const value = answer.type === "calcul" ? answer.value : "";
      const ok = result?.details?.[0];
      return (
        <div className="flex flex-wrap items-center gap-3">
          <input
            inputMode="decimal"
            disabled={locked}
            value={value}
            onChange={(e) => onChange({ type: "calcul", value: e.target.value })}
            placeholder="Ta réponse"
            className={`input !w-48 text-lg font-bold ${locked ? (ok ? "!border-green-500" : "!border-red-500") : ""}`}
          />
          {ex.unit && <span className="font-semibold text-slate-600 dark:text-slate-400">{ex.unit}</span>}
          {locked && !ok && (
            <span className="rounded-lg bg-green-100 px-3 py-1.5 font-bold text-green-800 dark:bg-green-500/20 dark:text-green-300">
              Réponse attendue : {String(ex.answer).replace(".", ",")} {ex.unit}
            </span>
          )}
        </div>
      );
    }
  }
}
