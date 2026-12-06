"use client";

import Link from "next/link";
import { Download, X } from "lucide-react";
import { useEffect, useState } from "react";

/** Petit bandeau qui invite à installer l'application (masqué si déjà installée ou refusé). */
export function InstallBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    const dismissed = localStorage.getItem("rbb:install-dismissed") === "1";
    setShow(!standalone && !dismissed);
  }, []);

  if (!show) return null;

  return (
    <div className="card flex items-center gap-4 border-accent-500/40 bg-accent-500/5 animate-fade-up">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-500 text-white">
        <Download size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-bold">Installe l&apos;application gratuitement</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">Sur iPhone, Android ou ordinateur, sans passer par un store.</p>
      </div>
      <Link href="/installer" className="btn-accent shrink-0">
        Installer
      </Link>
      <button
        aria-label="Masquer"
        className="text-slate-400 hover:text-slate-600"
        onClick={() => {
          localStorage.setItem("rbb:install-dismissed", "1");
          setShow(false);
        }}
      >
        <X size={18} />
      </button>
    </div>
  );
}
