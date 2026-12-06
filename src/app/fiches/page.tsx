"use client";

import { BookOpen, CheckCircle2 } from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { PageHeader, SubjectCard } from "@/components/ui";
import { useApp } from "@/lib/store";
import { GradePicker } from "@/components/GradePicker";

export default function FichesPage() {
  const { progress, grade } = useApp();
  return (
    <>
      <PageHeader
        icon={BookOpen}
        title="Fiches de révision"
        subtitle={`Programme de ${grade} : cours synthétique, définitions, repères et méthodes pour chaque matière.`}
      >
        <GradePicker />
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((s) => (
          <SubjectCard
            key={s.id}
            subject={s}
            href={`/fiches/${s.id}`}
            footer={
              progress.readFiches.includes(s.id) ? (
                <span className="inline-flex items-center gap-1 font-semibold text-green-600">
                  <CheckCircle2 size={16} /> Fiche lue
                </span>
              ) : (
                <span className="font-semibold text-brand-600">Ouvrir la fiche →</span>
              )
            }
          />
        ))}
      </div>
    </>
  );
}
