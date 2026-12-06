"use client";

/** Copie corrigée « comme par un professeur » : note, appréciation, points forts, à améliorer, orthographe, conseil. */
import { CheckCircle2, GraduationCap, PenLine, Sparkles, TrendingUp } from "lucide-react";
import type { TeacherFeedback } from "@/lib/types";

export function TeacherPanel({ t }: { t: TeacherFeedback }) {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-red-300/70 bg-[repeating-linear-gradient(transparent,transparent_27px,#e2e8f055_28px)] p-4 animate-slide-in dark:border-red-500/40">
      <div className="absolute right-3 top-3 grid h-16 w-16 rotate-[-8deg] place-items-center rounded-full border-[3px] border-red-500 text-center font-extrabold leading-none text-red-600 animate-bounce-in dark:text-red-400">
        <span>
          {String(t.note).replace(".", ",")}
          <span className="block text-xs">/ {t.sur}</span>
        </span>
      </div>
      <h4 className="flex items-center gap-2 pr-20 font-bold text-red-700 dark:text-red-400">
        <GraduationCap size={18} /> Correction du professeur
        <span className="chip bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300">
          {t.source === "ia" ? (
            <>
              <Sparkles size={12} /> IA
            </>
          ) : (
            "auto"
          )}
        </span>
      </h4>
      <p className="mt-2 pr-16 font-[cursive] text-[17px] italic leading-relaxed text-red-700 dark:text-red-300">« {t.appreciation} »</p>

      {t.pointsForts.length > 0 && (
        <Section icon={<CheckCircle2 size={16} />} title="Points forts" color="text-green-700 dark:text-green-400" items={t.pointsForts} />
      )}
      {t.aAmeliorer.length > 0 && (
        <Section icon={<TrendingUp size={16} />} title="À améliorer" color="text-amber-700 dark:text-amber-400" items={t.aAmeliorer} />
      )}
      {t.orthographe.length > 0 && (
        <Section icon={<PenLine size={16} />} title="Langue et orthographe" color="text-red-700 dark:text-red-400" items={t.orthographe} />
      )}
      {t.conseil && (
        <p className="mt-3 rounded-lg bg-white/70 p-2.5 text-sm dark:bg-slate-900/60">
          <strong>Conseil : </strong>
          {t.conseil}
        </p>
      )}
      {t.source === "auto" && (
        <p className="mt-2 text-xs text-slate-500">Correction automatique. Avec la clé IA gratuite, un vrai « professeur IA » lit et annote ta copie.</p>
      )}
    </div>
  );
}

function Section({ icon, title, color, items }: { icon: React.ReactNode; title: string; color: string; items: string[] }) {
  return (
    <div className="mt-3">
      <p className={`flex items-center gap-1.5 text-sm font-bold ${color}`}>
        {icon} {title}
      </p>
      <ul className="mt-1 list-disc space-y-0.5 pl-6 text-[15px]">
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  );
}
