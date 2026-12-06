"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Brain } from "lucide-react";
import { SUBJECTS, getSubject } from "@/data/subjects";
import { MINDMAPS } from "@/data/mindmaps";
import { PageHeader } from "./ui";
import { MindMap } from "./MindMap";

/** Sélecteur de matière + carte mentale correspondante. */
export function MindMapsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const subject = getSubject(params.get("matiere") ?? "") ?? SUBJECTS[0];

  return (
    <>
      <PageHeader icon={Brain} title="Cartes mentales" subtitle="Visualise un chapitre en un coup d'œil. Zoome, déplace et télécharge en PDF." />
      <div className="no-print mb-4 flex gap-2 overflow-x-auto pb-2">
        {SUBJECTS.map((s) => {
          const active = s.id === subject.id;
          return (
            <button
              key={s.id}
              onClick={() => router.replace(`/cartes-mentales?matiere=${s.id}`, { scroll: false })}
              className={`btn shrink-0 ${active ? "text-white shadow" : "btn-ghost"}`}
              style={active ? { background: s.color } : undefined}
            >
              {s.emoji} {s.short}
            </button>
          );
        })}
      </div>
      <MindMap key={subject.id} data={MINDMAPS[subject.id]} color={subject.color} title={subject.name} />
    </>
  );
}
