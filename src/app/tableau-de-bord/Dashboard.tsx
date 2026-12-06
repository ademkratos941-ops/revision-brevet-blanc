"use client";

/**
 * Tableau de bord : progression générale, exercices réalisés, scores moyens par matière,
 * historique des évaluations, badges et récompenses.
 */
import Link from "next/link";
import { Activity, CheckCircle2, Flame, LayoutDashboard, Star, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useApp } from "@/lib/store";
import { SUBJECTS, SUBJECT_MAP } from "@/data/subjects";
import { exercisesByGrade } from "@/data/exercises";
import { RankCard } from "@/components/ui";
import { GradePicker } from "@/components/GradePicker";
import { computeBadges, streak } from "@/lib/badges";
import { EmptyState, LevelBadge, PageHeader, ProgressBar, StatCard } from "@/components/ui";

const fmt = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");
const KIND_LABEL = { "brevet-blanc": "Brevet blanc", "mini-test": "Mini-test", genere: "Sujet généré", bilan: "Contrôle bilan", exercice: "Exercice" } as const;

export function Dashboard() {
  const { progress, user, ready, grade } = useApp();
  if (!ready) return <p className="text-slate-500">Chargement…</p>;
  const EXERCISES = exercisesByGrade(grade);

  const attempts = progress.attempts;
  const evals = attempts.filter((a) => a.kind !== "exercice");
  const done = EXERCISES.filter((e) => progress.doneExercises.includes(e.id)).length;
  const globalPct = Math.round((done / EXERCISES.length) * 100);
  const avg = attempts.length ? attempts.reduce((s, a) => s + a.on20, 0) / attempts.length : 0;
  const badges = computeBadges(progress);
  const unlocked = badges.filter((b) => b.unlocked).length;

  // Scores moyens par matière (toutes tentatives confondues)
  const bySubject = SUBJECTS.map((s) => {
    const list = attempts.filter((a) => a.subject === s.id);
    const exDone = EXERCISES.filter((e) => e.subject === s.id && progress.doneExercises.includes(e.id)).length;
    const exTotal = EXERCISES.filter((e) => e.subject === s.id).length;
    return {
      id: s.id,
      name: s.short,
      color: s.color,
      moyenne: list.length ? Math.round((list.reduce((x, a) => x + a.on20, 0) / list.length) * 10) / 10 : 0,
      count: list.length,
      exDone,
      exTotal,
    };
  });

  const timeline = evals.slice(-15).map((a, i) => ({
    n: i + 1,
    note: a.on20,
    titre: a.title,
    date: new Date(a.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
  }));

  return (
    <>
      <PageHeader
        icon={LayoutDashboard}
        title={user ? `Tableau de bord de ${user.displayName}` : "Ton tableau de bord"}
        subtitle={user ? "Ta progression est sauvegardée sur ton compte." : "Mode invité : crée un compte pour sauvegarder tes progrès sur tous tes appareils."}
      >
        <div className="flex flex-wrap items-center gap-2">
          <GradePicker />
          {!user && (
            <Link href="/inscription" className="btn-accent">
              Créer mon compte
            </Link>
          )}
        </div>
      </PageHeader>

      <div className="mb-4">
        <RankCard xp={progress.xp} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={TrendingUp} label={`Progression en ${grade}`} value={`${globalPct} %`} hint={`${done}/${EXERCISES.length} exercices réussis`} />
        <StatCard icon={CheckCircle2} label="Exercices réalisés" value={attempts.filter((a) => a.kind === "exercice").length} hint={`${evals.length} évaluation(s) passée(s)`} color="#16a34a" />
        <StatCard icon={Activity} label="Score moyen" value={attempts.length ? `${fmt(avg)}/20` : "—"} color="#f97316" />
        <StatCard icon={Flame} label="Série de révision" value={`${streak(progress.activeDays)} j`} hint={`${progress.xp} XP au total`} color="#dc2626" />
      </div>

      <div className="mt-4 card">
        <div className="mb-1 flex justify-between text-sm font-semibold">
          <span>Progression générale ({grade})</span>
          <span>{globalPct} %</span>
        </div>
        <ProgressBar value={globalPct} color="linear-gradient(90deg,#2563eb,#f97316)" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 font-bold">Scores moyens par matière (/20)</h2>
          {attempts.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">Fais quelques exercices pour voir ton graphique.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bySubject} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b833" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} interval={0} />
                  <YAxis domain={[0, 20]} ticks={[0, 5, 10, 15, 20]} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip formatter={(v) => [`${fmt(Number(v))}/20`, "Moyenne"]} cursor={{ fill: "#94a3b822" }} />
                  <ReferenceLine y={10} stroke="#f97316" strokeDasharray="4 4" />
                  <Bar dataKey="moyenne" radius={[8, 8, 0, 0]}>
                    {bySubject.map((d) => (
                      <Cell key={d.id} fill={d.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="mb-3 font-bold">Évolution des notes aux évaluations</h2>
          {timeline.length < 1 ? (
            <p className="py-10 text-center text-sm text-slate-500">Passe un mini-test ou un brevet blanc pour suivre ton évolution.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeline} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#64748b" }} />
                  <YAxis domain={[0, 20]} ticks={[0, 5, 10, 15, 20]} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip formatter={(v) => [`${fmt(Number(v))}/20`, "Note"]} labelFormatter={(_, p) => p?.[0]?.payload?.titre ?? ""} />
                  <ReferenceLine y={10} stroke="#f97316" strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="note" stroke="#2563eb" strokeWidth={3} dot={{ r: 5, fill: "#f97316", stroke: "#fff", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Détail par matière */}
      <div className="mt-6 card">
        <h2 className="mb-3 font-bold">Avancement par matière</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {bySubject.map((s) => (
            <Link key={s.id} href={`/exercices/${s.id}`} className="rounded-xl p-2 transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-semibold">
                  {SUBJECT_MAP[s.id].emoji} {SUBJECT_MAP[s.id].name}
                </span>
                <span className="flex items-center gap-2 text-slate-500">
                  {s.exDone}/{s.exTotal}
                  {s.count > 0 && <LevelBadge pct={s.moyenne * 5} />}
                </span>
              </div>
              <ProgressBar value={s.exTotal ? (s.exDone / s.exTotal) * 100 : 0} color={s.color} />
            </Link>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="mt-6 card">
        <h2 className="mb-1 font-bold">Badges et récompenses</h2>
        <p className="mb-4 text-sm text-slate-500">
          {unlocked} / {badges.length} badges débloqués
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl border p-3 text-center transition ${
                b.unlocked ? "border-accent-500/40 bg-accent-500/5 animate-pop" : "border-slate-200 opacity-60 grayscale dark:border-slate-800"
              }`}
            >
              <p className="text-3xl">{b.emoji}</p>
              <p className="mt-1 text-sm font-bold">{b.name}</p>
              <p className="text-xs text-slate-500">{b.description}</p>
              {!b.unlocked && <ProgressBar value={b.progress * 100} className="mt-2 !h-1.5" color="#f97316" />}
            </div>
          ))}
        </div>
      </div>

      {/* Historique */}
      <div className="mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-extrabold">
          <Star size={20} className="text-accent-500" /> Historique des évaluations
        </h2>
        {evals.length === 0 ? (
          <EmptyState
            title="Aucune évaluation pour l'instant"
            text="Lance un mini-test ou un brevet blanc pour remplir ton historique."
            action={
              <Link href="/evaluations" className="btn-primary">
                Voir les évaluations
              </Link>
            }
          />
        ) : (
          <div className="card overflow-x-auto !p-0">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/50">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Évaluation</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Note</th>
                  <th className="px-4 py-3">Niveau</th>
                </tr>
              </thead>
              <tbody>
                {[...evals].reverse().map((a) => (
                  <tr key={a.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="px-4 py-3 whitespace-nowrap">{new Date(a.date).toLocaleDateString("fr-FR")}</td>
                    <td className="px-4 py-3 font-semibold">
                      <Link href={`/evaluations/${a.refId}`} className="hover:text-brand-600">
                        {a.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{KIND_LABEL[a.kind]}</td>
                    <td className="px-4 py-3 font-bold">{fmt(a.on20)}/20</td>
                    <td className="px-4 py-3">
                      <LevelBadge pct={a.on20 * 5} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
