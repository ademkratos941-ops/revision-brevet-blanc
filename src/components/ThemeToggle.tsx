"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** Bouton mode clair / mode sombre (préférence mémorisée). */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("rbb:theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Activer le mode clair" : "Activer le mode sombre"}
      className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-100 dark:text-amber-300 dark:hover:bg-slate-800"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
