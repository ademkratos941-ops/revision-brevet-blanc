import type { MetadataRoute } from "next";

/** Manifeste PWA : permet d'installer l'application sur téléphone, tablette et ordinateur. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Révision Brevet Blanc",
    short_name: "Brevet Blanc",
    description: "Fiches, cartes mentales, exercices corrigés et brevets blancs pour réussir le brevet.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    lang: "fr",
    categories: ["education"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Révision du jour", url: "/revision-du-jour" },
      { name: "Exercices", url: "/exercices" },
      { name: "Calculateur", url: "/calculateur" },
    ],
  };
}
