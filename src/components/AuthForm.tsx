"use client";

/**
 * Formulaire d'inscription / connexion.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { useApp } from "@/lib/store";

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const { signIn, signUp, mode: storage } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [classe, setClasse] = useState("3e");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    const msg = mode === "signin" ? await signIn(email, password) : await signUp(email, password, name, classe);
    setLoading(false);
    if (msg === null) router.push("/tableau-de-bord");
    else if (msg.startsWith("Compte créé")) setInfo(msg);
    else setError(msg);
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card animate-pop">
        <div className="mb-5 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow">
            {mode === "signin" ? <LogIn /> : <UserPlus />}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold">{mode === "signin" ? "Connexion" : "Créer un compte"}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {mode === "signin" ? "Retrouve ta progression et tes badges." : "Sauvegarde tes progrès et apparais dans le classement."}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && (
            <div className="grid grid-cols-[1fr_auto] gap-3">
              <div>
                <label className="label" htmlFor="name">Prénom ou pseudo</label>
                <input id="name" className="input" required maxLength={30} value={name} onChange={(e) => setName(e.target.value)} placeholder="Adem" />
              </div>
              <div>
                <label className="label" htmlFor="classe">Classe</label>
                <select id="classe" className="input" value={classe} onChange={(e) => setClasse(e.target.value)}>
                  {["3e", "3e A", "3e B", "3e C", "3e D", "3e E", "4e"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
          <div>
            <label className="label" htmlFor="email">Adresse e-mail</label>
            <input id="email" type="email" autoComplete="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="input"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {mode === "signup" && <p className="mt-1 text-xs text-slate-500">6 caractères minimum.</p>}
          </div>
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700 dark:bg-red-500/10 dark:text-red-400">{error}</p>}
          {info && <p className="rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">{info}</p>}
          <button className="btn-primary w-full" disabled={loading}>
            {loading && <Loader2 size={16} className="animate-spin" />}
            {mode === "signin" ? "Se connecter" : "Créer mon compte"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          {mode === "signin" ? (
            <>Pas encore de compte ? <Link className="font-bold text-brand-600" href="/inscription">Inscris-toi</Link></>
          ) : (
            <>Déjà inscrit ? <Link className="font-bold text-brand-600" href="/connexion">Connecte-toi</Link></>
          )}
        </p>
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800/50">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-600" />
          {storage === "supabase"
            ? "Authentification sécurisée par Supabase : ton mot de passe est chiffré et n'est jamais stocké en clair."
            : "Mode local : ton compte est enregistré uniquement sur cet appareil (mot de passe haché). Configure Supabase pour synchroniser entre appareils."}
        </p>
      </div>
    </div>
  );
}
