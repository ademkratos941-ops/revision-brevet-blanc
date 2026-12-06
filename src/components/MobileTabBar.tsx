"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardCheck, Home, LayoutDashboard, PencilLine } from "lucide-react";

/** Barre d'onglets en bas de l'écran, façon application mobile. */
const TABS = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/fiches", label: "Fiches", icon: BookOpen },
  { href: "/exercices", label: "Exercices", icon: PencilLine },
  { href: "/evaluations", label: "Évals", icon: ClipboardCheck },
  { href: "/tableau-de-bord", label: "Progrès", icon: LayoutDashboard },
];

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur xl:hidden dark:border-slate-800 dark:bg-slate-950/95"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${
                active ? "text-brand-600 dark:text-brand-500" : "text-slate-500"
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 2} />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
