"use client";

/**
 * Page « Installer l'application » : installation gratuite sur iPhone/iPad, Android et ordinateur,
 * sans passer par l'App Store ni le Play Store (Progressive Web App).
 */
import { useEffect, useState } from "react";
import { CheckCircle2, Download, Laptop, Share, Smartphone, SquarePlus, MoreVertical, Apple } from "lucide-react";
import { PageHeader } from "@/components/ui";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Platform = "ios" | "android" | "desktop";

export default function InstallerPage() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [platform, setPlatform] = useState<Platform>("desktop");

  useEffect(() => {
    const ua = navigator.userAgent;
    const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    setPlatform(/iPhone|iPad|iPod/.test(ua) || iPadOS ? "ios" : /Android/.test(ua) ? "android" : "desktop");
    setInstalled(
      window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as unknown as { standalone?: boolean }).standalone === true,
    );
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === "accepted") setInstalled(true);
    setDeferred(null);
  };

  const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
    <li className="flex gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{n}</span>
      <span className="pt-0.5">{children}</span>
    </li>
  );

  const tabs: { id: Platform; label: string; icon: typeof Smartphone }[] = [
    { id: "ios", label: "iPhone / iPad", icon: Apple },
    { id: "android", label: "Android", icon: Smartphone },
    { id: "desktop", label: "Ordinateur", icon: Laptop },
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        icon={Download}
        title="Installer l'application"
        subtitle="Gratuit, sans App Store ni Play Store : l'appli s'installe directement depuis ce site."
      />

      {installed ? (
        <div className="card mb-5 flex items-center gap-3 border-green-500/40 bg-green-50 dark:bg-green-500/10">
          <CheckCircle2 className="text-green-600" />
          <p className="font-semibold">L&apos;application est installée sur cet appareil. Bonnes révisions !</p>
        </div>
      ) : (
        deferred && (
          <div className="card mb-5 text-center animate-pop">
            <p className="font-semibold">Ton appareil permet l&apos;installation en un clic :</p>
            <button className="btn-accent mt-3 w-full text-base" onClick={install}>
              <Download size={18} /> Installer Révision Brevet Blanc
            </button>
          </div>
        )
      )}

      <div className="mb-4 grid grid-cols-3 gap-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setPlatform(id)}
            className={`btn flex-col !gap-1 !py-3 ${platform === id ? "bg-brand-600 text-white" : "btn-ghost"}`}
          >
            <Icon size={20} />
            <span className="text-xs sm:text-sm">{label}</span>
          </button>
        ))}
      </div>

      <div className="card animate-fade-up" key={platform}>
        {platform === "ios" && (
          <>
            <h2 className="mb-3 text-lg font-bold">Sur iPhone ou iPad (Safari)</h2>
            <ol className="space-y-3">
              <Step n={1}>Ouvre ce site dans <b>Safari</b> (obligatoire sur iPhone).</Step>
              <Step n={2}>
                Touche le bouton <b>Partager</b> <Share size={16} className="inline text-brand-600" /> en bas de l&apos;écran (ou en haut sur iPad).
              </Step>
              <Step n={3}>
                Fais défiler et choisis <b>« Sur l&apos;écran d&apos;accueil »</b> <SquarePlus size={16} className="inline text-brand-600" />.
              </Step>
              <Step n={4}>Touche <b>Ajouter</b> : l&apos;icône « Brevet Blanc » apparaît comme une vraie application.</Step>
            </ol>
          </>
        )}
        {platform === "android" && (
          <>
            <h2 className="mb-3 text-lg font-bold">Sur Android (Chrome)</h2>
            <ol className="space-y-3">
              <Step n={1}>Ouvre ce site dans <b>Chrome</b>.</Step>
              <Step n={2}>
                Touche le menu <MoreVertical size={16} className="inline text-brand-600" /> en haut à droite.
              </Step>
              <Step n={3}>
                Choisis <b>« Installer l&apos;application »</b> (ou « Ajouter à l&apos;écran d&apos;accueil »).
              </Step>
              <Step n={4}>Confirme : l&apos;application apparaît avec tes autres applis.</Step>
            </ol>
          </>
        )}
        {platform === "desktop" && (
          <>
            <h2 className="mb-3 text-lg font-bold">Sur ordinateur (Windows, Mac, Linux, Chromebook)</h2>
            <ol className="space-y-3">
              <Step n={1}>Ouvre ce site dans <b>Google Chrome</b> ou <b>Microsoft Edge</b>.</Step>
              <Step n={2}>
                Clique sur l&apos;icône d&apos;installation <Download size={16} className="inline text-brand-600" /> à droite de la barre d&apos;adresse
                (ou menu ⋮ → « Installer Révision Brevet Blanc »).
              </Step>
              <Step n={3}>Clique sur <b>Installer</b> : l&apos;appli s&apos;ouvre dans sa propre fenêtre et se trouve dans le menu Démarrer / le Dock.</Step>
              <Step n={4}>
                Sur Mac avec <b>Safari</b> : menu <b>Fichier → Ajouter au Dock</b>.
              </Step>
            </ol>
          </>
        )}
      </div>

      <div className="card mt-5 text-sm text-slate-600 dark:text-slate-400">
        <p className="font-bold text-slate-800 dark:text-slate-200">Pourquoi pas sur l&apos;App Store ?</p>
        <p className="mt-1">
          Publier sur l&apos;App Store coûte 99 $ par an. Cette technologie (« application web progressive ») offre la même expérience
          gratuitement : icône sur l&apos;écran d&apos;accueil, plein écran, fonctionnement hors connexion pour les pages déjà ouvertes, et mises à
          jour automatiques.
        </p>
      </div>
    </div>
  );
}
