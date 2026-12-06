"use client";

/**
 * Déroulé d'une évaluation (brevet blanc, mini-test ou sujet généré) :
 * écran de départ → épreuve chronométrée → résultats + corrections.
 */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Clock, Flag, Loader2, Play, RotateCcw, Share2 } from "lucide-react";
import type { Evaluation, ExerciseResult, SubjectId } from "@/lib/types";
import { EXERCISE_MAP, TYPE_LABELS } from "@/data/exercises";
import { SUBJECT_MAP } from "@/data/subjects";
import { emptyAnswer, grade, isAnswered, type Answer } from "@/lib/grading";
import { levelFor, on20, percent } from "@/lib/scoring";
import { useApp } from "@/lib/store";
import { ExerciseInput } from "./ExerciseInput";
import { CorrectionPanel } from "./CorrectionPanel";
import { LevelBadge, ProgressBar, SubjectChip } from "./ui";
import { Timer } from "./Timer";
import { fetchTeacher } from "@/lib/teacher-client";
import { celebrate, feedback } from "@/lib/fx";

type Phase = "intro" | "running" | "done";

export function ExamRunner({ evaluation }: { evaluation: Evaluation }) {
  const exercises = useMemo(() => evaluation.exerciseIds.map((id) => EXERCISE_MAP[id]).filter(Boolean), [evaluation]);
  const { recordAttempt } = useApp();
  const [phase, setPhase] = useState<Phase>("intro");
  const [timed, setTimed] = useState(true);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(() => exercises.map(emptyAnswer));
  const [results, setResults] = useState<ExerciseResult[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const startedAt = useRef<number>(0);

  const maxPoints = exercises.reduce((s, e) => s + e.points, 0);

  const start = () => {
    setAnswers(exercises.map(emptyAnswer));
    setResults([]);
    setCurrent(0);
    startedAt.current = Date.now();
    setPhase("running");
    window.scrollTo({ top: 0 });
  };

  const [correcting, setCorrecting] = useState(false);

  const finish = async () => {
    if (correcting) return;
    let rs = exercises.map((ex, i) => grade(ex, answers[i]));
    // Les rédactions sont corrigées par le « professeur » (IA si disponible), en parallèle.
    const redacIdx = exercises.map((ex, i) => (ex.type === "redaction" && isAnswered(answers[i]) ? i : -1)).filter((i) => i >= 0);
    if (redacIdx.length) {
      setCorrecting(true);
      const fbs = await Promise.all(
        redacIdx.map((i) => {
          const ex = exercises[i];
          const a = answers[i];
          return ex.type === "redaction" && a.type === "redaction" ? fetchTeacher(ex, a.value) : null;
        }),
      );
      rs = rs.map((r, i) => {
        const k = redacIdx.indexOf(i);
        const t = k >= 0 ? fbs[k] : null;
        return t ? { ...r, earned: t.note, teacher: t } : r;
      });
      setCorrecting(false);
    }
    const earned = rs.reduce((s, r) => s + r.earned, 0);
    setResults(rs);
    setPhase("done");
    recordAttempt(
      {
        kind: evaluation.kind,
        refId: evaluation.id,
        title: evaluation.title,
        subject: evaluation.subject,
        earned,
        max: maxPoints,
        durationSec: Math.round((Date.now() - startedAt.current) / 1000),
      },
      rs.filter((r) => r.earned >= r.max).map((r) => r.exerciseId),
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
    const p = maxPoints ? earned / maxPoints : 0;
    if (p >= 0.8) setTimeout(() => celebrate(p >= 0.95), 300);
    else feedback(p >= 0.5);
  };

  // Confirmation avant de quitter la page pendant l'épreuve
  useEffect(() => {
    if (phase !== "running") return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [phase]);

  /* ------------------------------ Intro ------------------------------ */
  if (phase === "intro") {
    const subjects = [...new Set(exercises.map((e) => e.subject))];
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <Link href="/evaluations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
          <ArrowLeft size={16} /> Évaluations
        </Link>
        <div className="card text-center animate-pop">
          <p className="text-5xl">{evaluation.kind === "brevet-blanc" ? "🎓" : evaluation.kind === "genere" ? "🪄" : "⏱️"}</p>
          <h1 className="mt-2 text-2xl font-extrabold">{evaluation.title}</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">{evaluation.description}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {subjects.map((s) => (
              <SubjectChip key={s} subject={SUBJECT_MAP[s]} />
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <p className="text-2xl font-extrabold">{exercises.length}</p>exercices
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <p className="text-2xl font-extrabold">{maxPoints}</p>points
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <p className="text-2xl font-extrabold">{evaluation.durationMin}</p>minutes
            </div>
          </div>
          <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="h-4 w-4 accent-orange-500" />
            Activer le chronomètre (conditions d&apos;examen)
          </label>
          <button className="btn-accent mt-5 w-full text-base" onClick={start}>
            <Play size={18} /> Commencer l&apos;épreuve
          </button>
          {evaluation.kind === "genere" && (
            <button
              className="btn-ghost mt-2 w-full"
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              title="Copier le lien du sujet"
            >
              <Share2 size={16} /> Copier le lien pour partager ce sujet
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------ Épreuve ------------------------------ */
  if (phase === "running") {
    const ex = exercises[current];
    const answeredCount = answers.filter(isAnswered).length;
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="sticky top-16 z-30 -mx-4 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
          <div className="flex items-center gap-3">
            <p className="font-bold">
              {current + 1} / {exercises.length}
            </p>
            <ProgressBar value={(answeredCount / exercises.length) * 100} className="flex-1" color="#f97316" />
            {timed ? (
              <Timer seconds={evaluation.durationMin * 60} onEnd={finish} />
            ) : (
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <Clock size={16} /> libre
              </span>
            )}
          </div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto">
            {exercises.map((e, i) => (
              <button
                key={e.id}
                onClick={() => setCurrent(i)}
                aria-label={`Aller à l'exercice ${i + 1}`}
                className={`h-7 w-7 shrink-0 rounded-lg text-xs font-bold ${
                  i === current
                    ? "bg-brand-600 text-white"
                    : isAnswered(answers[i])
                      ? "bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100"
                      : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div key={ex.id} className="card animate-fade-up">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <SubjectChip subject={SUBJECT_MAP[ex.subject]} />
            <span className="chip bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{TYPE_LABELS[ex.type]}</span>
            <span className="text-xs text-slate-500">
              {ex.chapter} · {ex.points} pt{ex.points > 1 ? "s" : ""}
            </span>
          </div>
          <p className="mb-4 whitespace-pre-line text-[17px] font-semibold leading-relaxed">{ex.prompt}</p>
          <ExerciseInput
            ex={ex}
            answer={answers[current]}
            onChange={(a) => setAnswers((prev) => prev.map((p, i) => (i === current ? a : p)))}
          />
        </div>

        <div className="flex gap-3">
          <button className="btn-ghost" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
            <ArrowLeft size={16} /> Précédent
          </button>
          {current < exercises.length - 1 ? (
            <button className="btn-primary ml-auto" onClick={() => setCurrent((c) => c + 1)}>
              Suivant <ArrowRight size={16} />
            </button>
          ) : (
            <button
              className="btn-accent ml-auto"
              onClick={() => {
                if (answeredCount < exercises.length && !window.confirm(`Tu n'as répondu qu'à ${answeredCount} exercice(s) sur ${exercises.length}. Rendre la copie ?`)) return;
                finish();
              }}
            >
              {correcting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Correction en cours…
                </>
              ) : (
                <>
                  <Flag size={16} /> Rendre ma copie
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------ Résultats ------------------------------ */
  const earned = results.reduce((s, r) => s + r.earned, 0);
  const pct = percent(earned, maxPoints);
  const note = on20(earned, maxPoints);
  const lvl = levelFor(pct);

  // Détail par matière
  const bySubject = new Map<SubjectId, { e: number; m: number }>();
  results.forEach((r, i) => {
    const s = exercises[i].subject;
    const cur = bySubject.get(s) ?? { e: 0, m: 0 };
    bySubject.set(s, { e: cur.e + r.earned, m: cur.m + r.max });
  });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="card overflow-hidden text-center animate-pop">
        <div className="-mx-5 -mt-5 mb-4 h-2" style={{ background: lvl.color }} />
        <p className="text-5xl">{lvl.emoji}</p>
        <p className="mt-2 text-sm font-semibold text-slate-500">{evaluation.title}</p>
        <p className="mt-1 text-6xl font-extrabold" style={{ color: lvl.color }}>
          {String(note).replace(".", ",")}
          <span className="text-2xl text-slate-400">/20</span>
        </p>
        <p className="mt-1 font-semibold">
          {String(earned).replace(".", ",")} / {maxPoints} points · {String(pct).replace(".", ",")} % de réussite
        </p>
        <div className="mt-3">
          <LevelBadge pct={pct} large />
        </div>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{lvl.message}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button className="btn-primary" onClick={start}>
            <RotateCcw size={16} /> Recommencer
          </button>
          <Link href="/tableau-de-bord" className="btn-ghost">
            Voir ma progression
          </Link>
        </div>
      </div>

      {bySubject.size > 1 && (
        <div className="card">
          <h2 className="mb-3 font-bold">Résultats par matière</h2>
          <div className="space-y-3">
            {[...bySubject.entries()].map(([s, v]) => {
              const p = percent(v.e, v.m);
              return (
                <div key={s}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-semibold">
                      {SUBJECT_MAP[s].emoji} {SUBJECT_MAP[s].name}
                    </span>
                    <span className="flex items-center gap-2">
                      {String(v.e).replace(".", ",")}/{v.m} <LevelBadge pct={p} />
                    </span>
                  </div>
                  <ProgressBar value={p} color={SUBJECT_MAP[s].color} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <h2 className="text-xl font-extrabold">Corrections détaillées</h2>
      <div className="space-y-3">
        {exercises.map((ex, i) => {
          const r = results[i];
          const ok = r.earned >= r.max;
          return (
            <div key={ex.id} className="card !p-0">
              <button className="flex w-full items-center gap-3 p-4 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold text-white ${
                    ok ? "bg-green-600" : r.earned > 0 ? "bg-amber-500" : "bg-red-600"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{ex.prompt}</span>
                  <span className="text-xs text-slate-500">
                    {SUBJECT_MAP[ex.subject].short} · {TYPE_LABELS[ex.type]}
                  </span>
                </span>
                <span className="font-bold">
                  {String(r.earned).replace(".", ",")}/{r.max}
                </span>
                <ChevronDown size={18} className={`transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="border-t border-slate-200 p-4 dark:border-slate-800">
                  <ExerciseInput ex={ex} answer={answers[i]} onChange={() => {}} result={r} />
                  <CorrectionPanel ex={ex} result={r} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
