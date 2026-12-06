/**
 * Petites fonctions pour écrire les exercices de façon compacte.
 * Chaque fonction renvoie un exercice complet (type, barème, correction, conseil…).
 */
import type {
  CalculExercise,
  Grade,
  QcmExercise,
  RedactionExercise,
  SubjectId,
  TrousExercise,
  VraiFauxExercise,
} from "@/lib/types";

interface Common {
  id: string;
  subject: SubjectId;
  grade: Grade;
  chapter: string;
  correction: string;
  tip: string;
  commonErrors?: string;
  points?: number;
  difficulty?: 1 | 2 | 3;
}

export const qcm = (c: Common & { prompt: string; choices: string[]; answer: number }): QcmExercise => ({
  type: "qcm",
  points: 1,
  difficulty: 1,
  ...c,
});

export const trous = (c: Common & { prompt?: string; text: string; blanks: string[][] }): TrousExercise => ({
  type: "trous",
  prompt: c.prompt ?? "Complète le texte.",
  points: c.blanks.length,
  difficulty: 1,
  ...c,
});

export const vf = (c: Common & { prompt?: string; statements: { text: string; answer: boolean; why: string }[] }): VraiFauxExercise => ({
  type: "vrai-faux",
  prompt: c.prompt ?? "Vrai ou faux ?",
  points: c.statements.length,
  difficulty: 1,
  ...c,
});

export const calcul = (c: Common & { prompt: string; answer: number; tolerance?: number; unit?: string }): CalculExercise => ({
  type: "calcul",
  tolerance: 0,
  points: 2,
  difficulty: 2,
  ...c,
});

export const redac = (
  c: Common & { prompt: string; keywords: string[]; minWords: number; modelAnswer: string },
): RedactionExercise => ({
  type: "redaction",
  points: 6,
  difficulty: 3,
  ...c,
});
