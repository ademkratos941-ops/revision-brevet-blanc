"use client";

/**
 * Cartes flash : on retourne la carte d'un tap, puis on la fait glisser
 * à droite (« Je sais ») ou à gauche (« À revoir »). Fonctionne au doigt, à la souris et au clavier.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Layers, RotateCcw, Shuffle, X } from "lucide-react";
import { SUBJECTS, SUBJECT_MAP } from "@/data/subjects";
import { getFiche } from "@/data/fiches";
import { PageHeader } from "@/components/ui";
import { GradePicker } from "@/components/GradePicker";
import { useApp } from "@/lib/store";
import { celebrate, feedback, haptic } from "@/lib/fx";
import type { SubjectId } from "@/lib/types";

interface Card {
  id: string;
  subject: SubjectId;
  front: string;
  back: string;
  kind: string;
}

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function Flashcards() {
  const { grade } = useApp();
  const [subject, setSubject] = useState<SubjectId | "all">("all");
  const [seed, setSeed] = useState(0);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const all = useMemo(() => {
    if (!mounted) return [] as Card[]; // mélange aléatoire uniquement dans le navigateur
    const subjects = subject === "all" ? SUBJECTS.map((s) => s.id) : [subject];
    const cards: Card[] = [];
    subjects.forEach((s) => {
      const f = getFiche(s, grade);
      f.definitions.forEach((d, i) =>
        cards.push({
          id: `${grade}-${s}-d${i}`,
          subject: s,
          front: d.term,
          back: d.meaning,
          kind: "Définition",
        }),
      );
      f.keyItems.forEach((k, i) =>
        cards.push({
          id: `${grade}-${s}-k${i}`,
          subject: s,
          front: k.label,
          back: k.detail,
          kind: f.keyItemsTitle,
        }),
      );
    });
    return shuffle(cards).slice(0, 30);
    // seed : nouveau mélange à la demande
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, grade, seed, mounted]);

  const [deck, setDeck] = useState<Card[]>(all);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [review, setReview] = useState<Card[]>([]);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    setDeck(all);
    setIndex(0);
    setKnown([]);
    setReview([]);
    setFlipped(false);
  }, [all]);

  const card = deck[index];
  const done = index >= deck.length;

  useEffect(() => {
    if (done && deck.length > 0 && review.length === 0)
      setTimeout(() => celebrate(true), 200);
  }, [done, deck.length, review.length]);

  const answer = (ok: boolean) => {
    if (!card || leaving) return;
    feedback(ok);
    setLeaving(ok ? 1 : -1);
    setTimeout(() => {
      if (ok) setKnown((k) => [...k, card.id]);
      else setReview((r) => [...r, card]);
      setIndex((i) => i + 1);
      setFlipped(false);
      setDx(0);
      setLeaving(0);
    }, 260);
  };

  const flip = () => {
    haptic(8);
    setFlipped((f) => !f);
  };

  // Clavier : espace = retourner, flèches = je sais / à revoir
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === " ") {
        e.preventDefault();
        flip();
      } else if (e.key === "ArrowRight") answer(true);
      else if (e.key === "ArrowLeft") answer(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const d = e.clientX - drag.current.x;
    if (Math.abs(d) > 6) drag.current.moved = true;
    setDx(d);
  };
  const onUp = () => {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    if (dx > 90) answer(true);
    else if (dx < -90) answer(false);
    else {
      setDx(0);
      if (!moved) flip();
    }
  };

  const restart = (cards: Card[]) => {
    haptic(10);
    setDeck(shuffle(cards));
    setIndex(0);
    setKnown([]);
    setReview([]);
    setFlipped(false);
  };

  const tx = leaving ? leaving * 600 : dx;
  const s = card ? SUBJECT_MAP[card.subject] : null;

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader
        title="Cartes flash"
        subtitle={`Retourne la carte, puis glisse à droite si tu sais, à gauche pour la revoir. Niveau ${grade}.`}
      >
        <GradePicker />
      </PageHeader>

      <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
        <button
          className={`chip shrink-0 py-1.5 text-sm transition ${subject === "all" ? "bg-brand-600 text-white" : "bg-white shadow-sm dark:bg-slate-800"}`}
          onClick={() => setSubject("all")}
        >
          <Layers size={14} /> Toutes
        </button>
        {SUBJECTS.map((x) => (
          <button
            key={x.id}
            className={`chip shrink-0 py-1.5 text-sm transition ${subject === x.id ? "bg-brand-600 text-white" : "bg-white shadow-sm dark:bg-slate-800"}`}
            onClick={() => setSubject(x.id)}
          >
            {x.emoji} {x.short}
          </button>
        ))}
      </div>

      {!mounted ? (
        <div className="h-80 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
      ) : deck.length === 0 ? (
        <p className="card text-center text-slate-500">
          Pas encore de cartes pour ce choix.
        </p>
      ) : done ? (
        <div className="card text-center animate-bounce-in">
          <p className="text-5xl">{review.length === 0 ? "🏆" : "💪"}</p>
          <p className="mt-3 text-2xl font-extrabold">
            {known.length} / {deck.length} cartes sues
          </p>
          <p className="mt-1 text-slate-500">
            {review.length === 0
              ? "Parfait, tu connais tout ce paquet !"
              : `${review.length} carte(s) à revoir. On recommence avec celles-là ?`}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {review.length > 0 && (
              <button className="btn-accent" onClick={() => restart(review)}>
                <RotateCcw size={16} /> Revoir les {review.length} cartes
              </button>
            )}
            <button className="btn-ghost" onClick={() => setSeed((x) => x + 1)}>
              <Shuffle size={16} /> Nouveau paquet
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-500">
            <span>
              Carte {index + 1} / {deck.length}
            </span>
            <span className="flex gap-3">
              <span className="text-green-600">✓ {known.length}</span>
              <span className="text-red-500">↺ {review.length}</span>
            </span>
          </div>
          <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-500"
              style={{ width: `${(index / deck.length) * 100}%` }}
            />
          </div>

          <div className="relative h-80">
            {/* carte suivante, en dessous */}
            {deck[index + 1] && (
              <div className="absolute inset-0 translate-y-3 scale-95 rounded-3xl border border-slate-200 bg-white opacity-70 dark:border-slate-800 dark:bg-slate-900" />
            )}
            <div key={card.id} className="absolute inset-0 animate-slide-in">
              <div
                className="flip-scene absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
                style={{
                  transform: `translateX(${tx}px) rotate(${tx / 18}deg)`,
                  transition: drag.current
                    ? "none"
                    : "transform 0.26s ease-out",
                }}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                data-testid="flashcard"
              >
                <div
                  className={`flip-card relative h-full w-full ${flipped ? "is-flipped" : ""}`}
                >
                  <div className="flip-face absolute inset-0 flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                    <span className={`chip self-start ${s?.badgeClass}`}>
                      {s?.emoji} {s?.short} · {card.kind}
                    </span>
                    <p className="my-auto text-center text-2xl font-extrabold leading-snug sm:text-3xl">
                      {card.front}
                    </p>
                    <p className="text-center text-xs font-semibold text-slate-400">
                      Touche pour retourner
                    </p>
                  </div>
                  <div className="flip-face flip-back absolute inset-0 flex flex-col rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white shadow-xl">
                    <span className="chip self-start bg-white/20">
                      {card.front}
                    </span>
                    <p className="my-auto overflow-y-auto text-center text-lg font-semibold leading-relaxed">
                      {card.back}
                    </p>
                    <p className="text-center text-xs font-semibold text-white/60">
                      Glisse ← ou → pour répondre
                    </p>
                  </div>
                </div>
                {/* tampons « Je sais » / « À revoir » pendant le glissement */}
                <span
                  className="pointer-events-none absolute left-5 top-16 rotate-[-12deg] rounded-lg border-4 border-green-500 px-2 text-xl font-extrabold text-green-500"
                  style={{ opacity: Math.max(0, tx / 100) }}
                >
                  JE SAIS
                </span>
                <span
                  className="pointer-events-none absolute right-5 top-16 rotate-[12deg] rounded-lg border-4 border-red-500 px-2 text-xl font-extrabold text-red-500"
                  style={{ opacity: Math.max(0, -tx / 100) }}
                >
                  À REVOIR
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5">
            <button
              onClick={() => answer(false)}
              aria-label="À revoir"
              className="grid h-16 w-16 place-items-center rounded-full bg-white text-red-500 shadow-lg ring-1 ring-slate-200 transition hover:scale-110 active:scale-90 dark:bg-slate-900 dark:ring-slate-700"
            >
              <X size={30} strokeWidth={3} />
            </button>
            <button
              onClick={flip}
              aria-label="Retourner"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 shadow ring-1 ring-slate-200 transition hover:rotate-180 active:scale-90 dark:bg-slate-900 dark:ring-slate-700"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={() => answer(true)}
              aria-label="Je sais"
              className="grid h-16 w-16 place-items-center rounded-full bg-white text-green-600 shadow-lg ring-1 ring-slate-200 transition hover:scale-110 active:scale-90 dark:bg-slate-900 dark:ring-slate-700"
            >
              <Check size={30} strokeWidth={3} />
            </button>
          </div>
          <p className="mt-3 hidden text-center text-xs text-slate-400 sm:block">
            Clavier : Espace pour retourner, ← à revoir, → je sais
          </p>
        </>
      )}
    </div>
  );
}
