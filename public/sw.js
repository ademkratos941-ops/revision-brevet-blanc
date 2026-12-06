/*
 * Service worker de Révision Brevet Blanc.
 * - Pages : réseau d'abord, puis copie en cache si hors connexion.
 * - Fichiers statiques (JS, CSS, icônes) : cache d'abord.
 * Les fiches et exercices déjà visités restent donc disponibles sans Internet.
 */
const VERSION = "rbb-v1";
const PRECACHE = [
  "/",
  "/fiches",
  "/cartes-mentales",
  "/exercices",
  "/evaluations",
  "/calculateur",
  "/revision-du-jour",
  "/tableau-de-bord",
  "/hors-ligne",
  "/icon-192.png",
  "/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => Promise.allSettled(PRECACHE.map((u) => cache.add(u)))).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  const isStatic = url.pathname.startsWith("/_next/static/") || /\.(png|svg|ico|woff2?|css|js)$/.test(url.pathname);

  if (isStatic) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
            return res;
          }),
      ),
    );
    return;
  }

  // Pages et données : réseau d'abord
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("/hors-ligne") : undefined)).then(
          (r) => r || new Response("Hors connexion", { status: 503 }),
        ),
      ),
  );
});
