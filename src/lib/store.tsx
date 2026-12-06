"use client";

/**
 * État global : utilisateur connecté + progression.
 *
 * Deux modes de stockage, choisis automatiquement :
 *  - Supabase (si NEXT_PUBLIC_SUPABASE_URL / ANON_KEY sont définies) : authentification sécurisée
 *    (mots de passe gérés par Supabase Auth) et progression sauvegardée dans la base.
 *  - Local (par défaut) : comptes et progression dans le localStorage du navigateur.
 *    Pratique pour tester ou pour un usage sur un seul appareil.
 *
 * Sans compte, l'élève peut tout utiliser en « invité » : sa progression est gardée sur l'appareil
 * et reprise automatiquement lors de l'inscription.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Attempt, Grade, Progress, SubjectId, UserProfile } from "./types";
import { GRADES } from "./types";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import { dayKey, xpFor } from "./badges";

const EMPTY_PROGRESS: Progress = {
  attempts: [],
  doneExercises: [],
  readFiches: [],
  activeDays: [],
  dailyDone: [],
  xp: 0,
};

const K_USERS = "rbb:users";
const K_SESSION = "rbb:session";
const kProgress = (id: string) => `rbb:progress:${id}`;
const GUEST = "guest";

interface LocalUserRecord {
  profile: UserProfile;
  salt: string;
  hash: string;
}

interface AppState {
  ready: boolean;
  user: UserProfile | null;
  progress: Progress;
  mode: "supabase" | "local";
  /** Niveau de classe choisi (6e, 5e, 4e, 3e). */
  grade: Grade;
  setGrade(g: Grade): void;
  signUp(email: string, password: string, displayName: string, classe: string): Promise<string | null>;
  signIn(email: string, password: string): Promise<string | null>;
  signOut(): Promise<void>;
  updateProfile(p: Partial<UserProfile>): Promise<void>;
  recordAttempt(a: Omit<Attempt, "id" | "date" | "on20">, succeededExerciseIds?: string[]): void;
  markFicheRead(id: SubjectId): void;
  markDailyDone(): void;
  saveCalculator(values: Record<string, number | null>): void;
  resetProgress(): void;
}

const Ctx = createContext<AppState | null>(null);

/* ------------------------- utilitaires locaux ------------------------- */

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage plein ou désactivé : on ignore */
  }
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function uid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Fusionne deux progressions (utile quand un invité crée son compte). */
function mergeProgress(a: Progress, b: Progress): Progress {
  const ids = new Set(a.attempts.map((x) => x.id));
  return {
    attempts: [...a.attempts, ...b.attempts.filter((x) => !ids.has(x.id))].sort((x, y) => x.date.localeCompare(y.date)),
    doneExercises: [...new Set([...a.doneExercises, ...b.doneExercises])],
    readFiches: [...new Set([...a.readFiches, ...b.readFiches])],
    activeDays: [...new Set([...a.activeDays, ...b.activeDays])],
    dailyDone: [...new Set([...a.dailyDone, ...b.dailyDone])],
    calculator: a.calculator ?? b.calculator,
    xp: a.xp + b.xp,
  };
}

const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐸", "🦉", "🐬", "🚀", "⭐", "🎧"];

