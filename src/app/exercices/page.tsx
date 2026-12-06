"use client";

import { PencilLine } from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { chaptersOf, exercisesBySubject } from "@/data/exercises";
import { PageHeader, ProgressBar, SubjectCard } from "@/components/ui";
import { useApp } from "@/lib/store";
import { GradePicker } from "@/components/GradePicker";

export default function ExercicesPage() {
  const { progress, grade } = useApp();
  return (
    <>
      <PageHeader
        icon={PencilLine}
        title="Exercices"
        subtitle={`Niveau ${grade} · classés par matière et chapitre : QCM, textes à trous, vrai/faux, rédaction et calcul.`}
      >
        <GradePicker />
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((s) => {
          const list = exercisesBySubject(s.id, grade);
          const done = list.filter((e) => progress.doneExercises.includes(e.id)).length;
          return (
            <SubjectCard
              key={s.id}
              subject={s}
              href={`/exercices/${s.id}`}
              footer={
                <>
                  <div className="mb-1.5 flex justify-between text-slate-600 dark:text-slate-400">
                    <span>
                      {list.length} exercices · {chaptersOf(s.id, grade).length} chapitres
                    </span>
                    <span className="font-bold">
                      {done}/{list.length}
                    </span>
                  </div>
                  <ProgressBar value={list.length ? (done / list.length) * 100 : 0} color={s.color} />
                </>
              }
            />
          );
        })}
      </div>
    </>
  );
}
