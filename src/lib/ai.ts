/**
 * Accès aux modèles d'IA, côté serveur uniquement.
 *
 * Ordre de priorité :
 *  1. GEMINI_API_KEY  → Google Gemini (offre gratuite, clé sans carte bancaire sur https://aistudio.google.com/apikey)
 *  2. ANTHROPIC_API_KEY → Claude (payant à l'usage)
 *  3. Aucune clé → null : chaque route utilise alors une réponse de secours sans IA.
 *
 * GEMINI_MODEL permet de changer de modèle (par défaut l'alias « gemini-flash-latest », toujours à jour).
 */
import Anthropic from "@anthropic-ai/sdk";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function aiProvider(): "gemini" | "claude" | null {
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "claude";
  return null;
}

/** Nettoie l'historique envoyé par le navigateur (limites anti-abus). */
export function sanitize(messages: unknown, maxMessages = 12, maxChars = 2000): ChatMessage[] {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m): m is ChatMessage => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-maxMessages)
    .map((m) => ({ role: m.role, content: m.content.slice(0, maxChars) }));
}

/**
 * Envoie une conversation au modèle et renvoie le texte de la réponse,
 * ou null si aucune IA n'est configurée ou en cas d'erreur.
 */
export async function askAI(opts: { system: string; messages: ChatMessage[]; json?: boolean; maxTokens?: number }): Promise<string | null> {
  const provider = aiProvider();
  if (!provider) return null;
  try {
    if (provider === "gemini") return await askGemini(opts);
    return await askClaude(opts);
  } catch (err) {
    console.error(`Erreur IA (${provider})`, err);
    return null;
  }
}

async function askGemini({ system, messages, json, maxTokens = 2048 }: { system: string; messages: ChatMessage[]; json?: boolean; maxTokens?: number }) {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: maxTokens, ...(json ? { responseMimeType: "application/json" } : {}) },
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) {
    console.error("Gemini", res.status, (await res.text()).slice(0, 300));
    return null;
  }
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text ?? "").join("") ?? "";
  return text.trim() || null;
}

async function askClaude({ system, messages, json, maxTokens = 2048 }: { system: string; messages: ChatMessage[]; json?: boolean; maxTokens?: number }) {
  const client = new Anthropic();
  const response = await client.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: maxTokens,
    system: json ? `${system}\nRéponds uniquement avec un objet JSON valide, sans texte autour.` : system,
    messages,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  } as Parameters<typeof client.beta.messages.create>[0] & { stream?: false });
  if (!("content" in response) || response.stop_reason === "refusal") return null;
  const text = response.content
    .filter((b): b is Extract<typeof b, { type: "text" }> => b.type === "text")
    .map((b) => b.text)
    .join("\n");
  return text.trim() || null;
}

/** Extrait un objet JSON d'une réponse (tolère les balises ```json). */
export function parseJSON<T>(text: string | null): T | null {
  if (!text) return null;
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const m = cleaned.match(/[[{][\s\S]*[\]}]/);
    if (!m) return null;
    try {
      return JSON.parse(m[0]) as T;
    } catch {
      return null;
    }
  }
}
