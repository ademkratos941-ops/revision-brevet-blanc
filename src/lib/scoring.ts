/**
 * Notation : niveaux de maîtrise et calcul de la note du Diplôme national du brevet.
 *
 * Règles du DNB à partir de la session 2026 (vérifiées en décembre 2026,
 * sources : éduscol, CNED, digischool) :
 *  - Note finale sur 20 = 40 % contrôle continu + 60 % épreuves terminales.
 *  - Contrôle continu = moyenne des moyennes annuelles de 3e (toutes matières, même coefficient).
 *  - Épreuves terminales (coefficients) : Français 2, Mathématiques 2,
 *    Histoire-géographie 1,5, EMC 0,5, Sciences 2, Oral 2 (total 10).
 *  - Diplôme obtenu si note finale ≥ 10/20.
 *  - Mentions : AB ≥ 12, B ≥ 14, TB ≥ 16, TB avec félicitations du jury ≥ 18.
 *  - Fin du barème sur 800 points.
 */
import type { Level } from "./types";

/** Seuils (en %) des quatre niveaux de maîtrise affichés à l'élève. */
export const LEVELS: { level: Level; min: number; color: string; emoji: string; message: string }[] = [
  { level: "Très bonne maîtrise", min: 80, color: "#16a34a", emoji: "🏆", message: "Excellent travail, tu maîtrises ce chapitre !" },
  { level: "Satisfaisant", min: 60, color: "#2563eb", emoji: "👍", message: "Bonne maîtrise, quelques points à consolider." },
  { level: "Fragile", min: 40, color: "#f97316", emoji: "⚠️", message: "Des bases sont là, mais il faut revoir la fiche." },
  { level: "Insuffisant", min: 0, color: "#dc2626", emoji: "📚", message: "Reprends la fiche de cours puis refais les exercices." },
];

export function percent(earned: number, max: number): number {
  if (max <= 0) return 0;
  return Math.round((earned / max) * 1000) / 10;
}

export function levelFor(pct: number) {
  return LEVELS.find((l) => pct >= l.min) ?? LEVELS[LEVELS.length - 1];
}

export function on20(earned: number, max: number): number {
  if (max <= 0) return 0;
  return Math.round((earned / max) * 200) / 10;
}

/* ------------------------------------------------------------------ */
/* Calculateur DNB                                                     */
/* ------------------------------------------------------------------ */

export interface DnbEpreuve {
  key: string;
  label: string;
  coef: number;
  /** Champ demandé explicitement dans le calculateur. */
  main: boolean;
}

export const DNB_EPREUVES: DnbEpreuve[] = [
  { key: "francais", label: "Français", coef: 2, main: true },
  { key: "maths", label: "Mathématiques", coef: 2, main: true },
  { key: "histoire-geo", label: "Histoire-Géographie", coef: 1.5, main: true },
  { key: "sciences", label: "Sciences", coef: 2, main: true },
  { key: "emc", label: "EMC", coef: 0.5, main: false },
  { key: "oral", label: "Oral", coef: 2, main: false },
];

export const CC_WEIGHT = 0.4;
export const EXAM_WEIGHT = 0.6;

export interface DnbResult {
  /** Moyenne générale (non pondérée) des notes saisies. */
  moyenneGenerale: number;
  /** Total des points pondérés (somme note × coefficient). */
  totalPoints: number;
  /** Total maximal possible avec les épreuves saisies. */
  totalMax: number;
  /** Moyenne pondérée des épreuves terminales /20. */
  moyenneEpreuves: number;
  /** Contrôle continu utilisé /20 (saisi ou estimé). */
  controleContinu: number;
  ccEstime: boolean;
  /** Estimation de la note finale du brevet /20. */
  noteFinale: number;
  pourcentage: number;
  admis: boolean;
  mention: string;
  /** Points manquants (sur la note finale /20) pour la mention suivante. */
  prochainPalier?: { mention: string; manque: number };
}

export const MENTIONS = [
  { min: 18, label: "Très bien avec félicitations du jury" },
  { min: 16, label: "Très bien" },
  { min: 14, label: "Bien" },
  { min: 12, label: "Assez bien" },
  { min: 10, label: "Admis (sans mention)" },
  { min: 0, label: "Non admis" },
];

const round1 = (n: number) => Math.round(n * 10) / 10;
const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Calcule les résultats à partir des notes saisies (sur 20, null si vide).
 * Si le contrôle continu n'est pas saisi, il est estimé par la moyenne générale des notes.
 */
export function computeDnb(
  notes: Record<string, number | null | undefined>,
  controleContinu?: number | null,
): DnbResult | null {
  const filled = DNB_EPREUVES.filter((e) => typeof notes[e.key] === "number" && !Number.isNaN(notes[e.key]));
  if (filled.length === 0) return null;

  const sumCoef = filled.reduce((s, e) => s + e.coef, 0);
  const totalPoints = filled.reduce((s, e) => s + (notes[e.key] as number) * e.coef, 0);
  const totalMax = sumCoef * 20;
  const moyenneEpreuves = totalPoints / sumCoef;
  const moyenneGenerale = filled.reduce((s, e) => s + (notes[e.key] as number), 0) / filled.length;

  const ccEstime = typeof controleContinu !== "number" || Number.isNaN(controleContinu);
  const cc = ccEstime ? moyenneGenerale : (controleContinu as number);

  const noteFinale = CC_WEIGHT * cc + EXAM_WEIGHT * moyenneEpreuves;
  const mention = MENTIONS.find((m) => noteFinale >= m.min)!.label;

  // Palier suivant
  const paliers = [...MENTIONS].filter((m) => m.min > 0).reverse(); // 10, 12, 14, 16, 18
  const next = paliers.find((m) => noteFinale < m.min);

  return {
    moyenneGenerale: round2(moyenneGenerale),
    totalPoints: round1(totalPoints),
    totalMax,
    moyenneEpreuves: round2(moyenneEpreuves),
    controleContinu: round2(cc),
    ccEstime,
    noteFinale: round2(noteFinale),
    pourcentage: round1((noteFinale / 20) * 100),
    admis: noteFinale >= 10,
    mention,
    prochainPalier: next ? { mention: next.label, manque: round2(next.min - noteFinale) } : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* Normalisation des réponses texte                                    */
/* ------------------------------------------------------------------ */

/** Supprime accents, majuscules, ponctuation et espaces superflus. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9,.\- ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Lit un nombre saisi en français (virgule décimale acceptée). */
export function parseNumber(s: string): number | null {
  const cleaned = s.replace(/\s/g, "").replace(",", ".");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}
