/**
 * Correction automatique des exercices.
 */
import type { Exercise, ExerciseResult } from "./types";
import { normalize, parseNumber } from "./scoring";

/** Réponse saisie par l'élève, selon le type d'exercice. */
export type Answer =
  | { type: "qcm"; value: number | null }
  | { type: "trous"; value: string[] }
  | { type: "vrai-faux"; value: (boolean | null)[] }
  | { type: "redaction"; value: string }
  | { type: "calcul"; value: string };

export function emptyAnswer(ex: Exercise): Answer {
  switch (ex.type) {
    case "qcm":
      return { type: "qcm", value: null };
    case "trous":
      return { type: "trous", value: ex.blanks.map(() => "") };
    case "vrai-faux":
      return { type: "vrai-faux", value: ex.statements.map(() => null) };
    case "redaction":
      return { type: "redaction", value: "" };
    case "calcul":
      return { type: "calcul", value: "" };
  }
}

export function isAnswered(a: Answer): boolean {
  switch (a.type) {
    case "qcm":
      return a.value !== null;
    case "trous":
      return a.value.some((v) => v.trim() !== "");
    case "vrai-faux":
      return a.value.some((v) => v !== null);
    default:
      return a.value.trim() !== "";
  }
}

export function countWords(s: string): number {
  return s.trim() === "" ? 0 : s.trim().split(/\s+/).length;
}

/**
 * Note un exercice.
 * - QCM et calcul : tout ou rien.
 * - Trous et vrai/faux : points répartis par élément.
 * - Rédaction : notation indicative (longueur + notions attendues) ; le modèle de réponse
 *   permet ensuite à l'élève de s'auto-évaluer.
 */
export function grade(ex: Exercise, a: Answer): ExerciseResult {
  const base = { exerciseId: ex.id, max: ex.points };
  switch (ex.type) {
    case "qcm": {
      const v = a.type === "qcm" ? a.value : null;
      const ok = v === ex.answer;
      return { ...base, earned: ok ? ex.points : 0, details: [ok], given: v === null ? "" : ex.choices[v] };
    }
    case "trous": {
      const vals = a.type === "trous" ? a.value : [];
      const details = ex.blanks.map((accepted, i) =>
        accepted.some((acc) => normalize(acc) === normalize(vals[i] ?? "")),
      );
      const earned = round((details.filter(Boolean).length / ex.blanks.length) * ex.points);
      return { ...base, earned, details, given: vals.join(" | ") };
    }
    case "vrai-faux": {
      const vals = a.type === "vrai-faux" ? a.value : [];
      const details = ex.statements.map((s, i) => vals[i] === s.answer);
      const earned = round((details.filter(Boolean).length / ex.statements.length) * ex.points);
      return {
        ...base,
        earned,
        details,
        given: vals.map((v) => (v === null ? "—" : v ? "Vrai" : "Faux")).join(", "),
      };
    }
    case "calcul": {
      const raw = a.type === "calcul" ? a.value : "";
      const n = parseNumber(raw);
      const ok = n !== null && Math.abs(n - ex.answer) <= ex.tolerance + 1e-9;
      return { ...base, earned: ok ? ex.points : 0, details: [ok], given: raw };
    }
    case "redaction": {
      const text = a.type === "redaction" ? a.value : "";
      const words = countWords(text);
      const norm = normalize(text);
      const found = ex.keywords.filter((k) => norm.includes(normalize(k)));
      // 40 % pour la longueur, 60 % pour les notions (au moins la moitié des mots-clés = maximum).
      const lengthScore = Math.min(1, words / ex.minWords);
      const notionScore = Math.min(1, found.length / Math.max(1, Math.ceil(ex.keywords.length / 2)));
      const earned = round((0.4 * lengthScore + 0.6 * notionScore) * ex.points);
      return { ...base, earned, details: ex.keywords.map((k) => found.includes(k)), given: text };
    }
  }
}

function round(n: number) {
  return Math.round(n * 2) / 2; // demi-points
}
