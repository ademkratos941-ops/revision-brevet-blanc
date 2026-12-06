import { notFound } from "next/navigation";
import { SUBJECTS, getSubject } from "@/data/subjects";
import { FicheView } from "@/components/FicheView";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ matiere: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ matiere: string }> }) {
  const { matiere } = await params;
  return { title: `Fiche ${getSubject(matiere)?.name ?? ""}` };
}

export default async function FichePage({ params }: { params: Promise<{ matiere: string }> }) {
  const { matiere } = await params;
  const subject = getSubject(matiere);
  if (!subject) notFound();
  return <FicheView subjectId={subject.id} />;
}
