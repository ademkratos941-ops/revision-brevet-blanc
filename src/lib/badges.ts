/**
 * Badges et récompenses, calculés à partir de la progression.
 */
import type { Progress } from "./types";
import { SUBJECTS } from "@/data/subjects";

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlocked: boolean;
  /** Progression vers le badge (0 à 1). */
  progress: number;
}

export function streak(days: string[]): number {
  const set = new Set(days);
  let count = 0;
  const d = new Date();
  // Si l'élève n'a pas encore révisé aujourd'hui, la série d'hier compte encore.
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function computeBadges(p: Progress): Badge[] {
  const exams = p.attempts.filter((a) => a.kind !== "exercice");
  const bb = p.attempts.filter((a) => a.kind === "brevet-blanc");
  const best = Math.max(0, ...exams.map((a) => a.on20));
  const subjectsTouched = new Set(p.attempts.map((a) => a.subject).filter(Boolean));
  const s = streak(p.activeDays);

  const mk = (id: string, name: string, emoji: string, description: string, value: number, goal: number): Badge => ({
    id,
    name,
    emoji,
    description,
    unlocked: value >= goal,
    progress: Math.min(1, value / goal),
  });

  return [
    mk("first", "Premiers pas", "🚀", "Réussir ton premier exercice", p.doneExercises.length, 1),
    mk("ten", "Travailleur", "💪", "Réussir 10 exercices différents", p.doneExercises.length, 10),
    mk("thirty", "Machine à réviser", "🤖", "Réussir 30 exercices différents", p.doneExercises.length, 30),
    mk("fiches", "Bibliothécaire", "📚", "Lire les fiches des 7 matières", p.readFiches.length, SUBJECTS.length),
    mk("explorer", "Touche-à-tout", "🧭", "S'entraîner dans 5 matières", subjectsTouched.size, 5),
    mk("bb", "Candidat", "🎓", "Terminer un brevet blanc complet", bb.length, 1),
    mk("mention", "Mention Très bien", "🏅", "Obtenir au moins 16/20 à une évaluation", best, 16),
    mk("perfect", "Sans faute", "💯", "Obtenir 20/20 à une évaluation", best, 20),
    mk("streak3", "Régulier", "🔥", "Réviser 3 jours d'affilée", s, 3),
    mk("streak7", "Inarrêtable", "⚡", "Réviser 7 jours d'affilée", s, 7),
    mk("daily", "Rituel quotidien", "📅", "Terminer 5 révisions du jour", p.dailyDone.length, 5),
  ];
}

/** Points d'expérience gagnés : 10 XP par point obtenu (arrondi). */
export function xpFor(earned: number): number {
  return Math.round(earned * 10);
}
