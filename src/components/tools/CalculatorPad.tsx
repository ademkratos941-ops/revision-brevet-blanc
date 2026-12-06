"use client";

/** Calculatrice scientifique « collège » (type calculatrice du brevet), utilisable au clavier ou au doigt. */
import { useEffect, useRef, useState } from "react";
import { Delete } from "lucide-react";
import { evaluate, formatNumber } from "@/lib/calc";
import { haptic } from "@/lib/fx";

type Key = { label: string; insert?: string; action?: "clear" | "del" | "eq"; kind?: "fn" | "op" | "num" | "eq" | "danger" };

const KEYS: Key[] = [
  { label: "sin", insert: "sin(", kind: "fn" },
  { label: "cos", insert: "cos(", kind: "fn" },
  { label: "tan", insert: "tan(", kind: "fn" },
  { label: "π", insert: "π", kind: "fn" },
  { label: "AC", action: "clear", kind: "danger" },
  { label: "√", insert: "√(", kind: "fn" },
  { label: "x²", insert: "²", kind: "fn" },
  { label: "xʸ", insert: "^", kind: "fn" },
  { label: "(", insert: "(", kind: "fn" },
  { label: ")", insert: ")", kind: "fn" },
  { label: "7", insert: "7" },
  { label: "8", insert: "8" },
  { label: "9", insert: "9" },
  { label: "⌫", action: "del", kind: "danger" },
  { label: "÷", insert: "÷", kind: "op" },
  { label: "4", insert: "4" },
  { label: "5", insert: "5" },
  { label: "6", insert: "6" },
  { label: "%", insert: "%", kind: "op" },
  { label: "×", insert: "×", kind: "op" },
  { label: "1", insert: "1" },
  { label: "2", insert: "2" },
  { label: "3", insert: "3" },
  { label: "Ans", insert: "Ans", kind: "fn" },
  { label: "−", insert: "−", kind: "op" },
  { label: "0", insert: "0" },
  { label: ",", insert: "," },
  { label: "(−)", insert: "−", kind: "fn" },
  { label: "=", action: "eq", kind: "eq" },
  { label: "+", insert: "+", kind: "op" },
];

const STYLE: Record<string, string> = {
  num: "bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100",
  fn: "bg-slate-200 text-slate-700 text-[13px] dark:bg-slate-700 dark:text-slate-200",
  op: "bg-brand-100 text-brand-700 text-lg dark:bg-brand-900/60 dark:text-brand-100",
  eq: "bg-accent-500 text-white text-lg",
  danger: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
};

export function CalculatorPad() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState(false);
  const [last, setLast] = useState<{ e: string; r: string } | null>(null);
  const ans = useRef(0);
  const justEvaluated = useRef(false);
  const exprRef = useRef("");
  exprRef.current = expr;

  const press = (k: Key) => {
    haptic(8);
    setError(false);
    if (k.action === "clear") {
      setExpr("");
      setResult("");
      return;
    }
    if (k.action === "del") {
      justEvaluated.current = false;
      setExpr((e) => (e.endsWith("Ans") ? e.slice(0, -3) : /(sin|cos|tan)\($/.test(e) ? e.slice(0, -4) : e.slice(0, -1)));
      return;
    }
    if (k.action === "eq") {
      const e = exprRef.current;
      try {
        const v = evaluate(e, ans.current);
        const r = formatNumber(v);
        ans.current = v;
        setResult(r);
        setLast({ e, r });
        justEvaluated.current = true;
      } catch (err) {
        setResult((err as Error).message);
        setError(true);
      }
      return;
    }
    const ins = k.insert ?? "";
    // Après « = », taper un opérateur continue avec Ans ; taper un nombre recommence.
    if (justEvaluated.current) {
      justEvaluated.current = false;
      setExpr(k.kind === "op" || ins === "²" || ins === "^" ? "Ans" + ins : ins);
      return;
    }
    setExpr((e) => e + ins);
  };
  const pressRef = useRef(press);
  pressRef.current = press;

  // Clavier physique (ordinateur)
  useEffect(() => {
    const map: Record<string, string> = { "*": "×", "/": "÷", "-": "−", ".": ",", x: "×" };
    const h = (ev: KeyboardEvent) => {
      const target = ev.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return;
      const p = pressRef.current;
      if (ev.key === "Enter" || ev.key === "=") {
        ev.preventDefault();
        return p({ label: "=", action: "eq" });
      }
      if (ev.key === "Backspace") return p({ label: "⌫", action: "del" });
      if (ev.key === "Escape") return p({ label: "AC", action: "clear" });
      const k = map[ev.key] ?? ev.key;
      if (/^[0-9,()+×÷−%^]$/.test(k)) p({ label: k, insert: k, kind: /[+×÷−%]/.test(k) ? "op" : undefined });
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div className="select-none">
      <div className="rounded-xl bg-slate-900 p-3 text-right font-mono text-white shadow-inner dark:bg-black">
        <div className="h-4 truncate text-[11px] text-slate-400">{last ? `${last.e} = ${last.r}` : "Calculatrice collège · angles en degrés"}</div>
        <div className="min-h-7 break-all text-lg" data-testid="calc-expr">
          {expr || <span className="text-slate-500">0</span>}
        </div>
        <div className={`min-h-8 truncate font-bold ${error ? "text-base text-red-400" : "text-2xl text-accent-400"}`} data-testid="calc-result">
          {result && (error ? result : `= ${result}`)}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1.5">
        {KEYS.map((k) => (
          <button
            key={k.label}
            onClick={() => press(k)}
            className={`h-11 rounded-lg font-bold shadow-sm transition active:scale-90 active:brightness-90 ${STYLE[k.kind ?? "num"]}`}
            aria-label={k.label === "⌫" ? "Effacer" : k.label}
          >
            {k.label === "⌫" ? <Delete size={18} className="mx-auto" /> : k.label}
          </button>
        ))}
      </div>
    </div>
  );
}
