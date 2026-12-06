/** Contenus de 6e : fiches et exercices (programme de cycle 3). */
import type { Exercise, Fiche, SubjectId } from "@/lib/types";
import { calcul, qcm, redac, trous, vf } from "../helpers";

const G = "6e" as const;

export const FICHES_6E: Record<SubjectId, Fiche> = {
  francais: {
    subject: "francais", grade: G,
    intro: "En 6e, on étudie les récits de création, les contes, les fables et la poésie, et on consolide la grammaire de base.",
    cours: [
      { title: "Les classes de mots", points: ["Nom, verbe, adjectif, déterminant, pronom, adverbe, préposition.", "Le déterminant accompagne le nom (le, un, ce, mon…).", "L'adjectif qualificatif précise le nom et s'accorde avec lui."] },
      { title: "Le sujet et le verbe", points: ["Le sujet répond à « Qui est-ce qui ? » posé avant le verbe.", "Le verbe s'accorde toujours avec son sujet.", "Présent, imparfait, futur, passé composé : les temps de base."] },
      { title: "Le conte et la fable", points: ["Le conte commence souvent par « Il était une fois » et contient du merveilleux.", "Schéma narratif : situation initiale, élément perturbateur, péripéties, élément de résolution, situation finale.", "La fable (La Fontaine) est un court récit qui se termine par une morale."] },
    ],
    definitions: [
      { term: "Merveilleux", meaning: "Éléments magiques acceptés comme normaux dans le récit (fées, objets magiques)." },
      { term: "Morale", meaning: "Leçon de vie à retenir à la fin d'une fable." },
      { term: "Vers", meaning: "Ligne d'un poème ; plusieurs vers forment une strophe." },
      { term: "Rime", meaning: "Retour d'un même son à la fin de plusieurs vers." },
    ],
    keyItemsTitle: "Règles à retenir",
    keyItems: [
      { label: "a / à", detail: "« a » = verbe avoir (remplaçable par « avait »)." },
      { label: "et / est", detail: "« est » = verbe être (remplaçable par « était »)." },
      { label: "Pluriel des noms", detail: "On ajoute -s ; -x pour bijou, caillou, chou, genou, hibou, joujou, pou." },
      { label: "Verbes du 1er groupe", detail: "Infinitif en -er (sauf aller) : je chante, tu chantes, il chante…" },
    ],
    methodes: [{ title: "Écrire un conte", steps: ["Choisir un héros et une quête.", "Suivre le schéma narratif.", "Ajouter un élément merveilleux.", "Relire les accords sujet-verbe."] }],
    astuces: ["Pour accorder le verbe, cherche toujours le sujet en premier.", "Lis tes phrases à voix basse pour repérer les oublis."],
  },
  maths: {
    subject: "maths", grade: G,
    intro: "En 6e : nombres décimaux, fractions, calcul mental, géométrie de base et périmètres/aires.",
    cours: [
      { title: "Nombres décimaux", points: ["Dans 3,47 : 3 unités, 4 dixièmes, 7 centièmes.", "Comparer : on compare d'abord la partie entière, puis chiffre par chiffre.", "Multiplier par 10, 100, 1 000 : la virgule se décale vers la droite."] },
      { title: "Fractions", points: ["a/b : b est le dénominateur (nombre de parts), a le numérateur.", "Prendre une fraction d'une quantité : 3/4 de 20 = 20 ÷ 4 × 3 = 15.", "Une fraction peut être égale à un nombre décimal : 1/4 = 0,25."] },
      { title: "Géométrie", points: ["Droites parallèles (ne se coupent jamais) et perpendiculaires (angle droit).", "Le cercle : centre, rayon, diamètre = 2 × rayon.", "Angles : aigu (< 90°), droit (90°), obtus (> 90°)."] },
    ],
    definitions: [
      { term: "Périmètre", meaning: "Longueur du contour d'une figure." },
      { term: "Aire", meaning: "Mesure de la surface d'une figure." },
      { term: "Médiatrice", meaning: "Droite perpendiculaire à un segment en son milieu." },
      { term: "Multiple", meaning: "15 est un multiple de 5 car 15 = 5 × 3." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Périmètre du rectangle", detail: "P = 2 × (L + l)" },
      { label: "Aire du rectangle", detail: "A = L × l" },
      { label: "Aire du carré", detail: "A = c × c" },
      { label: "Périmètre du cercle", detail: "P = 2 × π × r ≈ 6,28 × r" },
    ],
    methodes: [{ title: "Poser une division", steps: ["Placer le dividende et le diviseur.", "Chercher combien de fois le diviseur va dans le premier chiffre.", "Soustraire et abaisser le chiffre suivant.", "Vérifier : quotient × diviseur + reste = dividende."] }],
    astuces: ["Critère de divisibilité par 3 : la somme des chiffres est divisible par 3.", "Vérifie l'ordre de grandeur de tes résultats."],
  },
  "histoire-geo": {
    subject: "histoire-geo", grade: G,
    intro: "En 6e : la préhistoire, les premiers États, le monde grec et romain, et « habiter » la Terre.",
    cours: [
      { title: "La longue histoire de l'humanité", points: ["Paléolithique : chasseurs-cueilleurs nomades.", "Néolithique (vers −10 000) : agriculture, élevage, sédentarisation.", "Vers −3 300 : invention de l'écriture en Mésopotamie."] },
      { title: "Le monde grec", points: ["Les Grecs vivent dans des cités indépendantes (Athènes, Sparte).", "Ils partagent une langue, des dieux (Zeus, Athéna) et des fêtes comme les Jeux olympiques.", "Ve siècle av. J.-C. : naissance de la démocratie à Athènes."] },
      { title: "Rome", points: ["Fondation légendaire en 753 av. J.-C. (Romulus et Remus).", "République puis Empire avec Auguste (27 av. J.-C.).", "Le christianisme naît dans l'Empire romain au Ier siècle."] },
      { title: "Habiter la Terre", points: ["Habiter une métropole : avantages et difficultés.", "Habiter un espace de faible densité (montagne, désert).", "Habiter les littoraux : tourisme, industrie, risques."] },
    ],
    definitions: [
      { term: "Sédentaire", meaning: "Qui vit toujours au même endroit (contraire : nomade)." },
      { term: "Cité", meaning: "Communauté de citoyens indépendante avec sa ville et son territoire." },
      { term: "Démocratie", meaning: "Pouvoir exercé par les citoyens (à Athènes : hommes libres, nés de parents athéniens)." },
      { term: "Polythéisme", meaning: "Croyance en plusieurs dieux." },
      { term: "Monothéisme", meaning: "Croyance en un seul dieu (judaïsme, christianisme)." },
    ],
    keyItemsTitle: "Dates à retenir",
    keyItems: [
      { label: "−10 000", detail: "Début du Néolithique" },
      { label: "−3 300", detail: "Invention de l'écriture" },
      { label: "−776", detail: "Premiers Jeux olympiques" },
      { label: "−753", detail: "Fondation légendaire de Rome" },
      { label: "−27", detail: "Auguste, premier empereur" },
    ],
    methodes: [{ title: "Lire une frise chronologique", steps: ["Repérer l'an 1 (naissance de Jésus-Christ).", "Avant : les dates sont négatives (av. J.-C.).", "Un siècle = 100 ans."] }],
    astuces: ["Pour trouver le siècle : on prend les centaines et on ajoute 1 (1515 → XVIe siècle)."],
  },
  emc: {
    subject: "emc", grade: G,
    intro: "En 6e, l'EMC porte sur la vie au collège, le respect et l'égalité filles-garçons.",
    cours: [
      { title: "Être élève au collège", points: ["Le règlement intérieur fixe les droits et devoirs de chacun.", "Les délégués de classe représentent les élèves.", "Le respect d'autrui est indispensable."] },
      { title: "L'égalité", points: ["Filles et garçons ont les mêmes droits.", "Les discriminations sont interdites par la loi.", "Le harcèlement est puni : numéro 3018."] },
    ],
    definitions: [
      { term: "Règlement intérieur", meaning: "Texte qui fixe les règles de vie du collège." },
      { term: "Délégué", meaning: "Élève élu pour représenter sa classe." },
      { term: "Harcèlement", meaning: "Violences répétées (moqueries, insultes, coups, messages) contre une même personne." },
    ],
    keyItemsTitle: "À retenir",
    keyItems: [
      { label: "3018", detail: "Numéro national contre le harcèlement" },
      { label: "Élection", detail: "Les délégués sont élus au scrutin secret." },
    ],
    methodes: [{ title: "Débattre", steps: ["Lever la main pour parler.", "Écouter les autres.", "Argumenter avec des exemples."] }],
    astuces: ["Si tu es témoin de harcèlement, parles-en à un adulte."],
  },
  svt: {
    subject: "svt", grade: G,
    intro: "En 6e (sciences et technologie) : le vivant, sa classification et ses besoins.",
    cours: [
      { title: "Classer le vivant", points: ["On classe les êtres vivants selon les caractères qu'ils partagent.", "Les vertébrés ont un squelette interne avec une colonne vertébrale.", "Tous les êtres vivants sont faits de cellules."] },
      { title: "Les besoins des êtres vivants", points: ["Les animaux se nourrissent d'autres êtres vivants.", "Les végétaux fabriquent leur matière grâce à la lumière, l'eau et le CO₂.", "Chaîne alimentaire : « est mangé par »."] },
    ],
    definitions: [
      { term: "Cellule", meaning: "Plus petite unité du vivant." },
      { term: "Vertébré", meaning: "Animal possédant une colonne vertébrale." },
      { term: "Germination", meaning: "Développement d'une graine en jeune plante." },
      { term: "Régime alimentaire", meaning: "Ce que mange un animal : herbivore, carnivore, omnivore." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "Besoins des plantes", detail: "Lumière, eau, sels minéraux, dioxyde de carbone." },
      { label: "Flèche de la chaîne", detail: "Elle signifie « est mangé par »." },
    ],
    methodes: [{ title: "Faire une expérience", steps: ["Poser une question.", "Faire une hypothèse.", "Changer un seul paramètre.", "Comparer avec un témoin."] }],
    astuces: ["Observe au microscope : on commence toujours par le plus petit grossissement."],
  },
  "physique-chimie": {
    subject: "physique-chimie", grade: G,
    intro: "En 6e (sciences et technologie) : la matière, les mélanges et l'énergie.",
    cours: [
      { title: "Les états de la matière", points: ["Solide, liquide, gaz.", "L'eau fond à 0 °C et bout à 100 °C.", "Changements d'état : fusion, solidification, vaporisation, condensation."] },
      { title: "Les mélanges", points: ["Mélange homogène : on ne distingue pas les constituants (eau salée).", "Mélange hétérogène : on les distingue (eau + sable).", "Séparer : décantation, filtration, évaporation."] },
      { title: "L'énergie", points: ["Sources renouvelables : soleil, vent, eau.", "Sources non renouvelables : pétrole, charbon, gaz, uranium."] },
    ],
    definitions: [
      { term: "Fusion", meaning: "Passage de l'état solide à l'état liquide." },
      { term: "Filtration", meaning: "Séparation d'un solide d'un liquide grâce à un filtre." },
      { term: "Masse", meaning: "Quantité de matière, mesurée en grammes (balance)." },
      { term: "Volume", meaning: "Place occupée, mesurée en litres ou cm³." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "1 L", detail: "= 1 dm³ = 1 000 cm³ = 1 000 mL" },
      { label: "Eau", detail: "Fusion 0 °C, ébullition 100 °C" },
    ],
    methodes: [{ title: "Lire une éprouvette graduée", steps: ["Poser l'éprouvette à plat.", "Lire en bas du ménisque.", "Avoir l'œil à la hauteur du liquide."] }],
    astuces: ["Lors d'un changement d'état, la masse se conserve mais le volume peut changer."],
  },
  technologie: {
    subject: "technologie", grade: G,
    intro: "En 6e : les objets techniques, leur fonction et leurs matériaux.",
    cours: [
      { title: "Les objets techniques", points: ["Un objet technique répond à un besoin.", "Sa fonction d'usage dit à quoi il sert.", "Il évolue dans le temps (lignée d'objets)."] },
      { title: "Les matériaux", points: ["Familles : métaux, plastiques, bois, verres, céramiques, composites.", "On choisit un matériau selon ses propriétés (solidité, poids, prix).", "Recycler permet d'économiser les ressources."] },
    ],
    definitions: [
      { term: "Besoin", meaning: "Ce qui est nécessaire ou désiré par l'utilisateur." },
      { term: "Fonction d'usage", meaning: "À quoi sert l'objet." },
      { term: "Matériau", meaning: "Matière choisie pour fabriquer un objet." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "Familles de matériaux", detail: "Métaux, organiques (bois, plastique), céramiques/verres, composites." },
    ],
    methodes: [{ title: "Décrire un objet", steps: ["Nommer l'objet.", "Dire à quoi il sert.", "Lister ses éléments et leurs matériaux."] }],
    astuces: ["Pense au cycle de vie : un objet bien conçu se recycle facilement."],
  },
};

export const EXERCISES_6E: Exercise[] = [
  // Français
  qcm({ id: "fr6-1", subject: "francais", grade: G, chapter: "Grammaire", prompt: "Dans « Les enfants jouent dans le jardin », quel est le sujet du verbe ?", choices: ["jouent", "Les enfants", "le jardin", "dans"], answer: 1, correction: "On pose la question « Qui est-ce qui joue ? » → les enfants.", tip: "La question « Qui est-ce qui ? » avant le verbe donne le sujet." }),
  trous({ id: "fr6-2", subject: "francais", grade: G, chapter: "Orthographe", prompt: "Complète avec a ou à.", text: "Léo ___ un chien. Il va ___ la piscine. Elle ___ mangé ___ midi.", blanks: [["a"], ["à", "a"], ["a"], ["à", "a"]], correction: "Léo a (avait) un chien ; il va à la piscine ; elle a (avait) mangé à midi.", tip: "Remplace par « avait » : si ça marche, c'est « a » sans accent." }),
  vf({ id: "fr6-3", subject: "francais", grade: G, chapter: "Le conte et la fable", statements: [{ text: "Une fable se termine souvent par une morale.", answer: true, why: "Ex. : « La raison du plus fort est toujours la meilleure »." }, { text: "Le merveilleux est absent des contes.", answer: false, why: "Il est présent : fées, objets magiques, animaux qui parlent." }, { text: "La situation initiale présente les personnages et le lieu.", answer: true, why: "C'est le début du schéma narratif." }], correction: "Conte = merveilleux + schéma narratif ; fable = récit court + morale.", tip: "Apprends les 5 étapes du schéma narratif." }),
  qcm({ id: "fr6-4", subject: "francais", grade: G, chapter: "Conjugaison", prompt: "Quelle est la bonne conjugaison de « finir » au présent avec « nous » ?", choices: ["nous finons", "nous finissons", "nous finirons", "nous finissions"], answer: 1, correction: "Finir est un verbe du 2e groupe : nous finissons (présent). Finirons = futur, finissions = imparfait.", tip: "2e groupe : infinitif en -ir et « -issons » avec nous." }),
  redac({ id: "fr6-5", subject: "francais", grade: G, chapter: "Rédaction", prompt: "Écris le début d'un conte (au moins 60 mots) : présente un héros, un lieu et un élément merveilleux.", keywords: ["il était une fois", "roi", "princesse", "magique", "fée", "forêt", "château", "un jour", "jadis"], minWords: 60, points: 5, modelAnswer: "Il était une fois, dans un royaume lointain entouré de montagnes, un jeune berger nommé Tom. Chaque soir, il gardait ses moutons au bord de la forêt interdite. Un jour, il trouva au pied d'un vieux chêne une flûte d'argent. Dès qu'il souffla dedans, les arbres se mirent à danser et une voix mystérieuse lui dit : « Toi seul peux sauver la princesse endormie. »", correction: "Attendus : formule d'ouverture, personnage, lieu, élément merveilleux, temps du passé (imparfait / passé simple).", tip: "Commence par une formule d'ouverture et termine sur un élément perturbateur." }),
  // Maths
  calcul({ id: "ma6-1", subject: "maths", grade: G, chapter: "Nombres décimaux", prompt: "Calcule 3,7 × 100.", answer: 370, correction: "Multiplier par 100 décale la virgule de 2 rangs vers la droite : 370.", tip: "× 10 : 1 rang ; × 100 : 2 rangs ; × 1 000 : 3 rangs." }),
  calcul({ id: "ma6-2", subject: "maths", grade: G, chapter: "Fractions", prompt: "Combien font les 3/4 de 32 ?", answer: 24, correction: "32 ÷ 4 = 8, puis 8 × 3 = 24.", tip: "On divise par le dénominateur, puis on multiplie par le numérateur." }),
  calcul({ id: "ma6-3", subject: "maths", grade: G, chapter: "Périmètres et aires", prompt: "Un rectangle mesure 8 cm de long et 5 cm de large. Calcule son aire (en cm²).", answer: 40, unit: "cm²", correction: "A = L × l = 8 × 5 = 40 cm².", commonErrors: "Calculer le périmètre (26 cm) au lieu de l'aire.", tip: "Aire en unités carrées (cm²), périmètre en unités simples (cm)." }),
  qcm({ id: "ma6-4", subject: "maths", grade: G, chapter: "Nombres décimaux", prompt: "Quel est le plus grand nombre ?", choices: ["2,9", "2,15", "2,099", "2,89"], answer: 0, correction: "On compare les dixièmes : 9 > 8 > 1 > 0, donc 2,9 est le plus grand.", commonErrors: "Croire que 2,15 > 2,9 parce que 15 > 9.", tip: "Ajoute des zéros pour comparer : 2,900 ; 2,150 ; 2,099 ; 2,890." }),
  vf({ id: "ma6-5", subject: "maths", grade: G, chapter: "Géométrie", statements: [{ text: "Un angle de 120° est obtus.", answer: true, why: "Il est compris entre 90° et 180°." }, { text: "Le diamètre d'un cercle mesure la moitié du rayon.", answer: false, why: "Le diamètre est le double du rayon." }, { text: "Deux droites perpendiculaires forment un angle droit.", answer: true, why: "C'est la définition." }], correction: "Angles : aigu < 90° < obtus < 180°. Diamètre = 2 × rayon.", tip: "Utilise ton équerre pour vérifier un angle droit." }),
  // HG
  qcm({ id: "hg6-1", subject: "histoire-geo", grade: G, chapter: "Préhistoire", prompt: "Quelle grande transformation marque le Néolithique ?", choices: ["L'invention de l'imprimerie", "Les débuts de l'agriculture et de l'élevage", "La construction des pyramides", "L'invention de la roue uniquement"], answer: 1, correction: "Au Néolithique (vers −10 000), les hommes deviennent agriculteurs, éleveurs et sédentaires.", tip: "Néo = nouveau, lithique = pierre : « nouvel âge de la pierre »." }),
  trous({ id: "hg6-2", subject: "histoire-geo", grade: G, chapter: "Le monde grec", text: "Les Grecs vivent dans des ___ indépendantes. Le roi des dieux est ___. À Athènes naît la ___ au Ve siècle av. J.-C.", blanks: [["cites"], ["zeus"], ["democratie"]], correction: "Cités, Zeus, démocratie.", tip: "Retiens deux cités : Athènes et Sparte." }),
  calcul({ id: "hg6-3", subject: "histoire-geo", grade: G, chapter: "Repères", prompt: "En quel siècle se situe l'année 1515 ? (écris le nombre en chiffres arabes)", answer: 16, correction: "15 centaines + 1 = XVIe siècle.", tip: "Siècle = centaines + 1 (sauf pour les années en 00)." }),
  redac({ id: "hg6-4", subject: "histoire-geo", grade: G, chapter: "Habiter la Terre", prompt: "Explique les avantages et les difficultés d'habiter une métropole (au moins 50 mots).", keywords: ["emploi", "transports", "embouteillages", "pollution", "logement", "cher", "services", "loisirs", "bruit"], minWords: 50, points: 4, modelAnswer: "Habiter une métropole comme Paris offre de nombreux avantages : beaucoup d'emplois, des transports en commun, des écoles, des hôpitaux et des loisirs. Mais il y a aussi des difficultés : les logements sont chers et petits, les embouteillages et la pollution sont fréquents, et il y a beaucoup de bruit.", correction: "Il faut citer des avantages (emploi, services) et des difficultés (logement, transports, pollution).", tip: "Organise ta réponse en deux parties : avantages, puis difficultés." }),
  // EMC
  qcm({ id: "emc6-1", subject: "emc", grade: G, chapter: "Vivre au collège", prompt: "Quel numéro appeler en cas de harcèlement ?", choices: ["15", "17", "3018", "112"], answer: 2, correction: "Le 3018 est le numéro national gratuit contre le harcèlement et le cyberharcèlement.", tip: "15 = SAMU, 17 = police, 18 = pompiers, 112 = urgences européennes." }),
  vf({ id: "emc6-2", subject: "emc", grade: G, chapter: "Vivre au collège", statements: [{ text: "Les délégués sont élus par les élèves de la classe.", answer: true, why: "Élection au scrutin secret." }, { text: "Le règlement intérieur ne s'applique qu'aux élèves.", answer: false, why: "Il concerne tous les membres de la communauté éducative." }], correction: "Le collège est une petite démocratie : élections, règles communes.", tip: "Lis ton carnet de correspondance : le règlement y est souvent." }),
  // SVT
  qcm({ id: "svt6-1", subject: "svt", grade: G, chapter: "Classer le vivant", prompt: "Lequel de ces animaux est un vertébré ?", choices: ["L'escargot", "L'araignée", "Le lézard", "Le ver de terre"], answer: 2, correction: "Le lézard possède une colonne vertébrale (squelette interne) : c'est un vertébré.", tip: "Vertébrés : poissons, amphibiens, reptiles, oiseaux, mammifères." }),
  trous({ id: "svt6-2", subject: "svt", grade: G, chapter: "Besoins des êtres vivants", text: "Pour fabriquer leur matière, les plantes vertes ont besoin de lumière, d'eau, de sels minéraux et de ___. Un animal qui mange des plantes et de la viande est ___.", blanks: [["dioxyde de carbone", "co2"], ["omnivore"]], correction: "Dioxyde de carbone (CO₂) ; omnivore.", tip: "Herbivore (plantes), carnivore (viande), omnivore (les deux)." }),
  // PC
  qcm({ id: "pc6-1", subject: "physique-chimie", grade: G, chapter: "États de la matière", prompt: "Comment s'appelle le passage de l'état liquide à l'état gazeux ?", choices: ["La fusion", "La solidification", "La vaporisation", "La condensation"], answer: 2, correction: "Liquide → gaz : vaporisation (ébullition ou évaporation).", tip: "Fusion : solide → liquide ; condensation : gaz → liquide." }),
  calcul({ id: "pc6-2", subject: "physique-chimie", grade: G, chapter: "Mesures", prompt: "Combien de millilitres y a-t-il dans 1,5 L ?", answer: 1500, unit: "mL", correction: "1 L = 1 000 mL donc 1,5 L = 1 500 mL.", tip: "1 L = 1 000 mL = 1 dm³." }),
  qcm({ id: "pc6-3", subject: "physique-chimie", grade: G, chapter: "Mélanges", prompt: "Quelle technique permet de séparer le sable de l'eau ?", choices: ["L'évaporation", "La filtration", "La dissolution", "La fusion"], answer: 1, correction: "Le filtre retient le sable (le résidu) et laisse passer l'eau (le filtrat).", tip: "Pour récupérer le sel d'une eau salée, on utilise l'évaporation." }),
  // Techno
  qcm({ id: "te6-1", subject: "technologie", grade: G, chapter: "Objets techniques", prompt: "Quelle est la fonction d'usage d'un vélo ?", choices: ["Être joli", "Se déplacer", "Être en métal", "Avoir deux roues"], answer: 1, correction: "La fonction d'usage indique à quoi sert l'objet : un vélo sert à se déplacer.", tip: "Fonction d'usage = « À quoi sert l'objet ? »." }),
  vf({ id: "te6-2", subject: "technologie", grade: G, chapter: "Matériaux", statements: [{ text: "Le bois est un matériau d'origine organique.", answer: true, why: "Il provient des arbres (êtres vivants)." }, { text: "L'aluminium est un métal.", answer: true, why: "Léger, il se recycle très bien." }, { text: "Le plastique est toujours biodégradable.", answer: false, why: "La plupart des plastiques mettent des centaines d'années à se dégrader." }], correction: "Familles : métaux, organiques, céramiques, composites.", tip: "Pense au tri : métal, plastique, verre et papier n'ont pas la même poubelle." }),
];
