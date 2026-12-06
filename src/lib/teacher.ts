/**
 * Correction de secours d'une rédaction, rédigée « comme un professeur »,
 * utilisée quand aucune IA n'est configurée (ou si l'IA ne répond pas).
 * Elle analyse la longueur, les notions attendues, l'organisation, les connecteurs et la ponctuation.
 */
import type { RedactionExercise, TeacherFeedback } from "./types";
import { countWords, grade } from "./grading";
import { normalize } from "./scoring";

const CONNECTEURS = [
  "d'abord", "ensuite", "enfin", "de plus", "cependant", "pourtant", "toutefois", "mais", "donc", "ainsi",
  "en effet", "car", "par exemple", "en conclusion", "finalement", "d'une part", "d'autre part", "alors", "puis", "soudain",
];

export function autoTeacher(ex: RedactionExercise, text: string): TeacherFeedback {
  const r = grade(ex, { type: "redaction", value: text });
  const words = countWords(text);
  const norm = normalize(text);
  const found = ex.keywords.filter((k) => norm.includes(normalize(k)));
  const missing = ex.keywords.filter((k) => !found.includes(k));
  const connecteurs = CONNECTEURS.filter((c) => norm.includes(normalize(c)));
  const sentences = text.split(/[.!?…]+/).map((s) => s.trim()).filter(Boolean);
  const paragraphs = text.split(/\n\s*\n|\n/).filter((p) => p.trim().length > 0).length;
  const noCapital = sentences.filter((s) => /^[a-zà-ÿ]/.test(s)).length;
  const longSentences = sentences.filter((s) => s.split(/\s+/).length > 40).length;

  const forts: string[] = [];
  const ameliorer: string[] = [];
  const ortho: string[] = [];

  if (words >= ex.minWords) forts.push(`Ta copie a une longueur suffisante (${words} mots).`);
  else ameliorer.push(`Ta copie est trop courte : ${words} mots pour ${ex.minWords} attendus. Développe davantage tes idées.`);
  if (found.length >= Math.ceil(ex.keywords.length / 2)) forts.push(`Tu mobilises bien les notions attendues (${found.slice(0, 4).join(", ")}).`);
  else if (found.length > 0) forts.push(`Tu utilises quelques notions utiles (${found.slice(0, 3).join(", ")}).`);
  if (missing.length > 0) ameliorer.push(`Il manque des notions importantes : ${missing.slice(0, 4).join(", ")}.`);
  if (connecteurs.length >= 3) forts.push(`Ton texte est bien articulé grâce aux connecteurs (${connecteurs.slice(0, 3).join(", ")}).`);
  else ameliorer.push("Utilise davantage de connecteurs logiques (d'abord, ensuite, cependant, en conclusion…) pour organiser ta pensée.");
  if (words > 80 && paragraphs < 2) ameliorer.push("Organise ta copie en paragraphes : va à la ligne à chaque nouvelle idée.");
  if (noCapital > 0) ortho.push(`${noCapital} phrase(s) ne commence(nt) pas par une majuscule.`);
  if (longSentences > 0) ortho.push("Certaines phrases sont trop longues : coupe-les pour gagner en clarté.");
  if (text.trim() && !/[.!?…»]$/.test(text.trim())) ortho.push("Termine ta dernière phrase par un point.");

  // Une copie beaucoup trop courte ne peut pas dépasser la moyenne.
  let note = r.earned;
  if (words < ex.minWords / 2) note = Math.min(note, Math.floor(r.max) / 2);
  const pct = r.max ? note / r.max : 0;
  const appreciation =
    pct >= 0.8
      ? "Très bonne copie : le propos est clair, complet et bien construit. Continue ainsi !"
      : pct >= 0.6
        ? "Copie satisfaisante : l'essentiel est là, mais certains points mériteraient d'être approfondis."
        : pct >= 0.4
          ? "Copie fragile : des idées intéressantes, mais il manque de la précision et du développement."
          : "Copie insuffisante : relis la consigne et la fiche de cours, puis reprends ta réponse en la développant.";

  return {
    note,
    sur: r.max,
    appreciation,
    pointsForts: forts.length ? forts : ["Tu as fait l'effort de répondre : c'est le premier pas !"],
    aAmeliorer: ameliorer,
    orthographe: ortho,
    conseil: ex.tip,
    source: "auto",
  };
}