/* ------------------------------ provider ------------------------------ */

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const mode = isSupabaseConfigured ? "supabase" : "local";
  const [grade, setGradeState] = useState<Grade>("3e");

  // Niveau : préférence mémorisée, sinon déduite de la classe du profil.
  useEffect(() => {
    const saved = readJSON<Grade | null>("rbb:grade", null);
    const fromProfile = user?.classe?.slice(0, 2) as Grade | undefined;
    if (saved && GRADES.includes(saved)) setGradeState(saved);
    else if (fromProfile && GRADES.includes(fromProfile)) setGradeState(fromProfile);
  }, [user?.classe]);

  const setGrade = (g: Grade) => {
    setGradeState(g);
    writeJSON("rbb:grade", g);
  };
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadedFor = useRef<string | null>(null);

  /** Charge la progression d'un utilisateur (ou de l'invité). */
  const loadProgress = useCallback(
    async (u: UserProfile | null) => {
      const guest = readJSON<Progress>(kProgress(GUEST), EMPTY_PROGRESS);
      if (!u) {
        loadedFor.current = GUEST;
        setProgress({ ...EMPTY_PROGRESS, ...guest });
        return;
      }
      let p: Progress = readJSON<Progress>(kProgress(u.id), EMPTY_PROGRESS);
      const sb = getSupabase();
      if (sb) {
        const { data } = await sb.from("progress").select("data").eq("user_id", u.id).maybeSingle();
        if (data?.data) p = data.data as Progress;
      }
      // Reprise de la progression « invité » lors de la première connexion.
      if (guest.attempts.length || guest.doneExercises.length) {
        p = mergeProgress({ ...EMPTY_PROGRESS, ...p }, guest);
        localStorage.removeItem(kProgress(GUEST));
      }
      loadedFor.current = u.id;
      setProgress({ ...EMPTY_PROGRESS, ...p });
    },
    [],
  );

  /* Initialisation : session existante ? */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const sb = getSupabase();
      let u: UserProfile | null = null;
      if (sb) {
        const { data } = await sb.auth.getSession();
        const su = data.session?.user;
        if (su) u = await fetchSupabaseProfile(su.id, su.email ?? "");
      } else {
        const sessionId = readJSON<string | null>(K_SESSION, null);
        const users = readJSON<Record<string, LocalUserRecord>>(K_USERS, {});
        const rec = Object.values(users).find((r) => r.profile.id === sessionId);
        u = rec?.profile ?? null;
      }
      if (cancelled) return;
      setUser(u);
      await loadProgress(u);
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [loadProgress]);

  /* Sauvegarde (différée de 600 ms) à chaque changement de progression. */
  useEffect(() => {
    if (!ready || loadedFor.current === null) return;
    const id = user?.id ?? GUEST;
    if (loadedFor.current !== id) return;
    writeJSON(kProgress(id), progress);
    const sb = getSupabase();
    if (sb && user) {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(async () => {
        await sb.from("progress").upsert({ user_id: user.id, data: progress, updated_at: new Date().toISOString() });
        await sb.from("profiles").update({ xp: progress.xp }).eq("id", user.id);
      }, 600);
    }
  }, [progress, ready, user]);

  /* ------------------------------ actions ------------------------------ */

  const signUp: AppState["signUp"] = async (email, password, displayName, classe) => {
    email = email.trim().toLowerCase();
    if (password.length < 6) return "Le mot de passe doit contenir au moins 6 caractères.";
    const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    if (GRADES.includes(classe as Grade)) setGrade(classe as Grade);
    const sb = getSupabase();
    if (sb) {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName, classe, avatar } },
      });
      if (error) return traduireErreur(error.message);
      if (!data.session) return "Compte créé ! Vérifie tes e-mails pour confirmer ton adresse, puis connecte-toi.";
      const u = await fetchSupabaseProfile(data.user!.id, email);
      setUser(u);
      await loadProgress(u);
      return null;
    }
    const users = readJSON<Record<string, LocalUserRecord>>(K_USERS, {});
    if (users[email]) return "Un compte existe déjà avec cette adresse e-mail.";
    const salt = uid();
    const profile: UserProfile = {
      id: uid(),
      email,
      displayName: displayName.trim() || email.split("@")[0],
      classe: classe || "3e",
      avatar,
      createdAt: new Date().toISOString(),
    };
    users[email] = { profile, salt, hash: await sha256(salt + password) };
    writeJSON(K_USERS, users);
    writeJSON(K_SESSION, profile.id);
    setUser(profile);
    await loadProgress(profile);
    return null;
  };

  const signIn: AppState["signIn"] = async (email, password) => {
    email = email.trim().toLowerCase();
    const sb = getSupabase();
    if (sb) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return traduireErreur(error.message);
      const u = await fetchSupabaseProfile(data.user.id, email);
      setUser(u);
      await loadProgress(u);
      return null;
    }
    const users = readJSON<Record<string, LocalUserRecord>>(K_USERS, {});
    const rec = users[email];
    if (!rec || rec.hash !== (await sha256(rec.salt + password))) return "E-mail ou mot de passe incorrect.";
    writeJSON(K_SESSION, rec.profile.id);
    setUser(rec.profile);
    await loadProgress(rec.profile);
    return null;
  };

  const signOut = async () => {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
    localStorage.removeItem(K_SESSION);
    setUser(null);
    await loadProgress(null);
  };

  const updateProfile = async (patch: Partial<UserProfile>) => {
    if (!user) return;
    const next = { ...user, ...patch };
    setUser(next);
    const sb = getSupabase();
    if (sb) {
      await sb
        .from("profiles")
        .update({ display_name: next.displayName, classe: next.classe, college: next.college ?? null, avatar: next.avatar })
        .eq("id", user.id);
    } else {
      const users = readJSON<Record<string, LocalUserRecord>>(K_USERS, {});
      if (users[user.email]) {
        users[user.email].profile = next;
        writeJSON(K_USERS, users);
      }
    }
  };

  const touchToday = (p: Progress): Progress => {
    const today = dayKey();
    return p.activeDays.includes(today) ? p : { ...p, activeDays: [...p.activeDays, today] };
  };

  const recordAttempt: AppState["recordAttempt"] = (a, succeeded = []) => {
    setProgress((p) => {
      const attempt: Attempt = {
        ...a,
        id: uid(),
        date: new Date().toISOString(),
        on20: a.max > 0 ? Math.round((a.earned / a.max) * 200) / 10 : 0,
      };
      return touchToday({
        ...p,
        attempts: [...p.attempts, attempt].slice(-500),
        doneExercises: [...new Set([...p.doneExercises, ...succeeded])],
        xp: p.xp + xpFor(a.earned),
      });
    });
  };

  const markFicheRead = (id: SubjectId) =>
    setProgress((p) => (p.readFiches.includes(id) ? p : touchToday({ ...p, readFiches: [...p.readFiches, id], xp: p.xp + 5 })));

  const markDailyDone = () =>
    setProgress((p) => {
      const today = dayKey();
      return p.dailyDone.includes(today) ? p : touchToday({ ...p, dailyDone: [...p.dailyDone, today], xp: p.xp + 50 });
    });

  const saveCalculator = (values: Record<string, number | null>) => setProgress((p) => ({ ...p, calculator: values }));

  const resetProgress = () => setProgress(EMPTY_PROGRESS);

  const value = useMemo<AppState>(
    () => ({
      ready,
      user,
      progress,
      mode,
      grade,
      setGrade,
      signUp,
      signIn,
      signOut,
      updateProfile,
      recordAttempt,
      markFicheRead,
      markDailyDone,
      saveCalculator,
      resetProgress,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready, user, progress, mode, grade],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp doit être utilisé dans <AppProvider>");
  return c;
}

/* --------------------------- Supabase helpers --------------------------- */

async function fetchSupabaseProfile(id: string, email: string): Promise<UserProfile> {
  const sb = getSupabase()!;
  const { data } = await sb.from("profiles").select("*").eq("id", id).maybeSingle();
  return {
    id,
    email,
    displayName: data?.display_name ?? email.split("@")[0],
    classe: data?.classe ?? "3e",
    college: data?.college ?? undefined,
    avatar: data?.avatar ?? "🎓",
    createdAt: data?.created_at ?? new Date().toISOString(),
  };
}

function traduireErreur(msg: string): string {
  if (/invalid login/i.test(msg)) return "E-mail ou mot de passe incorrect.";
  if (/already registered/i.test(msg)) return "Un compte existe déjà avec cette adresse e-mail.";
  if (/email not confirmed/i.test(msg)) return "Confirme d'abord ton adresse e-mail (lien reçu par mail).";
  if (/password/i.test(msg)) return "Mot de passe trop faible (6 caractères minimum).";
  return msg;
}
