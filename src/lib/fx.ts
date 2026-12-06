/**
 * Effets visuels et tactiles : confettis, vibrations, petits sons.
 * Aucune dépendance : un canvas temporaire est ajouté puis retiré de la page.
 */

const COLORS = ["#2563eb", "#3b82f6", "#f97316", "#fb923c", "#22c55e", "#eab308", "#ec4899", "#a855f7"];

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** Vibration courte (Android ; ignorée sans erreur sur iPhone et ordinateur). */
export function haptic(pattern: number | number[] = 12) {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    /* rien */
  }
}

export const hapticSuccess = () => haptic([15, 40, 25]);
export const hapticError = () => haptic([60, 40, 60]);

let audio: AudioContext | null = null;
/** Petit « ding » (réussite) ou « bzz » (erreur), si le son est activé. */
export function sound(kind: "success" | "error" | "levelup") {
  if (typeof window === "undefined" || localStorage.getItem("rbb:sound") === "off") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audio ??= new AC();
    const notes = kind === "success" ? [660, 880] : kind === "levelup" ? [523, 659, 784, 1046] : [220, 180];
    notes.forEach((f, i) => {
      const o = audio!.createOscillator();
      const g = audio!.createGain();
      o.type = kind === "error" ? "square" : "sine";
      o.frequency.value = f;
      const t = audio!.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(kind === "error" ? 0.04 : 0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(audio!.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  } catch {
    /* rien */
  }
}

/** Pluie de confettis. */
export function confetti(opts: { count?: number; origin?: { x: number; y: number } } = {}) {
  if (typeof document === "undefined" || reducedMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999";
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);
  const ox = (opts.origin?.x ?? 0.5) * window.innerWidth;
  const oy = (opts.origin?.y ?? 0.6) * window.innerHeight;
  const parts = Array.from({ length: opts.count ?? 140 }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
    const speed = 8 + Math.random() * 10;
    return {
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      round: Math.random() < 0.3,
    };
  });
  const start = performance.now();
  const tick = (now: number) => {
    const t = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const p of parts) {
      p.vy += 0.32;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / 2600);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot)));
      ctx.restore();
    }
    if (t < 2800) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}

/** Célébration complète : confettis + son + vibration. */
export function celebrate(big = false) {
  confetti({ count: big ? 220 : 120 });
  if (big) setTimeout(() => confetti({ count: 120, origin: { x: 0.2, y: 0.7 } }), 250);
  if (big) setTimeout(() => confetti({ count: 120, origin: { x: 0.8, y: 0.7 } }), 450);
  sound(big ? "levelup" : "success");
  hapticSuccess();
}

/** Retour immédiat après une réponse. */
export function feedback(ok: boolean) {
  if (ok) {
    sound("success");
    hapticSuccess();
  } else {
    sound("error");
    hapticError();
  }
}
