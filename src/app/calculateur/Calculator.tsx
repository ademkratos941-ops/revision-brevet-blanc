"use client";

/**
 * Calculateur de moyenne du brevet blanc et estimation de la note finale du DNB.
 */
import { useEffect, useMemo, useState } from "react";
import { Award, Calculator as CalcIcon, Info, Percent, Sigma, Target, Trash2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CC_WEIGHT, DNB_EPREUVES, EXAM_WEIGHT, computeDnb, parseNumber } from "@/lib/scoring";
import { useApp } from "@/lib/store";
import { PageHeader, ProgressBar, StatCard } from "@/components/ui";

const fmt = (n: number) => String(n).replace(".", ",");

export function Calculator() {
  const { progress, saveCalculator, ready } = useApp();
  const [raw, setRaw] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  // Restaure les dernières notes saisies
  useEffect(() => {
    if (!ready || loaded) return;
    const saved = progress.calculator ?? {};
    setRaw(Object.fromEntries(Object.entries(saved).map(([k, v]) => [k, v === null || v === undefined ? "" : fmt(v)])));
    setLoaded(true);
  }, [ready, loaded, progress.calculator]);

  const values = useMemo(() => {
    const out: Record<string, number | null> = {};
    for (const k of [...DNB_EPREUVES.map((e) => e.key), "cc"]) {
      const n = parseNumber(raw[k] ?? "");
      out[k] = n === null ? null : Math.min(20, Math.max(0, n));
    }
    return out;
  }, [raw]);

  const invalid = Object.entries(raw).filter(([, v]) => {
    const n = parseNumber(v);
    return v.trim() !== "" && (n === null || n < 0 || n > 20);
  });

  // Sauvegarde automatique
  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => saveCalculator(values), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, loaded]);

  const result = computeDnb(values, values.cc);

  const chartData = DNB_EPREUVES.filter((e) => values[e.key] !== null).map((e) => ({
    name: e.label.replace("Histoire-Géographie", "Hist-Géo").replace("Mathématiques", "Maths"),
    note: values[e.key] as number,
  }));
  if (result) chartData.push({ name: "Note finale", note: result.noteFinale });

  const colorFor = (n: number, name: string) => (name === "Note finale" ? "#f97316" : n >= 14 ? "#16a34a" : n >= 10 ? "#2563eb" : "#dc2626");

  const field = (key: string, label: string, hint?: string) => {
    const bad = invalid.some(([k]) => k === key);
    return (
      <div key={key}>
        <label className="label" htmlFor={key}>
          {label}
        </label>
        <div className="relative">
          <input
            id={key}
            inputMode="decimal"
            placeholder="—"
            value={raw[key] ?? ""}
            onChange={(e) => setRaw((r) => ({ ...r, [key]: e.target.value }))}
            className={`input pr-12 text-lg font-bold ${bad ? "!border-red-500" : ""}`}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">/20</span>
        </div>
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      </div>
    );
  };

  return (
    <>
      <PageHeader
        icon={CalcIcon}
        title="Calculateur de moyenne"
        subtitle="Saisis tes notes du brevet blanc : moyenne, total des points et estimation de ta note finale au brevet."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        {/* Saisie */}
        <div className="card space-y-5">
          <div>
            <h2 className="mb-3 font-bold">Tes notes d&apos;épreuves</h2>
            <div className="grid grid-cols-2 gap-4">
              {DNB_EPREUVES.filter((e) => e.main).map((e) => field(e.key, e.label, `Coefficient ${fmt(e.coef)}`))}
            </div>
          </div>
          <details className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
            <summary className="cursor-pointer text-sm font-bold">Options : EMC, oral et contrôle continu</summary>
            <div className="mt-3 grid grid-cols-2 gap-4">
              {DNB_EPREUVES.filter((e) => !e.main).map((e) => field(e.key, e.label, `Coefficient ${fmt(e.coef)}`))}
              <div className="col-span-2">{field("cc", "Contrôle continu", "Moyenne de tes moyennes annuelles de 3e. Si vide, on utilise ta moyenne d'épreuves.")}</div>
            </div>
          </details>
          {invalid.length > 0 && <p className="text-sm font-semibold text-red-600">Les notes doivent être comprises entre 0 et 20.</p>}
          <button className="btn-ghost w-full" onClick={() => setRaw({})}>
            <Trash2 size={16} /> Effacer les notes
          </button>
          <div className="flex gap-2 rounded-xl bg-brand-50 p-3 text-sm text-brand-900 dark:bg-brand-900/30 dark:text-brand-100">
            <Info size={18} className="mt-0.5 shrink-0" />
            <p>
              Depuis la session 2026, la note du brevet est sur 20 : <b>{CC_WEIGHT * 100} % contrôle continu</b> +{" "}
              <b>{EXAM_WEIGHT * 100} % épreuves finales</b> (français 2, maths 2, histoire-géo 1,5, EMC 0,5, sciences 2, oral 2). Le
              brevet est obtenu à partir de 10/20.
            </p>
          </div>
        </div>

        {/* Résultats */}
        <div className="space-y-4">
          {!result ? (
            <div className="card grid h-full place-items-center text-center text-slate-500">
              <div>
                <p className="text-5xl">🧮</p>
                <p className="mt-2 font-semibold">Saisis au moins une note pour voir tes résultats.</p>
              </div>
            </div>
          ) : (
            <>
              <div
                className="card relative overflow-hidden text-white animate-pop"
                style={{ background: result.admis ? "linear-gradient(135deg,#2563eb,#1e3a8a)" : "linear-gradient(135deg,#dc2626,#7f1d1d)" }}
              >
                <p className="text-sm font-semibold text-white/80">Estimation de ta note finale au brevet</p>
                <p className="mt-1 text-6xl font-extrabold">
                  {fmt(result.noteFinale)}
                  <span className="text-2xl text-white/70">/20</span>
                </p>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-bold">
                  <Award size={18} className="text-accent-400" /> {result.mention}
                </p>
                {result.prochainPalier && (
                  <p className="mt-3 text-sm text-white/85">
                    Il te manque <b>{fmt(result.prochainPalier.manque)} point(s)</b> sur la note finale pour « {result.prochainPalier.mention} ».
                  </p>
                )}
                {result.ccEstime && (
                  <p className="mt-2 text-xs text-white/70">Contrôle continu estimé à {fmt(result.controleContinu)}/20 (non saisi).</p>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <StatCard icon={Target} label="Moyenne générale" value={`${fmt(result.moyenneGenerale)}/20`} color="#2563eb" />
                <StatCard icon={Sigma} label="Total des points" value={`${fmt(result.totalPoints)}`} hint={`sur ${result.totalMax} (notes × coef.)`} color="#16a34a" />
                <StatCard icon={Percent} label="Réussite" value={`${fmt(result.pourcentage)} %`} color="#f97316" />
              </div>

              <div className="card">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-semibold">Moyenne pondérée des épreuves</span>
                  <span className="font-bold">{fmt(result.moyenneEpreuves)}/20</span>
                </div>
                <ProgressBar value={result.moyenneEpreuves * 5} />
                <div className="mb-1 mt-3 flex justify-between text-sm">
                  <span className="font-semibold">Contrôle continu</span>
                  <span className="font-bold">{fmt(result.controleContinu)}/20</span>
                </div>
                <ProgressBar value={result.controleContinu * 5} color="#f97316" />
              </div>

              <div className="card">
                <h3 className="mb-3 font-bold">Graphique des résultats</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 8, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b833" />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} interval={0} />
                      <YAxis domain={[0, 20]} ticks={[0, 5, 10, 15, 20]} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <Tooltip formatter={(v) => [`${fmt(Number(v))}/20`, "Note"]} cursor={{ fill: "#94a3b822" }} />
                      <ReferenceLine y={10} stroke="#f97316" strokeDasharray="4 4" label={{ value: "10/20", position: "right", fontSize: 11, fill: "#f97316" }} />
                      <Bar dataKey="note" radius={[8, 8, 0, 0]} animationDuration={700}>
                        {chartData.map((d) => (
                          <Cell key={d.name} fill={colorFor(d.note, d.name)} />
                        ))}
                        <LabelList dataKey="note" position="top" formatter={(v) => fmt(Number(v))} style={{ fontSize: 12, fontWeight: 700 }} />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
