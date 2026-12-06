import { Suspense } from "react";
import { MindMapsBrowser } from "@/components/MindMapsBrowser";

export const metadata = { title: "Cartes mentales" };

export default function CartesMentalesPage() {
  return (
    <Suspense>
      <MindMapsBrowser />
    </Suspense>
  );
}
