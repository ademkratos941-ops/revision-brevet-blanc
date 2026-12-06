"use client";

/**
 * « Prof IA » : discussion avec l'assistant qui explique les cours (toutes matières, 6e → 3e).
 * L'historique est gardé sur l'appareil.
 */
import { useEffect, useRef, useState } from "react";
import { Bot, Loader2, RotateCcw, Send, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { haptic } from "@/lib/fx";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const K = "rbb:chat";

const SUGGESTIONS: Record<string, string[]> = {
  "6e": ["C'est quoi une fraction ?", "Explique-moi la préhistoire", "Comment trouver le sujet d'un verbe ?"],
  "5e": ["Comment calculer avec des nombres relatifs ?", "Qui était Charlemagne ?", "Explique la photosynthèse"],
  "4e": ["Explique le théorème de Pythagore", "C'est quoi la Révolution française ?", "Différence entre atome et molécule ?"],
  "3e": ["Explique le théorème de Thalès", "Résume la guerre froide", "Comment réussir la rédaction du brevet ?"],
};

export function ChatPanel({ compact = false }: { compact?: boolean }) {
  const { grade } = useApp();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setMessages(JSON.parse(localStorage.getItem(K) ?? "[]") as Msg[]);
    } catch {
      /* rien */
    }
  }, []);
  useEffect(() => {
    localStorage.setItem(K, JSON.stringify(messages.slice(-30)));
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const ask = async (q: string) => {
    haptic(10);
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12), grade }),
      });
      const data = (await res.json()) as { reply: string; mode: "ia" | "hors-ligne" };
      setOffline(data.mode === "hors-ligne");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Impossible de contacter le Prof IA. Vérifie ta connexion Internet." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex flex-col ${compact ? "h-[min(60vh,460px)]" : "h-[calc(100dvh-15rem)] min-h-[420px]"}`}>
      <div className="flex items-center gap-2 pb-2">
        <span className="text-sm font-semibold text-slate-500">Niveau {grade}</span>
        {offline && <span className="chip bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300">mode hors-ligne</span>}
        {messages.length > 0 && (
          <button className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-500" onClick={() => setMessages([])}>
            <RotateCcw size={13} /> Nouvelle discussion
          </button>
        )}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-3 dark:bg-slate-950/50">
        {messages.length === 0 && (
          <div className="py-6 text-center animate-fade-up">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg animate-float">
              <Bot size={28} />
            </div>
            <p className="mt-3 font-bold">Salut ! Je suis ton Prof IA.</p>
            <p className="text-sm text-slate-500">Pose-moi n&apos;importe quelle question sur tes cours.</p>
            <div className="mt-4 flex flex-col items-center gap-2">
              {(SUGGESTIONS[grade] ?? SUGGESTIONS["3e"]).map((s) => (
                <button key={s} className="chip border border-brand-500/30 bg-white py-1.5 text-sm text-brand-700 transition hover:-translate-y-0.5 hover:shadow dark:bg-slate-900 dark:text-brand-100" onClick={() => ask(s)}>
                  <Sparkles size={13} /> {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex animate-slide-in ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-[15px] leading-relaxed ${
                m.role === "user" ? "rounded-br-sm bg-brand-600 text-white" : "rounded-bl-sm bg-white shadow-sm dark:bg-slate-800"
              }`}
            >
              {m.content}
            </p>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-1.5 px-2 text-slate-400">
            <Loader2 size={16} className="animate-spin" /> <span className="text-sm">Le Prof IA réfléchit…</span>
          </div>
        )}
        <div ref={end} />
      </div>
      <form
        className="mt-2 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() && !loading) ask(input.trim());
        }}
      >
        <input className="input" placeholder="Ta question… (ex. : c'est quoi une métaphore ?)" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1500} />
        <button className="btn-primary !px-3" disabled={loading || !input.trim()} aria-label="Envoyer">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
