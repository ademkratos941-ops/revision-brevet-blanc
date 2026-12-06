"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Brain } from "lucide-react";
import { SUBJECTS, getSubject } from "@/data/subjects";
import { getMindMap } from "@/data/mindmaps";
import { useApp } from "@/lib/store";
import { GradePicker } from "./GradePicker";
import { PageHeader } from "./ui";
import { MindMap } from "./MindMap";

/** Sélecteur de matière + carte mentale correspondante. */
export function MindMapsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const { grade } = useApp();
  const subject = getSubject(params.get("matiere") ?? "") ?? SUBJECTS[0];

  return (
    <>
      <PageHeader icon={Brain} title="Cartes mentales" subtitle={`Programme de ${grade}. Zoome, déplace et télécharge en PDF.`}>
        <GradePicker />
      </PageHeader>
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
      <MindMap key={subject.id + grade} data={getMindMap(subject.id, grade)} color={subject.color} title={`${subject.name} ${grade}`} />
    </>
  );
}
