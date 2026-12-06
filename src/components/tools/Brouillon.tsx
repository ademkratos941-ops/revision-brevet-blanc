"use client";

/**
 * Brouillon : une feuille pour écrire (texte) ou dessiner à main levée (doigt, stylet, souris).
 * Tout est enregistré automatiquement sur l'appareil.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { Eraser, Pencil, Trash2, Type, Undo2 } from "lucide-react";
import { haptic } from "@/lib/fx";

const COLORS = ["#1e293b", "#2563eb", "#ef4444", "#16a34a", "#f97316"];
const K_TEXT = "rbb:brouillon:text";
const K_DRAW = "rbb:brouillon:draw";

export function Brouillon() {
  const [tab, setTab] = useState<"texte" | "dessin">("dessin");
  const [text, setText] = useState("");
  useEffect(() => setText(localStorage.getItem(K_TEXT) ?? ""), []);

  return (
    <div>
      <div className="mb-2 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {(["dessin", "texte"] as const).map((t) => (
          <button
            key={t}
            onClick={() => {
              haptic(8);
              setTab(t);
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-sm font-bold transition ${
              tab === t ? "bg-white text-brand-700 shadow dark:bg-slate-900 dark:text-brand-100" : "text-slate-500"
            }`}
          >
            {t === "dessin" ? <Pencil size={15} /> : <Type size={15} />} {t === "dessin" ? "Dessin" : "Texte"}
          </button>
        ))}
      </div>
      {tab === "texte" ? (
        <textarea
          className="input h-72 resize-none bg-[repeating-linear-gradient(transparent,transparent_27px,#cbd5e155_28px)] font-mono text-[15px] leading-7"
          placeholder="Écris tes calculs, tes idées, ton plan de rédaction…"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            localStorage.setItem(K_TEXT, e.target.value);
          }}
        />
      ) : (
        <DrawPad />
      )}
    </div>
  );
}

function DrawPad() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(COLORS[0]);
  const [eraser, setEraser] = useState(false);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const undo = useRef<string[]>([]);

  const ctx = () => canvas.current?.getContext("2d") ?? null;

  const save = useCallback(() => {
    if (canvas.current) localStorage.setItem(K_DRAW, canvas.current.toDataURL("image/png"));
  }, []);

  // Taille du canvas adaptée à l'écran (recalculée quand le panneau s'affiche), et restauration du dessin enregistré
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const setup = () => {
      const rect = c.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width === Math.round(rect.width * dpr) && c.height === Math.round(rect.height * dpr)) return;
      c.width = Math.round(rect.width * dpr);
      c.height = Math.round(rect.height * dpr);
      const g = c.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.lineCap = "round";
      g.lineJoin = "round";
      const saved = localStorage.getItem(K_DRAW);
      if (saved) {
        const img = new Image();
        img.onload = () => g.drawImage(img, 0, 0, rect.width, rect.height);
        img.src = saved;
      }
    };
    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const pos = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const g = ctx();
    if (!g || !last.current) return;
    const p = pos(e);
    const pressure = e.pressure && e.pressure !== 0.5 ? e.pressure : 0.5;
    g.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    g.strokeStyle = color;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.lineWidth = eraser ? 22 : 1.5 + pressure * 3;
    g.beginPath();
    g.moveTo(last.current.x, last.current.y);
    g.lineTo(p.x + 0.01, p.y + 0.01);
    g.stroke();
    last.current = p;
  };
  const down = (e: React.PointerEvent) => {
    e.preventDefault();
    canvas.current?.setPointerCapture(e.pointerId);
    undo.current = [...undo.current.slice(-9), canvas.current!.toDataURL()];
    drawing.current = true;
    last.current = pos(e);
    move(e);
  };
  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    save();
  };

  const clear = () => {
    const c = canvas.current!;
    undo.current = [...undo.current.slice(-9), c.toDataURL()];
    ctx()!.clearRect(0, 0, c.width, c.height);
    localStorage.removeItem(K_DRAW);
    haptic([10, 30, 10]);
  };
  const doUndo = () => {
    const prev = undo.current.pop();
    const c = canvas.current!;
    const g = ctx()!;
    const r = c.getBoundingClientRect();
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, c.width, c.height);
    if (prev) {
      const img = new Image();
      img.onload = () => {
        g.drawImage(img, 0, 0, r.width, r.height);
        save();
      };
      img.src = prev;
    } else save();
    haptic(8);
  };

  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5">
        {COLORS.map((c) => (
          <button
            key={c}
            aria-label="Couleur"
            onClick={() => {
              setColor(c);
              setEraser(false);
              haptic(6);
            }}
            className={`h-7 w-7 rounded-full border-2 transition ${!eraser && color === c ? "scale-110 border-accent-500" : "border-white dark:border-slate-700"}`}
            style={{ background: c }}
          />
        ))}
        <button
          onClick={() => setEraser((v) => !v)}
          className={`ml-auto grid h-8 w-8 place-items-center rounded-lg ${eraser ? "bg-accent-500 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
          aria-label="Gomme"
          title="Gomme"
        >
          <Eraser size={16} />
        </button>
        <button onClick={doUndo} className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 dark:bg-slate-800" aria-label="Annuler" title="Annuler">
          <Undo2 size={16} />
        </button>
        <button onClick={clear} className="grid h-8 w-8 place-items-center rounded-lg bg-red-100 text-red-600 dark:bg-red-500/20" aria-label="Tout effacer" title="Tout effacer">
          <Trash2 size={16} />
        </button>
      </div>
      <canvas
        ref={canvas}
        data-testid="brouillon-canvas"
        className="h-72 w-full touch-none rounded-xl border border-slate-200 bg-white bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] dark:border-slate-700 dark:bg-slate-100"
        style={{ cursor: eraser ? "cell" : "crosshair" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        onPointerCancel={up}
      />
    </div>
  );
}
