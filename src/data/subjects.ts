import type { Subject, SubjectId } from "@/lib/types";

/**
 * Les 7 matières révisées dans l'application.
 * Chaque matière possède sa couleur, réutilisée dans les cartes mentales et les graphiques.
 */
export const SUBJECTS: Subject[] = [
  {
    id: "francais",
    name: "Français",
    short: "Français",
    emoji: "📖",
    color: "#2563eb",
    badgeClass: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200",
    description: "Grammaire, conjugaison, figures de style, compréhension et rédaction.",
  },
  {
    id: "maths",
    name: "Mathématiques",
    short: "Maths",
    emoji: "📐",
    color: "#f97316",
    badgeClass: "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200",
    description: "Calcul, fonctions, géométrie, probabilités et statistiques.",
  },
  {
    id: "histoire-geo",
    name: "Histoire-Géographie",
    short: "Histoire-Géo",
    emoji: "🌍",
    color: "#b45309",
    badgeClass: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
    description: "Guerres mondiales, guerre froide, Ve République, territoires français.",
  },
  {
    id: "emc",
    name: "EMC",
    short: "EMC",
    emoji: "⚖️",
    color: "#7c3aed",
    badgeClass: "bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200",
    description: "Valeurs de la République, citoyenneté, laïcité et défense.",
  },
  {
    id: "svt",
    name: "SVT",
    short: "SVT",
    emoji: "🧬",
    color: "#16a34a",
    badgeClass: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200",
    description: "Génétique, immunité, évolution, planète Terre et écosystèmes.",
  },
  {
    id: "physique-chimie",
    name: "Physique-Chimie",
    short: "Physique-Chimie",
    emoji: "⚗️",
    color: "#0891b2",
    badgeClass: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-200",
    description: "Matière, mouvements, énergie, électricité et signaux.",
  },
  {
    id: "technologie",
    name: "Technologie",
    short: "Techno",
    emoji: "⚙️",
    color: "#db2777",
    badgeClass: "bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-200",
    description: "Objets techniques, chaîne d'information et d'énergie, programmation.",
  },
];

export const SUBJECT_MAP: Record<SubjectId, Subject> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s]),
) as Record<SubjectId, Subject>;

export function getSubject(id: string): Subject | undefined {
  return SUBJECT_MAP[id as SubjectId];
}

/** Matières regroupées sous l'épreuve « Sciences » du brevet. */
export const SCIENCE_SUBJECTS: SubjectId[] = ["svt", "physique-chimie", "technologie"];
