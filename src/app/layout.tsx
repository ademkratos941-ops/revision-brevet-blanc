import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { MobileTabBar } from "@/components/MobileTabBar";
import { PwaRegister } from "@/components/PwaRegister";
import { FloatingTools } from "@/components/tools/FloatingTools";
import { RankUpWatcher } from "@/components/RankUpWatcher";
import { PageTransition } from "@/components/PageTransition";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Révision Brevet Blanc", template: "%s · Révision Brevet Blanc" },
  description:
    "Prépare le brevet blanc : fiches de révision, cartes mentales, exercices corrigés, brevets blancs notés et calculateur de moyenne.",
  applicationName: "Révision Brevet Blanc",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon-32.png", sizes: "32x32" }, { url: "/icon-192.png", sizes: "192x192" }],
    apple: "/apple-touch-icon.png",
  },
  // Installation sur iPhone / iPad (« Sur l'écran d'accueil »)
  appleWebApp: { capable: true, title: "Brevet Blanc", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2563eb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

/** Applique le thème (clair/sombre) avant l'affichage pour éviter un flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('rbb:theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={nunito.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <AppProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 xl:pb-12">
            <PageTransition>{children}</PageTransition>
          </main>
          <footer className="mx-auto hidden max-w-6xl px-6 pb-8 text-center text-xs text-slate-500 xl:block">
            Révision Brevet Blanc · Contenus d&apos;entraînement conformes aux programmes du collège (6e → 3e) · Calcul du DNB selon les règles
            en vigueur depuis la session 2026
          </footer>
          <MobileTabBar />
          <FloatingTools />
          <RankUpWatcher />
          <PwaRegister />
        </AppProvider>
      </body>
    </html>
  );
}
