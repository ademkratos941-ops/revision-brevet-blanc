"use client";

/**
 * Assistant IA : explique la correction de façon personnalisée et répond aux questions de l'élève.
 * Appelle la route /api/assistant (Claude via clé ANTHROPIC_API_KEY côté serveur).
 * Sans clé configurée, la route renvoie une explication pré-rédigée à partir de la correction.
 */
import { useState } from "react";
import { Bot, Loader2, Send } from "lucide-react";
import type { Exercise, ExerciseResult } from "@/lib/types";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function AiAssistant({ ex, result }: { ex: Exercise; result: ExerciseResult }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState(false);

  const ask = async (question: string) => {
    const next: Msg[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: ex.id, given: result.given, earned: result.earned, max: result.max, messages: next }),
      });
      const data = (await res.json()) as { reply: string; mode: "ia" | "hors-ligne" };
      setOffline(data.mode === "hors-ligne");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Impossible de contacter l'assistant. Vérifie ta connexion Internet." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        className="btn-ghost w-full border-brand-500/40 text-brand-700 dark:text-brand-100"
        onClick={() => {
          setOpen(true);
          if (messages.length === 0) ask("Explique-moi la correction et mon erreur, simplement.");
        }}
      >
        <Bot size={18} /> Demander à l&apos;assistant IA d&apos;expliquer
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-brand-500/30 bg-brand-50/50 p-4 dark:bg-brand-900/20">
      <h4 className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-100">
        <Bot size={18} /> Assistant IA
        {offline && <span className="chip bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300">mode hors-ligne</span>}
      </h4>
      <div className="mt-3 max-h-80 space-y-3 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-[15px] leading-relaxed ${
                m.role === "user" ? "bg-brand-600 text-white" : "bg-white shadow-sm dark:bg-slate-800"
              }`}
            >
              {m.content}
            </p>
          </div>
        ))}
        {loading && (
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 size={16} className="animate-spin" /> L&apos;assistant réfléchit…
          </p>
        )}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() && !loading) ask(input.trim());
        }}
      >
        <input className="input" placeholder="Pose une question sur cet exercice…" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn-primary !px-3" disabled={loading || !input.trim()} aria-label="Envoyer">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
