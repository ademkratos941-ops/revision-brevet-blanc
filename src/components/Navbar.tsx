"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Menu,
  PencilLine,
  Sparkles,
  Trophy,
  Wand2,
  X,
  Download,
  Layers,
  Bot,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { GradePicker } from "./GradePicker";
import { rankFor } from "@/lib/ranks";
import { useApp } from "@/lib/store";

export const NAV_ITEMS = [
  { href: "/fiches", label: "Fiches", icon: BookOpen },
  { href: "/cartes-mentales", label: "Cartes mentales", icon: Brain },
  { href: "/exercices", label: "Exercices", icon: PencilLine },
  { href: "/evaluations", label: "Évaluations", icon: ClipboardCheck },
  { href: "/calculateur", label: "Calculateur", icon: Calculator },
  { href: "/tableau-de-bord", label: "Tableau de bord", icon: LayoutDashboard },
];

const MORE_ITEMS = [
  { href: "/revision-du-jour", label: "Révision du jour", icon: Sparkles },
  { href: "/flashcards", label: "Cartes-flash", icon: Layers },
  { href: "/assistant", label: "Assistant IA", icon: Bot },
  { href: "/generateur", label: "Générateur de sujets", icon: Wand2 },
  { href: "/classement", label: "Classement", icon: Trophy },
  { href: "/installer", label: "Installer l'appli", icon: Download },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, progress } = useApp();
  const { rank } = rankFor(progress.xp);
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-brand-700 dark:text-brand-100">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow">
            <GraduationCap size={20} />
          </span>
          <span className="hidden leading-tight sm:block xl:hidden 2xl:block">
            Révision <span className="text-accent-500">Brevet Blanc</span>
          </span>
        </Link>

        <div className="ml-4 hidden flex-1 items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition ${
                isActive(href)
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden sm:block xl:hidden 2xl:block">
            <GradePicker compact />
          </span>
          <ThemeToggle />
          {user ? (
            <Link href="/profil" className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-accent-500/15 text-lg">
                {user.avatar}
                <span className="absolute -bottom-1 -right-1 text-xs" title={`Rang ${rank.name}`}>{rank.emoji}</span>
              </span>
              <span className="hidden text-sm font-semibold md:block xl:hidden 2xl:block">{user.displayName}</span>
            </Link>
          ) : (
            <Link href="/connexion" className="btn-primary !py-2">
              Connexion
            </Link>
          )}
          <button
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu déroulant (toutes tailles d'écran) */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg animate-fade-up dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto mb-3 flex max-w-6xl items-center gap-3 sm:hidden">
            <span className="text-sm font-bold">Ma classe :</span>
            <GradePicker />
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {[...NAV_ITEMS, ...MORE_ITEMS].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  isActive(href)
                    ? "bg-brand-600 text-white"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
