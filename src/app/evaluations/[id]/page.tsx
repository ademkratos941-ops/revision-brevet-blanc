import { notFound } from "next/navigation";
import { ALL_EVALUATIONS, getEvaluation, parseGeneratedId } from "@/data/evaluations";
import { ExamRunner } from "@/components/ExamRunner";

export function generateStaticParams() {
  return ALL_EVALUATIONS.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: (getEvaluation(id) ?? parseGeneratedId(id))?.title ?? "Évaluation" };
}

export default async function EvaluationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const evaluation = getEvaluation(id) ?? parseGeneratedId(id);
  if (!evaluation) notFound();
  return <ExamRunner evaluation={evaluation} />;
}
