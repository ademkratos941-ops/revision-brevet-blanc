"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Timer as TimerIcon } from "lucide-react";

/**
 * Chronomètre d'examen (compte à rebours). Appelle `onEnd` quand le temps est écoulé.
 * Passe en orange sous 5 minutes et en rouge sous 1 minute.
 */
export function Timer({ seconds, onEnd }: { seconds: number; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds);
  const [paused, setPaused] = useState(false);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          clearInterval(t);
          setTimeout(() => endRef.current(), 0);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [paused]);

  const m = Math.floor(left / 60);
  const s = left % 60;
  const color = left < 60 ? "bg-red-600 text-white animate-pulse" : left < 300 ? "bg-accent-500 text-white" : "bg-brand-600 text-white";

  return (
    <div className="flex items-center gap-1">
      <span className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${color}`}>
        <TimerIcon size={16} />
        {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
      </span>
      <button
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Reprendre" : "Pause"}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
