import type { Grade, MindNode, SubjectId } from "@/lib/types";
import { getFiche, mindMapFromFiche } from "./fiches";
import { SUBJECT_MAP } from "./subjects";

/**
 * Cartes mentales : une arborescence par matière.
 * La racine porte le nom de la matière, puis 4 à 5 grandes branches.
 */
export const MINDMAPS: Record<SubjectId, MindNode> = {
  francais: {
    label: "Français",
    children: [
      { label: "Grammaire", children: [{ label: "Classes de mots" }, { label: "Fonctions" }, { label: "Phrase complexe" }] },
      { label: "Conjugaison", children: [{ label: "Imparfait / passé simple" }, { label: "Conditionnel" }, { label: "Subjonctif" }] },
      { label: "Figures de style", children: [{ label: "Métaphore" }, { label: "Comparaison" }, { label: "Hyperbole" }, { label: "Antithèse" }] },
      { label: "Genres & registres", children: [{ label: "Autobiographie" }, { label: "Poésie engagée" }, { label: "Théâtre" }, { label: "Lyrique / tragique" }] },
      { label: "Rédaction", children: [{ label: "Plan" }, { label: "Connecteurs" }, { label: "Relecture" }] },
    ],
  },
  maths: {
    label: "Mathématiques",
    children: [
      { label: "Calcul", children: [{ label: "Priorités" }, { label: "Développer / factoriser" }, { label: "Équations" }, { label: "Puissances" }] },
      { label: "Fonctions", children: [{ label: "Image / antécédent" }, { label: "Linéaire f(x)=ax" }, { label: "Affine f(x)=ax+b" }] },
      { label: "Géométrie", children: [{ label: "Pythagore" }, { label: "Thalès" }, { label: "Trigonométrie" }, { label: "Transformations" }] },
      { label: "Grandeurs", children: [{ label: "Aires" }, { label: "Volumes" }, { label: "Vitesse" }] },
      { label: "Stats & probas", children: [{ label: "Moyenne" }, { label: "Médiane" }, { label: "Probabilités" }] },
    ],
  },
  "histoire-geo": {
    label: "Histoire-Géo",
    children: [
      { label: "1914-1918", children: [{ label: "Guerre totale" }, { label: "Verdun 1916" }, { label: "Génocide arménien" }] },
      { label: "Totalitarismes", children: [{ label: "URSS de Staline" }, { label: "Allemagne nazie" }, { label: "Italie fasciste" }] },
      { label: "1939-1945", children: [{ label: "Guerre d'anéantissement" }, { label: "Shoah" }, { label: "Vichy / Résistance" }] },
      { label: "Monde après 1945", children: [{ label: "Guerre froide" }, { label: "Décolonisation" }, { label: "Europe" }] },
      { label: "Géographie", children: [{ label: "Aires urbaines" }, { label: "Espaces productifs" }, { label: "Faible densité" }, { label: "France & UE" }] },
    ],
  },
  emc: {
    label: "EMC",
    children: [
      { label: "République", children: [{ label: "Liberté, Égalité, Fraternité" }, { label: "Symboles" }, { label: "Constitution 1958" }] },
      { label: "Citoyenneté", children: [{ label: "Droits" }, { label: "Devoirs" }, { label: "Vote à 18 ans" }] },
      { label: "Laïcité", children: [{ label: "Loi de 1905" }, { label: "Liberté de conscience" }, { label: "Loi de 2004" }] },
      { label: "Défense", children: [{ label: "JDC" }, { label: "Armées" }, { label: "ONU / OTAN" }] },
    ],
  },
  svt: {
    label: "SVT",
    children: [
      { label: "Génétique", children: [{ label: "ADN / gènes" }, { label: "Allèles" }, { label: "Méiose / fécondation" }] },
      { label: "Immunité", children: [{ label: "Phagocytose" }, { label: "Lymphocytes B / T" }, { label: "Vaccins" }] },
      { label: "Évolution", children: [{ label: "Mutations" }, { label: "Sélection naturelle" }, { label: "Parenté" }] },
      { label: "Planète Terre", children: [{ label: "Tectonique" }, { label: "Climat" }, { label: "Ressources" }] },
    ],
  },
  "physique-chimie": {
    label: "Physique-Chimie",
    children: [
      { label: "Matière", children: [{ label: "Atomes / ions" }, { label: "pH" }, { label: "Transformations" }] },
      { label: "Mouvements", children: [{ label: "Référentiel" }, { label: "Vitesse v=d/t" }, { label: "Forces / poids" }] },
      { label: "Énergie", children: [{ label: "Ec = ½mv²" }, { label: "Conversions" }, { label: "Conservation" }] },
      { label: "Électricité", children: [{ label: "U = R × I" }, { label: "P = U × I" }, { label: "E = P × t" }] },
      { label: "Signaux", children: [{ label: "Lumière" }, { label: "Son" }] },
    ],
  },
  technologie: {
    label: "Technologie",
    children: [
      { label: "Objet technique", children: [{ label: "Besoin" }, { label: "Cahier des charges" }, { label: "Cycle de vie" }] },
      { label: "Chaîne d'information", children: [{ label: "Acquérir" }, { label: "Traiter" }, { label: "Communiquer" }] },
      { label: "Chaîne d'énergie", children: [{ label: "Alimenter" }, { label: "Distribuer" }, { label: "Convertir" }, { label: "Transmettre" }] },
      { label: "Programmation", children: [{ label: "Boucles" }, { label: "Conditions" }, { label: "Variables" }] },
      { label: "Réseaux", children: [{ label: "Adresse IP" }, { label: "Internet / web" }] },
    ],
  },
};

/** Carte mentale d'une matière pour un niveau (3e : cartes dédiées ; autres : construites depuis la fiche). */
export function getMindMap(subject: SubjectId, grade: Grade): MindNode {
  if (grade === "3e") return MINDMAPS[subject];
  return mindMapFromFiche(getFiche(subject, grade), `${SUBJECT_MAP[subject].short} ${grade}`);
}
