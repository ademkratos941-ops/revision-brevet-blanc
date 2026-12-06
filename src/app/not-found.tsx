import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card mx-auto max-w-md text-center">
      <p className="text-5xl">🧭</p>
      <h1 className="mt-2 text-xl font-extrabold">Page introuvable</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">Cette page n&apos;existe pas (ou plus).</p>
      <Link href="/" className="btn-primary mt-4">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
