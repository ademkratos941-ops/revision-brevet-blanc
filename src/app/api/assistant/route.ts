/**
 * Assistant IA qui explique les corrections.
 *
 * - Avec GEMINI_API_KEY (gratuit) ou ANTHROPIC_API_KEY : appelle l'IA (voir lib/ai.ts).
 * - Sans clé : renvoie une explication construite à partir de la correction (mode hors-ligne).
 *
 * Les données de l'exercice (énoncé, correction) sont relues côté serveur : on ne fait pas confiance au client.
 */
import { NextResponse } from "next/server";
import { EXERCISE_MAP } from "@/data/exercises";
import { SUBJECT_MAP } from "@/data/subjects";
import type { Exercise } from "@/lib/types";
import { askAI, sanitize } from "@/lib/ai";

export const runtime = "nodejs";

interface Body {
  exerciseId: string;
  given: string;
  earned: number;
  max: number;
  messages: { role: "user" | "assistant"; content: string }[];
}

function expectedAnswer(ex: Exercise): string {
  switch (ex.type) {
    case "qcm":
      return ex.choices[ex.answer];
    case "trous":
      return ex.blanks.map((b) => b[0]).join(" | ");
    case "vrai-faux":
      return ex.statements.map((s) => `${s.text} → ${s.answer ? "Vrai" : "Faux"} (${s.why})`).join("\n");
    case "redaction":
      return ex.modelAnswer;
    case "calcul":
      return `${ex.answer} ${ex.unit ?? ""}`;
  }
}

function offlineReply(ex: Exercise, b: Body): string {
  const ok = b.earned >= b.max;
  return [
    ok ? "Tu as tout juste, bravo ! Voici pourquoi c'est correct :" : "Reprenons ensemble cet exercice.",
    "",
    `📌 Ce qu'il fallait trouver : ${expectedAnswer(ex)}`,
    "",
    `🧠 Explication : ${ex.correction}`,
    !ok && ex.commonErrors ? `\n⚠️ Erreur fréquente : ${ex.commonErrors}` : "",
    "",
    `💡 Conseil : ${ex.tip}`,
    "",
    "(Assistant en mode hors-ligne : ajoute une clé IA gratuite (GEMINI_API_KEY) pour des explications personnalisées et pouvoir poser tes questions.)",
  ]
    .filter((l) => l !== "")
    .join("\n");
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ reply: "Requête invalide.", mode: "hors-ligne" }, { status: 400 });
  }
  const ex = EXERCISE_MAP[body.exerciseId];
  if (!ex) return NextResponse.json({ reply: "Exercice introuvable.", mode: "hors-ligne" }, { status: 404 });

  const messages = sanitize(body.messages, 12, 1500);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ reply: "Pose ta question à l'assistant.", mode: "ia" }, { status: 400 });
  }

  const system = `Tu es un professeur bienveillant de collège qui aide un élève de ${ex.grade ?? "3e"} à préparer ses contrôles et le brevet en France.
Réponds en français, avec des phrases simples, en 150 mots maximum, en tutoyant l'élève.
Explique le raisonnement étape par étape, identifie précisément l'erreur de l'élève s'il y en a une, puis donne un conseil concret.
Reste sur le sujet de l'exercice et des révisions du brevet. Ne fais pas les devoirs à la place de l'élève sur d'autres sujets.

Matière : ${SUBJECT_MAP[ex.subject].name} — chapitre : ${ex.chapter}
Type d'exercice : ${ex.type}
Énoncé : ${ex.prompt}${ex.type === "trous" ? `\nTexte : ${ex.text}` : ""}${ex.type === "qcm" ? `\nChoix : ${ex.choices.join(" / ")}` : ""}
Réponse attendue : ${expectedAnswer(ex)}
Correction officielle : ${ex.correction}
Erreurs fréquentes : ${ex.commonErrors ?? "—"}
Réponse de l'élève : ${body.given?.slice(0, 2000) || "(aucune réponse)"}
Score obtenu : ${body.earned} / ${body.max}`;

  const reply = await askAI({ system, messages, maxTokens: 1024 });
  if (reply) return NextResponse.json({ reply, mode: "ia" });
  return NextResponse.json({ reply: offlineReply(ex, body), mode: "hors-ligne" });
}
