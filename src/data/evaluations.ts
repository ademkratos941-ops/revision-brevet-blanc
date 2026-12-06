import type { Evaluation, SubjectId } from "@/lib/types";
import { EXERCISES, chaptersOf, exercisesBySubject } from "./exercises";
import { SUBJECTS, SCIENCE_SUBJECTS } from "./subjects";

/** Brevets blancs complets : reprennent la structure de l'examen (français, maths, HG-EMC, sciences). */
export const BREVETS_BLANCS: Evaluation[] = [
  {
    id: "bb-1",
    kind: "brevet-blanc",
    title: "Brevet blanc n°1",
    description: "Sujet complet : français, mathématiques, histoire-géographie-EMC, SVT et physique-chimie.",
    durationMin: 60,
    exerciseIds: [
      "fr-gram-1", "fr-style-1", "fr-gram-3", "fr-comp-1",
      "ma-calc-1", "ma-calc-2", "ma-geo-1", "ma-stat-2", "ma-fonc-1",
      "hg-guerres-1", "hg-guerres-2", "hg-monde-1", "emc-rep-1", "emc-laic-1",
      "svt-gen-1", "svt-imm-1", "pc-mvt-1", "pc-mat-1",
    ],
  },
  {
    id: "bb-2",
    kind: "brevet-blanc",
    title: "Brevet blanc n°2",
    description: "Sujet complet avec rédaction : français, maths, histoire-géo-EMC, physique-chimie et technologie.",
    durationMin: 75,
    exerciseIds: [
      "fr-gram-2", "fr-style-2", "fr-redac-1",
      "ma-calc-3", "ma-geo-2", "ma-geo-3", "ma-stat-1", "ma-fonc-2",
      "hg-france-1", "hg-geo-1", "hg-guerres-3", "emc-cit-1",
      "pc-elec-1", "pc-elec-2", "te-chaine-1", "te-prog-1",
    ],
  },
];

/** Un mini-test par chapitre, construit automatiquement à partir de la banque d'exercices. */
export const MINI_TESTS: Evaluation[] = SUBJECTS.flatMap((s) =>
  chaptersOf(s.id).map((chapter) => {
    const ids = exercisesBySubject(s.id).filter((e) => e.chapter === chapter).map((e) => e.id);
    return {
      id: `mini-${s.id}-${slug(chapter)}`,
      kind: "mini-test" as const,
      title: `${s.short} — ${chapter}`,
      description: `${ids.length} exercice(s) sur le chapitre « ${chapter} ».`,
      durationMin: Math.max(5, ids.length * 4),
      exerciseIds: ids,
      subject: s.id,
    };
  }),
);

export const ALL_EVALUATIONS: Evaluation[] = [...BREVETS_BLANCS, ...MINI_TESTS];

export function getEvaluation(id: string): Evaluation | undefined {
  return ALL_EVALUATIONS.find((e) => e.id === id);
}

export function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* ------------------------------------------------------------------ */
/* Générateur de sujets                                                */
/* ------------------------------------------------------------------ */

export interface GeneratorOptions {
  subjects: SubjectId[];
  /** Nombre d'exercices par matière. */
  perSubject: number;
  /** Inclure les exercices de rédaction (plus longs). */
  includeRedaction: boolean;
  seed?: number;
}

/** Générateur pseudo-aléatoire déterministe (mulberry32) pour pouvoir partager un sujet via son « code ». */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Construit un sujet de brevet aléatoire. Le même code (seed) redonne le même sujet. */
export function generateSubject(opts: GeneratorOptions): Evaluation {
  const seed = opts.seed ?? Math.floor(Math.random() * 1_000_000);
  const rand = rng(seed);
  const ids: string[] = [];
  for (const sub of opts.subjects) {
    const pool = EXERCISES.filter(
      (e) => e.subject === sub && (opts.includeRedaction || e.type !== "redaction"),
    );
    const shuffled = [...pool].sort(() => rand() - 0.5);
    ids.push(...shuffled.slice(0, opts.perSubject).map((e) => e.id));
  }
  const minutes = ids.reduce((m, id) => {
    const ex = EXERCISES.find((e) => e.id === id)!;
    return m + (ex.type === "redaction" ? 12 : 3);
  }, 0);
  return {
    id: `gen-${seed}-${opts.subjects.join(".")}-${opts.perSubject}-${opts.includeRedaction ? 1 : 0}`,
    kind: "genere",
    title: `Sujet généré n°${seed}`,
    description: `${ids.length} exercices : ${opts.subjects.map((s) => SUBJECTS.find((x) => x.id === s)?.short).join(", ")}.`,
    durationMin: Math.max(10, minutes),
    exerciseIds: ids,
  };
}

/** Retrouve un sujet généré à partir de son identifiant (lien partageable). */
export function parseGeneratedId(id: string): Evaluation | undefined {
  const m = id.match(/^gen-(\d+)-([a-z.\-]+)-(\d+)-([01])$/);
  if (!m) return undefined;
  const subjects = m[2].split(".").filter((s) => SUBJECTS.some((x) => x.id === s)) as SubjectId[];
  if (subjects.length === 0) return undefined;
  return generateSubject({ seed: Number(m[1]), subjects, perSubject: Number(m[3]), includeRedaction: m[4] === "1" });
}

export const DEFAULT_GENERATOR_SUBJECTS: SubjectId[] = ["francais", "maths", "histoire-geo", ...SCIENCE_SUBJECTS.slice(0, 2)];
