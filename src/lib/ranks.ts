/**
 * Les 10 rangs, débloqués avec les points d'expérience (XP).
 * XP gagnés : 10 XP par point obtenu, +5 par fiche lue, +50 par révision du jour.
 */
export interface Rank {
  name: string;
  min: number;
  emoji: string;
  /** Dégradé CSS du badge. */
  gradient: string;
}

export const RANKS: Rank[] = [
  { name: "Bronze", min: 0, emoji: "🥉", gradient: "linear-gradient(135deg,#b45309,#d97706)" },
  { name: "Argent", min: 250, emoji: "🥈", gradient: "linear-gradient(135deg,#64748b,#cbd5e1)" },
  { name: "Or", min: 600, emoji: "🥇", gradient: "linear-gradient(135deg,#ca8a04,#facc15)" },
  { name: "Diamant", min: 1200, emoji: "💎", gradient: "linear-gradient(135deg,#0891b2,#67e8f9)" },
  { name: "Rubis", min: 2000, emoji: "❤️‍🔥", gradient: "linear-gradient(135deg,#be123c,#fb7185)" },
  { name: "Saphir", min: 3200, emoji: "🔷", gradient: "linear-gradient(135deg,#1d4ed8,#60a5fa)" },
  { name: "Émeraude", min: 4800, emoji: "💚", gradient: "linear-gradient(135deg,#047857,#34d399)" },
  { name: "Maître", min: 7000, emoji: "🔮", gradient: "linear-gradient(135deg,#6d28d9,#c084fc)" },
  { name: "Grand Maître", min: 10000, emoji: "🌟", gradient: "linear-gradient(135deg,#9333ea,#f97316)" },
  { name: "Champion", min: 14000, emoji: "🏆", gradient: "linear-gradient(135deg,#f97316,#facc15,#ef4444)" },
];

export function rankFor(xp: number) {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (xp >= r.min) index = i;
  });
  const rank = RANKS[index];
  const next = RANKS[index + 1];
  const progress = next ? (xp - rank.min) / (next.min - rank.min) : 1;
  return { rank, index, next, progress: Math.max(0, Math.min(1, progress)), toNext: next ? next.min - xp : 0 };
}
