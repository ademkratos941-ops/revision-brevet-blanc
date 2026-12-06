import type { Metadata } from "next";
import { Flashcards } from "./Flashcards";

export const metadata: Metadata = { title: "Cartes flash" };

export default function FlashcardsPage() {
  return <Flashcards />;
}
