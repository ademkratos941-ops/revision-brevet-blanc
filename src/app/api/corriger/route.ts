/**
 * Correction d'une rédaction « comme un vrai professeur » par l'IA.
 * Renvoie une note, une appréciation, les points forts, les points à améliorer, les remarques d'orthographe et un conseil.
 * Sans IA configurée : correction automatique détaillée (lib/teacher.ts).
 */
import { NextResponse } from "next/server";
import { EXERCISE_MAP } from "@/data/exercises";
import { SUBJECT_MAP } from "@/data/subjects";
import { askAI, parseJSON } from "@/lib/ai";
import { autoTeacher } from "@/lib/teacher";
import type { TeacherFeedback } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { exerciseId?: string; text?: string } | null;
  const ex = body?.exerciseId ? EXERCISE_MAP[body.exerciseId] : undefined;
  if (!ex || ex.type !== "redaction") return NextResponse.json({ error: "Exercice introuvable" }, { status: 404 });
  const text = (body?.text ?? "").slice(0, 6000);
  const fallback = autoTeacher(ex, text);
  if (text.trim().split(/\s+/).length < 5) return NextResponse.json(fallback);

  const system = `Tu es un professeur de ${SUBJECT_MAP[ex.subject].name} expérimenté, correcteur du brevet en France, qui corrige la copie d'un élève de ${ex.grade ?? "3e"}.
Corrige comme un vrai professeur : juste, précis, bienveillant mais exigeant, en tutoyant l'élève.
Barème : la copie est notée sur ${ex.points} points (demi-points autorisés).
Critères : respect de la consigne, pertinence et exactitude des connaissances, organisation (paragraphes, connecteurs), exemples précis, qualité de la langue.
Consigne donnée à l'élève : ${ex.prompt}
Notions attendues : ${ex.keywords.join(", ")}
Exemple de bonne réponse (pour toi, ne pas exiger mot pour mot) : ${ex.modelAnswer}

Réponds UNIQUEMENT avec un objet JSON de la forme :
{"note": nombre, "appreciation": "2 à 3 phrases comme en marge d'une copie", "pointsForts": ["..."], "aAmeliorer": ["..."], "orthographe": ["fautes relevées : « mot fautif » → « correction »"], "conseil": "un conseil concret pour progresser"}`;

  const raw = await askAI({ system, messages: [{ role: "user", content: `Copie de l'élève :\n\n${text}` }], json: true, maxTokens: 1500 });
  const ai = parseJSON<Partial<TeacherFeedback>>(raw);
  if (!ai || typeof ai.note !== "number") return NextResponse.json(fallback);

  const note = Math.max(0, Math.min(ex.points, Math.round(ai.note * 2) / 2));
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 8) : []);
  const feedback: TeacherFeedback = {
    note,
    sur: ex.points,
    appreciation: typeof ai.appreciation === "string" ? ai.appreciation : fallback.appreciation,
    pointsForts: list(ai.pointsForts),
    aAmeliorer: list(ai.aAmeliorer),
    orthographe: list(ai.orthographe),
    conseil: typeof ai.conseil === "string" ? ai.conseil : fallback.conseil,
    source: "ia",
  };
  return NextResponse.json(feedback);
}
