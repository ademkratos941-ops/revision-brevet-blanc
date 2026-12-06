"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Save, Trash2, User } from "lucide-react";
import { useApp } from "@/lib/store";
import { computeBadges } from "@/lib/badges";
import { PageHeader, RankBadge, RankCard } from "@/components/ui";
import { GradePicker } from "@/components/GradePicker";

const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐸", "🦉", "🐬", "🚀", "⭐", "🎧", "⚽", "🎨", "🎮", "📚", "🎓"];

export default function ProfilPage() {
  const { user, ready, progress, updateProfile, signOut, resetProgress, mode } = useApp();
  const router = useRouter();
  const [form, setForm] = useState({ displayName: "", classe: "", college: "", avatar: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/connexion");
    if (user) setForm({ displayName: user.displayName, classe: user.classe, college: user.college ?? "", avatar: user.avatar });
  }, [ready, user, router]);

  if (!user) return null;
  const badges = computeBadges(progress).filter((b) => b.unlocked);

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader icon={User} title="Mon profil" subtitle={`${user.email} · ${mode === "supabase" ? "compte en ligne" : "compte local"}`} />

      <div className="card space-y-5">
        <div className="flex items-center gap-4">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-accent-500/15 text-5xl">{form.avatar}</span>
          <div>
            <p className="flex flex-wrap items-center gap-2 text-xl font-extrabold">
              {form.displayName} <RankBadge xp={progress.xp} />
            </p>
            <p className="text-slate-500">
              {progress.xp} XP · {badges.length} badge(s) · membre depuis {new Date(user.createdAt).toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>

        <div>
          <p className="label">Avatar</p>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map((a) => (
              <button
                key={a}
                onClick={() => setForm((f) => ({ ...f, avatar: a }))}
                className={`grid h-11 w-11 place-items-center rounded-xl text-2xl transition ${
                  form.avatar === a ? "bg-brand-600 ring-4 ring-brand-500/30" : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="dn">Prénom ou pseudo</label>
            <input id="dn" className="input" maxLength={30} value={form.displayName} onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))} />
          </div>
          <div>
            <label className="label" htmlFor="cl">Classe</label>
            <input id="cl" className="input" maxLength={10} value={form.classe} onChange={(e) => setForm((f) => ({ ...f, classe: e.target.value }))} />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="co">Collège (facultatif)</label>
            <input id="co" className="input" maxLength={60} value={form.college} onChange={(e) => setForm((f) => ({ ...f, college: e.target.value }))} />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            className="btn-primary"
            onClick={async () => {
              await updateProfile({ ...form, college: form.college || undefined });
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            <Save size={16} /> {saved ? "Enregistré ✔" : "Enregistrer"}
          </button>
          <Link href="/tableau-de-bord" className="btn-ghost">
            Ma progression
          </Link>
        </div>
      </div>

      <div className="mt-5">
        <RankCard xp={progress.xp} />
      </div>

      <div className="card mt-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold">Mon niveau</h2>
          <p className="text-sm text-slate-500">Les contenus s&apos;adaptent à ta classe.</p>
        </div>
        <GradePicker />
      </div>

      <div className="card mt-5 space-y-3">
        <h2 className="font-bold">Compte</h2>
        <div className="flex flex-wrap gap-2">
          <button
            className="btn-ghost"
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
          >
            <LogOut size={16} /> Se déconnecter
          </button>
          <button
            className="btn-ghost !text-red-600"
            onClick={() => {
              if (window.confirm("Effacer toute ta progression (exercices, notes, badges) ? Cette action est définitive.")) resetProgress();
            }}
          >
            <Trash2 size={16} /> Réinitialiser ma progression
          </button>
        </div>
      </div>
    </div>
  );
}
