/**
 * Assistant IA général : répond aux questions de l'élève sur ses cours (6e → 3e).
 * Sans IA configurée : recherche dans les fiches de l'application (définitions, cours, repères).
 */
import { NextResponse } from "next/server";
import { FICHES_BY_GRADE } from "@/data/fiches";
import { SUBJECTS } from "@/data/subjects";
import { askAI, sanitize } from "@/lib/ai";
import { normalize } from "@/lib/scoring";
import { GRADES, type Grade } from "@/lib/types";

export const runtime = "nodejs";

/** Recherche hors-ligne dans les fiches. */
function searchFiches(question: string, grade: Grade): string {
  const words = normalize(question)
    .split(/[\s,.\-]+/)
    .filter((w) => w.length > 3 && !["quest", "cest", "quoi", "comment", "pourquoi", "quelle", "quelles", "quels", "dans", "avec", "pour", "est-ce"].includes(w));
  type Hit = { score: number; text: string };
  const hits: Hit[] = [];
  const order = [grade, ...GRADES.filter((g) => g !== grade)];
  for (const g of order) {
    for (const s of SUBJECTS) {
      const f = FICHES_BY_GRADE[g][s.id];
      const bonus = g === grade ? 1 : 0;
      const score = (t: string) => words.filter((w) => normalize(t).includes(w)).length;
      f.definitions.forEach((d) => {
        const sc = score(d.term) * 3 + score(d.meaning);
        if (sc) hits.push({ score: sc + bonus, text: `📘 ${d.term} (${s.short}, ${g}) : ${d.meaning}` });
      });
      f.keyItems.forEach((k) => {
        const sc = score(k.label) * 2 + score(k.detail);
        if (sc) hits.push({ score: sc + bonus, text: `📌 ${k.label} (${s.short}, ${g}) : ${k.detail}` });
      });
      f.cours.forEach((c) =>
        c.points.forEach((p) => {
          const sc = score(p) + score(c.title);
          if (sc >= 2) hits.push({ score: sc + bonus - 0.5, text: `📖 ${c.title} (${s.short}, ${g}) : ${p}` });
        }),
      );
    }
  }
  hits.sort((a, b) => b.score - a.score);
  const top = [...new Set(hits.map((h) => h.text))].slice(0, 4);
  if (top.length === 0)
    return "Je n'ai pas trouvé de réponse dans les fiches. Essaie avec un mot-clé précis (par exemple « métaphore », « Pythagore », « guerre froide »).\n\n(Assistant en mode hors-ligne : ajoute une clé IA gratuite pour des réponses complètes à toutes tes questions.)";
  return `Voici ce que j'ai trouvé dans tes fiches :\n\n${top.join("\n\n")}\n\n(Assistant en mode hors-ligne : ajoute une clé IA gratuite pour des explications personnalisées.)`;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { messages?: unknown; grade?: string; subject?: string } | null;
  const messages = sanitize(body?.messages);
  const grade: Grade = GRADES.includes(body?.grade as Grade) ? (body!.grade as Grade) : "3e";
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ reply: "Pose-moi une question !", mode: "hors-ligne" }, { status: 400 });
  }

  const system = `Tu es « Prof IA », un professeur particulier bienveillant pour un élève de ${grade} en France (collège).
Tu expliques les cours de toutes les matières du collège : français, mathématiques, histoire-géographie, EMC, SVT, physique-chimie, technologie.
Règles :
- Réponds en français, en tutoyant l'élève, avec des mots simples adaptés à son niveau (${grade}).
- Explique étape par étape, donne un exemple concret, et termine si utile par une petite question pour vérifier qu'il a compris.
- 200 mots maximum, sauf si l'élève demande plus de détails. Utilise des listes courtes quand c'est utile.
- Pour un exercice, guide l'élève vers la réponse au lieu de faire tout le travail à sa place.
- Si la question n'a rien à voir avec l'école, ramène gentiment la conversation vers les révisions.
- Si l'élève parle d'un problème grave (harcèlement, détresse), encourage-le à en parler à un adulte de confiance ou à appeler le 3018 (harcèlement) ou le 3114.`;

  const reply = await askAI({ system, messages, maxTokens: 1200 });
  if (reply) return NextResponse.json({ reply, mode: "ia" });
  return NextResponse.json({ reply: searchFiches(messages[messages.length - 1].content, grade), mode: "hors-ligne" });
}
