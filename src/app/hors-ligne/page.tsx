import Link from "next/link";

export const metadata = { title: "Hors connexion" };

export default function HorsLignePage() {
  return (
    <div className="card mx-auto max-w-md text-center">
      <p className="text-5xl">📡</p>
      <h1 className="mt-2 text-xl font-extrabold">Tu es hors connexion</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">
        Cette page n&apos;a pas encore été enregistrée sur ton appareil. Les fiches et exercices déjà ouverts restent disponibles.
      </p>
      <Link href="/" className="btn-primary mt-4">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
