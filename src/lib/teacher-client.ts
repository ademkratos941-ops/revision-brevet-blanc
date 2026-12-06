/** Appel côté navigateur de la correction « professeur » (IA ou automatique). */
import type { RedactionExercise, TeacherFeedback } from "./types";
import { autoTeacher } from "./teacher";

export async function fetchTeacher(ex: RedactionExercise, text: string, timeoutMs = 25000): Promise<TeacherFeedback> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch("/api/corriger", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exerciseId: ex.id, text }),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()) as TeacherFeedback;
  } catch {
    return autoTeacher(ex, text);
  } finally {
    clearTimeout(timer);
  }
}
