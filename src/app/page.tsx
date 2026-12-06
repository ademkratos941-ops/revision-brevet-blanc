"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  Flame,
  PencilLine,
  Sparkles,
  Star,
  Target,
  Wand2,
} from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { EXERCISES } from "@/data/exercises";
import { useApp } from "@/lib/store";
import { streak } from "@/lib/badges";
import { ProgressBar, SubjectCard } from "@/components/ui";
import { InstallBanner } from "@/components/InstallBanner";

const FEATURES = [
  { href: "/fiches", title: "Fiches de révision", text: "Cours synthétiques, définitions, dates et formules.", icon: BookOpen, color: "#2563eb" },
  { href: "/cartes-mentales", title: "Cartes mentales", text: "Interactives, zoomables et téléchargeables en PDF.", icon: Brain, color: "#7c3aed" },
  { href: "/exercices", title: "Exercices corrigés", text: "QCM, textes à trous, vrai/faux, rédaction, calcul.", icon: PencilLine, color: "#16a34a" },
  { href: "/evaluations", title: "Évaluations notées", text: "Brevets blancs complets et mini-tests chronométrés.", icon: ClipboardCheck, color: "#f97316" },
  { href: "/calculateur", title: "Calculateur DNB", text: "Estime ta note finale et ta mention.", icon: Calculator, color: "#0891b2" },
  { href: "/generateur", title: "Générateur de sujets", text: "Un nouveau sujet de brevet à chaque clic.", icon: Wand2, color: "#db2777" },
];

export default function HomePage() {
  const { user, progress } = useApp();
  const done = progress.doneExercises.length;
  const pct = Math.round((done / EXERCISES.length) * 100);
  const s = streak(progress.activeDays);

  return (
    <div className="space-y-10">
      {/* Bandeau d'accueil */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-6 text-white shadow-lg animate-fade-up sm:p-10">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/30 blur-2xl" />
        <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="chip bg-white/15 text-white">🎓 Spécial 3e · Brevet blanc</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              {user ? `Salut ${user.displayName} !` : "Révise malin,"}{" "}
              <span className="text-accent-400">{user ? "Prêt à progresser ?" : "réussis ton brevet."}</span>
            </h1>
            <p className="mt-3 max-w-xl text-brand-100">
              Fiches, cartes mentales, exercices corrigés pas à pas et brevets blancs notés automatiquement : tout pour arriver
              serein le jour J.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/revision-du-jour" className="btn-accent">
                <Sparkles size={18} /> Révision du jour
              </Link>
              <Link href="/evaluations" className="btn bg-white/15 text-white hover:bg-white/25">
                <Target size={18} /> Faire un brevet blanc
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-brand-100">Ta progression</p>
            <p className="mt-1 text-4xl font-extrabold">{pct}%</p>
            <ProgressBar value={pct} color="#fb923c" className="mt-2 !bg-white/20" />
            <p className="mt-2 text-sm text-brand-100">
              {done} / {EXERCISES.length} exercices réussis
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white/10 p-3">
                <Flame className="text-accent-400" size={18} />
                <p className="mt-1 text-xl font-bold">{s} j</p>
                <p className="text-brand-100">Série en cours</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <Star className="text-accent-400" size={18} />
                <p className="mt-1 text-xl font-bold">{progress.xp}</p>
                <p className="text-brand-100">Points XP</p>
              </div>
            </div>
            {!user && (
              <Link href="/inscription" className="mt-4 block text-center text-sm font-semibold underline underline-offset-4">
                Crée un compte pour sauvegarder tes progrès
              </Link>
            )}
          </div>
        </div>
      </section>

      <InstallBanner />

      {/* Fonctionnalités */}
      <section>
        <h2 className="mb-4 text-xl font-extrabold">Tout pour réviser</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ href, title, text, icon: Icon, color }, i) => (
            <Link
              key={href}
              href={href}
              className="card card-hover group flex items-start gap-4 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow" style={{ background: color }}>
                <Icon size={22} />
              </span>
              <div>
                <h3 className="flex items-center gap-1 font-bold">
                  {title} <ArrowRight size={16} className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Matières */}
      <section>
        <h2 className="mb-4 text-xl font-extrabold">Les matières</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((s) => (
            <SubjectCard key={s.id} subject={s} href={`/fiches/${s.id}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
