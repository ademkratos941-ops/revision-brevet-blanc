/**
 * Génération de nouvelles questions (QCM) par l'IA, pour une matière, un niveau et un chapitre.
 * Sans IA : renvoie des QCM tirés au hasard dans la banque de l'application.
 */
import { NextResponse } from "next/server";
import { EXERCISES, gradeOf } from "@/data/exercises";
import { SUBJECT_MAP } from "@/data/subjects";
import { askAI, parseJSON } from "@/lib/ai";
import { GRADES, type Grade, type QcmExercise, type SubjectId } from "@/lib/types";

export const runtime = "nodejs";

interface GenQ {
  prompt: string;
  choices: string[];
  answer: number;
  correction: string;
  tip: string;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { subject?: string; grade?: string; theme?: string; count?: number } | null;
  const subject = (SUBJECT_MAP[body?.subject as SubjectId] ? body!.subject : "maths") as SubjectId;
  const grade: Grade = GRADES.includes(body?.grade as Grade) ? (body!.grade as Grade) : "3e";
  const count = Math.max(3, Math.min(10, Number(body?.count) || 5));
  const theme = (body?.theme ?? "").slice(0, 100);
  const seed = Date.now();

  const system = `Tu es un professeur de ${SUBJECT_MAP[subject].name} au collège en France qui prépare des QCM pour des élèves de ${grade}, dans le style des sujets du brevet et des contrôles.
Crée ${count} questions variées et originales, conformes au programme officiel de ${grade}${theme ? `, sur le thème : ${theme}` : ""}.
Chaque question a 4 choix, une seule bonne réponse, des distracteurs plausibles (erreurs fréquentes d'élèves), une correction détaillée et un conseil.
Réponds UNIQUEMENT avec un tableau JSON : [{"prompt": "...", "choices": ["...","...","...","..."], "answer": index de 0 à 3, "correction": "...", "tip": "..."}]`;

  const raw = await askAI({ system, messages: [{ role: "user", content: `Génère ${count} questions.` }], json: true, maxTokens: 3000 });
  const parsed = parseJSON<GenQ[] | { questions: GenQ[] }>(raw);
  const list = Array.isArray(parsed) ? parsed : parsed?.questions;
  const valid = (list ?? []).filter(
    (q) => q && typeof q.prompt === "string" && Array.isArray(q.choices) && q.choices.length >= 2 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length,
  );

  if (valid.length > 0) {
    const exercises: QcmExercise[] = valid.slice(0, count).map((q, i) => ({
      id: `ia-${seed}-${i}`,
      type: "qcm",
      subject,
      grade,
      chapter: theme || "Questions IA",
      prompt: q.prompt,
      choices: q.choices.slice(0, 4).map(String),
      answer: q.answer,
      points: 1,
      difficulty: 2,
      correction: String(q.correction ?? ""),
      tip: String(q.tip ?? "Relis ta fiche de cours sur ce thème."),
    }));
    return NextResponse.json({ exercises, mode: "ia" });
  }

  // Secours : questions de la banque
  const pool = EXERCISES.filter((e) => e.subject === subject && gradeOf(e) === grade && e.type === "qcm").sort(() => Math.random() - 0.5);
  return NextResponse.json({ exercises: pool.slice(0, count), mode: "hors-ligne" });
}
