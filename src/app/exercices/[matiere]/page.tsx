import { notFound } from "next/navigation";
import { SUBJECTS, getSubject } from "@/data/subjects";
import { ExerciseList } from "@/components/ExerciseList";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ matiere: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ matiere: string }> }) {
  const { matiere } = await params;
  return { title: `Exercices ${getSubject(matiere)?.name ?? ""}` };
}

export default async function ExercicesMatierePage({ params }: { params: Promise<{ matiere: string }> }) {
  const { matiere } = await params;
  const subject = getSubject(matiere);
  if (!subject) notFound();
  return <ExerciseList subjectId={subject.id} />;
}
