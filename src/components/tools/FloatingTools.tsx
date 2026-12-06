"use client";

/**
 * Boutons flottants toujours à portée de main :
 * - Brouillon (partout),
 * - Calculatrice (maths, physique-chimie, évaluations, révisions),
 * - Prof IA (partout sauf sur sa propre page).
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, Calculator, NotebookPen, X } from "lucide-react";
import { haptic } from "@/lib/fx";
import { Brouillon } from "./Brouillon";
import { CalculatorPad } from "./CalculatorPad";
import { ChatPanel } from "./ChatPanel";

type Tool = "brouillon" | "calculatrice" | "prof";

const TITLES: Record<Tool, string> = { brouillon: "Brouillon", calculatrice: "Calculatrice", prof: "Prof IA" };

function needsCalculator(path: string) {
  return /maths|physique|evaluations|revision-du-jour|generateur|exercices\/?$/.test(path);
}

export function FloatingTools() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState<Tool | null>(null);
  const showCalc = needsCalculator(pathname);
  const showProf = !pathname.startsWith("/assistant");

  useEffect(() => {
    if (open === "calculatrice" && !showCalc) setOpen(null);
  }, [showCalc, open]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const toggle = (t: Tool) => {
    haptic(10);
    setOpen((o) => (o === t ? null : t));
  };

  const buttons: { tool: Tool; icon: React.ReactNode; color: string; show: boolean }[] = [
    { tool: "prof", icon: <Bot size={22} />, color: "from-brand-600 to-violet-500", show: showProf },
    { tool: "calculatrice", icon: <Calculator size={22} />, color: "from-slate-700 to-slate-500", show: showCalc },
    { tool: "brouillon", icon: <NotebookPen size={22} />, color: "from-accent-500 to-amber-400", show: true },
  ];

  return (
    <div className="no-print">
      {/* Boutons */}
      <div className="fixed right-3 z-40 flex flex-col gap-2.5 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] xl:bottom-6 xl:right-6">
        {buttons
          .filter((b) => b.show)
          .map((b, i) => (
            <button
              key={b.tool}
              onClick={() => toggle(b.tool)}
              aria-label={TITLES[b.tool]}
              title={TITLES[b.tool]}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`group relative grid h-11 w-11 place-items-center rounded-full xl:h-12 xl:w-12 bg-gradient-to-br text-white shadow-lg ring-2 ring-white/70 transition hover:scale-110 active:scale-90 animate-bounce-in dark:ring-slate-900 ${b.color} ${
                open === b.tool ? "scale-110 ring-accent-400" : ""
              }`}
            >
              {open === b.tool ? <X size={22} /> : b.icon}
              <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100 sm:block">
                {TITLES[b.tool]}
              </span>
            </button>
          ))}
      </div>

      {/* Panneau */}
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] sm:hidden animate-fade-up" onClick={() => setOpen(null)} />
          <div
            role="dialog"
            aria-label={TITLES[open]}
            className="fixed inset-x-2 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 max-h-[80dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl animate-slide-in sm:inset-x-auto sm:right-20 sm:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] sm:w-[380px] xl:bottom-6 xl:right-24 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="mb-2 flex items-center gap-1">
              {buttons
                .filter((b) => b.show)
                .reverse()
                .map((b) => (
                  <button
                    key={b.tool}
                    onClick={() => {
                      haptic(8);
                      setOpen(b.tool);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-extrabold transition ${
                      open === b.tool ? `bg-gradient-to-br text-white shadow ${b.color}` : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {TITLES[b.tool]}
                  </button>
                ))}
              <span className="flex-1" />
              <button onClick={() => setOpen(null)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Fermer">
                <X size={18} />
              </button>
            </div>
            {/* Les outils restent montés pour garder leur état quand on passe de l'un à l'autre */}
            <div className={open === "brouillon" ? "" : "hidden"}>
              <Brouillon />
            </div>
            <div className={open === "calculatrice" ? "" : "hidden"}>{showCalc && <CalculatorPad />}</div>
            <div className={open === "prof" ? "" : "hidden"}>{showProf && <ChatPanel compact />}</div>
          </div>
        </>
      )}
    </div>
  );
}
