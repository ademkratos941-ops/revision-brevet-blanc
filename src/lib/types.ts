/**
 * Types partagés de l'application Révision Brevet Blanc.
 */

/** Identifiants des matières (l'anglais a été volontairement retiré). */
export type SubjectId =
  | "francais"
  | "maths"
  | "histoire-geo"
  | "emc"
  | "svt"
  | "physique-chimie"
  | "technologie";

/** Niveaux de classe du collège. */
export type Grade = "6e" | "5e" | "4e" | "3e";
export const GRADES: Grade[] = ["6e", "5e", "4e", "3e"];

export interface Subject {
  id: SubjectId;
  name: string;
  short: string;
  emoji: string;
  /** Couleur principale (hex) utilisée pour les cartes mentales et graphiques. */
  color: string;
  /** Classes Tailwind pour les pastilles. */
  badgeClass: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Fiches de révision                                                  */
/* ------------------------------------------------------------------ */

export interface FicheSection {
  title: string;
  /** Paragraphes ou puces du cours synthétique. */
  points: string[];
}

export interface Definition {
  term: string;
  meaning: string;
}

export interface KeyItem {
  /** Date, formule ou repère. */
  label: string;
  detail: string;
}

export interface Fiche {
  subject: SubjectId;
  /** Niveau de la fiche (3e par défaut). */
  grade?: Grade;
  intro: string;
  cours: FicheSection[];
  definitions: Definition[];
  /** Titre adapté : « Dates à retenir », « Formules à retenir »… */
  keyItemsTitle: string;
  keyItems: KeyItem[];
  methodes: { title: string; steps: string[] }[];
  astuces: string[];
}

/* ------------------------------------------------------------------ */
/* Cartes mentales                                                     */
/* ------------------------------------------------------------------ */

export interface MindNode {
  label: string;
  children?: MindNode[];
}

/* ------------------------------------------------------------------ */
/* Exercices                                                           */
/* ------------------------------------------------------------------ */

export type ExerciseType = "qcm" | "trous" | "vrai-faux" | "redaction" | "calcul";

interface BaseExercise {
  id: string;
  subject: SubjectId;
  chapter: string;
  type: ExerciseType;
  /** Niveau de classe (3e par défaut). */
  grade?: Grade;
  /** Énoncé de l'exercice. */
  prompt: string;
  /** Barème sur lequel l'exercice est noté. */
  points: number;
  difficulty: 1 | 2 | 3;
  /** Correction détaillée affichée après validation. */
  correction: string;
  /** Explication des erreurs fréquentes. */
  commonErrors?: string;
  /** Conseil de progression. */
  tip: string;
}

export interface QcmExercise extends BaseExercise {
  type: "qcm";
  choices: string[];
  /** Index de la bonne réponse. */
  answer: number;
}

export interface TrousExercise extends BaseExercise {
  type: "trous";
  /** Texte avec des trous notés « ___ ». */
  text: string;
  /** Pour chaque trou, liste des réponses acceptées (insensible à la casse/accents). */
  blanks: string[][];
}

export interface VraiFauxExercise extends BaseExercise {
  type: "vrai-faux";
  statements: { text: string; answer: boolean; why: string }[];
}

export interface RedactionExercise extends BaseExercise {
  type: "redaction";
  /** Mots ou notions attendus : servent à la notation automatique indicative. */
  keywords: string[];
  minWords: number;
  modelAnswer: string;
}

export interface CalculExercise extends BaseExercise {
  type: "calcul";
  /** Réponse numérique attendue. */
  answer: number;
  /** Tolérance absolue acceptée. */
  tolerance: number;
  unit?: string;
}

export type Exercise =
  | QcmExercise
  | TrousExercise
  | VraiFauxExercise
  | RedactionExercise
  | CalculExercise;

/** Résultat de la correction d'un exercice. */
export interface ExerciseResult {
  exerciseId: string;
  earned: number;
  max: number;
  /** Détail par sous-question (trous, vrai/faux…). */
  details?: boolean[];
  /** Correction rédigée par le professeur IA (rédactions). */
  teacher?: TeacherFeedback;
  /** Réponse brute de l'élève (pour l'historique et l'assistant IA). */
  given: string;
}

/* ------------------------------------------------------------------ */
/* Évaluations                                                         */
/* ------------------------------------------------------------------ */

export type EvaluationKind = "brevet-blanc" | "mini-test" | "genere" | "bilan";

export interface Evaluation {
  id: string;
  kind: EvaluationKind;
  title: string;
  description: string;
  /** Durée conseillée en minutes (chronomètre). */
  durationMin: number;
  exerciseIds: string[];
  subject?: SubjectId;
  grade?: Grade;
}

export type Level = "Insuffisant" | "Fragile" | "Satisfaisant" | "Très bonne maîtrise";

/* ------------------------------------------------------------------ */
/* Progression                                                         */
/* ------------------------------------------------------------------ */

export interface Attempt {
  id: string;
  date: string; // ISO
  kind: EvaluationKind | "exercice";
  refId: string;
  title: string;
  subject?: SubjectId;
  earned: number;
  max: number;
  /** Note ramenée sur 20. */
  on20: number;
  durationSec?: number;
}

export interface Progress {
  attempts: Attempt[];
  /** Exercices déjà réussis au moins une fois. */
  doneExercises: string[];
  /** Fiches consultées. */
  readFiches: SubjectId[];
  /** Jours (YYYY-MM-DD) où l'élève a révisé : sert à la série. */
  activeDays: string[];
  /** Dates de révision du jour terminées. */
  dailyDone: string[];
  /** Dernières notes saisies dans le calculateur. */
  calculator?: Record<string, number | null>;
  xp: number;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  classe: string;
  college?: string;
  avatar: string;
  createdAt: string;
}

/** Correction « comme un vrai professeur » renvoyée par l'IA pour une rédaction. */
export interface TeacherFeedback {
  note: number;
  sur: number;
  appreciation: string;
  pointsForts: string[];
  aAmeliorer: string[];
  orthographe: string[];
  conseil: string;
  /** "ia" si un vrai modèle a corrigé, "auto" sinon. */
  source: "ia" | "auto";
}
