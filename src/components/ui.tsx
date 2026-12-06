"use client";

/**
 * Petits composants d'interface réutilisables.
 */
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { levelFor } from "@/lib/scoring";
import type { Subject } from "@/lib/types";
import { RANKS, rankFor } from "@/lib/ranks";

export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 animate-fade-up sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        {Icon && (
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white shadow">
            <Icon size={22} />
          </span>
        )}
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 text-slate-600 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {children}
    </header>
  );
}

export function SubjectCard({ subject, href, footer }: { subject: Subject; href: string; footer?: React.ReactNode }) {
  return (
    <Link href={href} className="card card-hover group relative overflow-hidden">
      <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: subject.color }} />
      <div className="flex items-start gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl transition group-hover:scale-110"
          style={{ background: subject.color + "1a" }}
        >
          {subject.emoji}
        </span>
        <div className="min-w-0">
          <h3 className="font-bold">{subject.name}</h3>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{subject.description}</p>
        </div>
      </div>
      {footer && <div className="mt-4 text-sm">{footer}</div>}
    </Link>
  );
}

export function SubjectChip({ subject }: { subject: Subject }) {
  return (
    <span className={`chip ${subject.badgeClass}`}>
      {subject.emoji} {subject.short}
    </span>
  );
}

export function ProgressBar({ value, color = "#2563eb", className = "" }: { value: number; color?: string; className?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${v}%`, background: color }} />
    </div>
  );
}

export function LevelBadge({ pct, large = false }: { pct: number; large?: boolean }) {
  const l = levelFor(pct);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold text-white ${large ? "px-4 py-1.5 text-base" : "px-2.5 py-0.5 text-xs"}`}
      style={{ background: l.color }}
    >
      {l.emoji} {l.level}
    </span>
  );
}

export function StatCard({ label, value, hint, icon: Icon, color = "#2563eb" }: { label: string; value: React.ReactNode; hint?: string; icon: LucideIcon; color?: string }) {
  return (
    <div className="card flex items-center gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ background: color + "1a", color }}>
        <Icon size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-2xl font-extrabold leading-tight">{value}</p>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="card text-center">
      <p className="text-4xl">🗂️</p>
      <h3 className="mt-2 font-bold">{title}</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** Badge de rang (Bronze → Champion). */
export function RankBadge({ xp, size = "sm" }: { xp: number; size?: "sm" | "lg" }) {
  const { rank } = rankFor(xp);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-extrabold text-white shadow-sm ${size === "lg" ? "px-4 py-1.5 text-base" : "px-2.5 py-0.5 text-xs"}`}
      style={{ background: rank.gradient, textShadow: "0 1px 2px rgba(0,0,0,.35)" }}
    >
      {rank.emoji} {rank.name}
    </span>
  );
}

/** Carte de progression du rang avec la liste des 10 rangs. */
export function RankCard({ xp, showAll = true }: { xp: number; showAll?: boolean }) {
  const { rank, index, next, progress, toNext } = rankFor(xp);
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-2xl text-4xl shadow-md animate-pop" style={{ background: rank.gradient }}>
          {rank.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-slate-500">Ton rang</p>
          <p className="text-2xl font-extrabold">{rank.name}</p>
          <p className="text-sm text-slate-500">
            {xp} XP {next ? `· encore ${toNext} XP pour ${next.emoji} ${next.name}` : "· rang maximal atteint !"}
          </p>
        </div>
      </div>
      <ProgressBar value={progress * 100} className="mt-4" color={next ? next.gradient : rank.gradient} />
      {showAll && (
        <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
          {RANKS.map((r, i) => (
            <div key={r.name} className={`text-center transition ${i <= index ? "" : "opacity-35 grayscale"}`} title={`${r.name} : ${r.min} XP`}>
              <span
                className={`mx-auto grid h-10 w-10 place-items-center rounded-xl text-xl ${i === index ? "ring-4 ring-accent-500/40 scale-110" : ""}`}
                style={{ background: r.gradient }}
              >
                {r.emoji}
              </span>
              <p className="mt-1 truncate text-[10px] font-bold">{r.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
