/** Contenus de 5e : fiches et exercices (programme de cycle 4). */
import type { Exercise, Fiche, SubjectId } from "@/lib/types";
import { calcul, qcm, redac, trous, vf } from "../helpers";

const G = "5e" as const;

export const FICHES_5E: Record<SubjectId, Fiche> = {
  francais: {
    subject: "francais", grade: G,
    intro: "En 5e : le récit d'aventures, le roman de chevalerie, le théâtre (Molière) et la poésie.",
    cours: [
      { title: "Le récit au passé", points: ["Passé simple : actions de premier plan.", "Imparfait : description, arrière-plan.", "Le narrateur peut être interne (je) ou externe (il)."] },
      { title: "Le théâtre", points: ["Le texte est fait de répliques et de didascalies (indications de jeu).", "Une pièce est divisée en actes et en scènes.", "La comédie fait rire : comique de mots, de gestes, de situation, de caractère."] },
      { title: "Les compléments", points: ["COD : répond à « quoi ? / qui ? » après le verbe.", "COI : introduit par une préposition (à, de).", "Compléments circonstanciels : temps, lieu, manière, cause."] },
    ],
    definitions: [
      { term: "Didascalie", meaning: "Indication de l'auteur sur le jeu des acteurs ou le décor (en italique)." },
      { term: "Réplique", meaning: "Ce que dit un personnage au théâtre." },
      { term: "Quiproquo", meaning: "Malentendu : un personnage prend une chose ou une personne pour une autre." },
      { term: "Chevalier", meaning: "Guerrier noble du Moyen Âge, héros des romans de chevalerie." },
    ],
    keyItemsTitle: "Règles à retenir",
    keyItems: [
      { label: "Passé simple -er", detail: "je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent" },
      { label: "Accord de l'adjectif", detail: "Il s'accorde en genre et en nombre avec le nom." },
      { label: "ces / ses", detail: "ces = ceux-là ; ses = les siens." },
    ],
    methodes: [{ title: "Repérer le comique", steps: ["Mots (jeux de mots, insultes).", "Gestes (coups de bâton).", "Situation (quiproquo, cachette).", "Caractère (avare, menteur)."] }],
    astuces: ["Molière : L'Avare, Les Fourberies de Scapin, Le Médecin malgré lui."],
  },
  maths: {
    subject: "maths", grade: G,
    intro: "En 5e : nombres relatifs, fractions, priorités opératoires, triangles et proportionnalité.",
    cours: [
      { title: "Nombres relatifs", points: ["Un nombre relatif a un signe (+ ou −) et une distance à zéro.", "Additionner deux nombres de même signe : on garde le signe et on additionne les distances.", "Signes contraires : on soustrait les distances et on garde le signe de la plus grande."] },
      { title: "Triangles", points: ["La somme des angles d'un triangle vaut 180°.", "Inégalité triangulaire : chaque côté est plus petit que la somme des deux autres.", "Triangle isocèle : 2 côtés égaux ; équilatéral : 3 côtés égaux."] },
      { title: "Proportionnalité", points: ["Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant par un même nombre.", "Produit en croix, passage à l'unité, coefficient.", "Pourcentage : 20 % de 50 = 50 × 20 ÷ 100 = 10."] },
    ],
    definitions: [
      { term: "Nombre relatif", meaning: "Nombre positif ou négatif." },
      { term: "Opposé", meaning: "L'opposé de 5 est −5." },
      { term: "Fractions égales", meaning: "On ne change pas une fraction en multipliant numérateur et dénominateur par le même nombre." },
      { term: "Parallélogramme", meaning: "Quadrilatère dont les côtés opposés sont parallèles." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Angles du triangle", detail: "Â + B̂ + Ĉ = 180°" },
      { label: "Aire du triangle", detail: "A = base × hauteur ÷ 2" },
      { label: "Aire du disque", detail: "A = π × r²" },
      { label: "Volume du pavé", detail: "V = L × l × h" },
    ],
    methodes: [{ title: "Comparer des fractions", steps: ["Mettre au même dénominateur.", "Comparer les numérateurs."] }],
    astuces: ["Sur une droite graduée, plus un nombre est à droite, plus il est grand : −2 > −5."],
  },
  "histoire-geo": {
    subject: "histoire-geo", grade: G,
    intro: "En 5e : le Moyen Âge (Byzance, islam, féodalité, Église) et le début des Temps modernes ; en géographie, ressources et développement.",
    cours: [
      { title: "Chrétientés et islam", points: ["L'Empire byzantin (capitale Constantinople) et l'Empire carolingien (Charlemagne, 800).", "Naissance de l'islam au VIIe siècle (Mahomet, 622 : Hégire).", "Croisades à partir de 1095."] },
      { title: "La société féodale", points: ["Trois ordres : ceux qui prient (clergé), ceux qui combattent (nobles), ceux qui travaillent (paysans).", "Le seigneur domine les paysans dans sa seigneurie.", "Le roi capétien affirme peu à peu son pouvoir."] },
      { title: "Les Temps modernes", points: ["1492 : Christophe Colomb atteint l'Amérique.", "La Renaissance : humanisme et nouveaux arts.", "Les Réformes protestantes (Luther, 1517)."] },
      { title: "Géographie : ressources", points: ["Croissance démographique et inégalités de développement.", "Ressources limitées : eau, énergie, alimentation.", "Développement durable : économique, social, environnemental."] },
    ],
    definitions: [
      { term: "Seigneurie", meaning: "Domaine dirigé par un seigneur, qui exerce son pouvoir sur les paysans." },
      { term: "Vassal", meaning: "Noble qui jure fidélité à un seigneur plus puissant (suzerain) contre un fief." },
      { term: "Croisade", meaning: "Expédition militaire chrétienne vers Jérusalem." },
      { term: "Humanisme", meaning: "Courant de pensée de la Renaissance qui place l'homme et le savoir au centre." },
      { term: "IDH", meaning: "Indice de développement humain : santé, éducation, niveau de vie." },
    ],
    keyItemsTitle: "Dates à retenir",
    keyItems: [
      { label: "622", detail: "Hégire, début du calendrier musulman" },
      { label: "800", detail: "Charlemagne couronné empereur" },
      { label: "1095", detail: "Première croisade" },
      { label: "1492", detail: "Colomb en Amérique" },
      { label: "1517", detail: "Début de la Réforme (Luther)" },
    ],
    methodes: [{ title: "Décrire un château fort", steps: ["Nommer les éléments (donjon, douves, remparts).", "Dire à quoi ils servent.", "Conclure sur le pouvoir du seigneur."] }],
    astuces: ["Moyen Âge : de 476 (fin de l'Empire romain d'Occident) à 1492."],
  },
  emc: {
    subject: "emc", grade: G,
    intro: "En 5e, l'EMC aborde l'égalité, la solidarité et les différences.",
    cours: [
      { title: "Égalité et discriminations", points: ["Tous les citoyens sont égaux devant la loi.", "Une discrimination est un traitement inégal fondé sur un critère interdit.", "Le Défenseur des droits aide les victimes."] },
      { title: "La solidarité", points: ["Solidarité nationale : Sécurité sociale, aides.", "Solidarité associative : Restos du cœur, Croix-Rouge.", "Le handicap : accessibilité et inclusion."] },
    ],
    definitions: [
      { term: "Préjugé", meaning: "Opinion toute faite, sans réfléchir, sur une personne ou un groupe." },
      { term: "Solidarité", meaning: "Aide mutuelle entre les membres d'une société." },
      { term: "Inclusion", meaning: "Fait de permettre à chacun, quelles que soient ses différences, de participer à la vie commune." },
    ],
    keyItemsTitle: "À retenir",
    keyItems: [{ label: "Article 1 DDHC", detail: "« Les hommes naissent et demeurent libres et égaux en droits. »" }],
    methodes: [{ title: "Analyser une situation", steps: ["Qui ? Quoi ?", "Quelle valeur est en jeu ?", "Quelle solution ?"] }],
    astuces: ["Un préjugé se combat par la connaissance de l'autre."],
  },
  svt: {
    subject: "svt", grade: G,
    intro: "En 5e : respiration, géologie (paysages, roches) et écosystèmes.",
    cours: [
      { title: "La respiration", points: ["L'air entre par les voies respiratoires jusqu'aux alvéoles pulmonaires.", "Le dioxygène passe dans le sang, le CO₂ en sort.", "Les muscles consomment du dioxygène et du glucose."] },
      { title: "Les paysages", points: ["L'érosion (eau, vent, glace) use les roches.", "Les sédiments sont transportés puis déposés.", "Les roches sédimentaires se forment par accumulation."] },
    ],
    definitions: [
      { term: "Alvéole pulmonaire", meaning: "Petit sac des poumons où se font les échanges gazeux." },
      { term: "Érosion", meaning: "Usure des roches par l'eau, le vent, la glace." },
      { term: "Fossile", meaning: "Reste ou trace d'un être vivant conservé dans une roche." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "Air inspiré", detail: "21 % de dioxygène" },
      { label: "Air expiré", detail: "≈ 16 % de dioxygène, plus de CO₂" },
    ],
    methodes: [{ title: "Lire un tableau de données", steps: ["Lire le titre.", "Comparer les valeurs.", "Conclure."] }],
    astuces: ["Effort physique → rythme cardiaque et respiratoire augmentent."],
  },
  "physique-chimie": {
    subject: "physique-chimie", grade: G,
    intro: "En 5e : mélanges et corps purs, circuits électriques, lumière.",
    cours: [
      { title: "Circuits électriques", points: ["Un circuit fermé permet au courant de circuler.", "Circuit en série : une seule boucle.", "Circuit en dérivation : plusieurs boucles."] },
      { title: "Les mélanges", points: ["Un corps pur ne contient qu'une seule espèce chimique.", "La masse se conserve lors d'une dissolution.", "Solubilité : quantité maximale dissoute."] },
      { title: "La lumière", points: ["Elle se propage en ligne droite dans un milieu homogène.", "Sources primaires (Soleil, lampe) et objets diffusants.", "Ombre propre et ombre portée."] },
    ],
    definitions: [
      { term: "Court-circuit", meaning: "Liaison directe entre les bornes d'un générateur : danger !" },
      { term: "Dipôle", meaning: "Composant électrique à deux bornes." },
      { term: "Soluté", meaning: "Espèce dissoute dans un solvant." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "Vitesse de la lumière", detail: "300 000 km/s" },
      { label: "Masse dissolution", detail: "m(solution) = m(soluté) + m(solvant)" },
    ],
    methodes: [{ title: "Schématiser un circuit", steps: ["Utiliser les symboles normalisés.", "Tracer des fils droits.", "Fermer la boucle."] }],
    astuces: ["Dans un circuit en série, si une lampe grille, toutes s'éteignent."],
  },
  technologie: {
    subject: "technologie", grade: G,
    intro: "En 5e : fonctionnement des objets, énergie et premiers programmes.",
    cours: [
      { title: "Énergie des objets", points: ["Énergie électrique, mécanique, thermique, lumineuse.", "Un moteur convertit l'électricité en mouvement.", "Une pile est une réserve d'énergie chimique."] },
      { title: "Programmer", points: ["Un programme est une suite d'instructions.", "Événement de départ (drapeau vert).", "Boucle « répéter » pour éviter de recopier."] },
    ],
    definitions: [
      { term: "Algorithme", meaning: "Suite ordonnée d'instructions pour résoudre un problème." },
      { term: "Moteur", meaning: "Actionneur qui produit un mouvement de rotation." },
      { term: "Énergie renouvelable", meaning: "Énergie qui se renouvelle naturellement (soleil, vent)." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [{ label: "Panneau solaire", detail: "Convertit l'énergie lumineuse en énergie électrique." }],
    methodes: [{ title: "Tester un programme", steps: ["Prévoir le résultat.", "Lancer le programme.", "Comparer et corriger."] }],
    astuces: ["Teste ton programme bloc par bloc."],
  },
};

export const EXERCISES_5E: Exercise[] = [
  qcm({ id: "fr5-1", subject: "francais", grade: G, chapter: "Théâtre", prompt: "Qu'est-ce qu'une didascalie ?", choices: ["Une réplique très longue", "Une indication de l'auteur sur le jeu ou le décor", "Un monologue", "La fin d'une pièce"], answer: 1, correction: "La didascalie, souvent en italique, indique les gestes, le ton ou le décor.", tip: "Elle n'est pas prononcée par les acteurs." }),
  trous({ id: "fr5-2", subject: "francais", grade: G, chapter: "Conjugaison", prompt: "Conjugue au passé simple.", text: "Le chevalier (saisir) ___ son épée. Ils (partir) ___ à l'aube. Je (chanter) ___ une ballade.", blanks: [["saisit"], ["partirent"], ["chantai"]], correction: "il saisit, ils partirent, je chantai.", tip: "1er groupe : -ai, -as, -a, -âmes, -âtes, -èrent." }),
  qcm({ id: "fr5-3", subject: "francais", grade: G, chapter: "Théâtre", prompt: "Un valet reçoit des coups de bâton sur scène : de quel type de comique s'agit-il ?", choices: ["Comique de mots", "Comique de gestes", "Comique de caractère", "Comique de répétition"], answer: 1, correction: "Les coups, chutes et grimaces relèvent du comique de gestes.", tip: "Ex. célèbre : la scène du sac dans Les Fourberies de Scapin." }),
  vf({ id: "fr5-4", subject: "francais", grade: G, chapter: "Grammaire", statements: [{ text: "Dans « Il parle à son frère », « à son frère » est COI.", answer: true, why: "Introduit par la préposition « à »." }, { text: "Dans « Je mange une pomme », « une pomme » est COI.", answer: false, why: "C'est un COD : pas de préposition." }, { text: "« Hier » est un complément circonstanciel de temps.", answer: true, why: "Il répond à « quand ? »." }], correction: "COD sans préposition, COI avec préposition.", tip: "Pose la question « quoi ? » ou « à qui ? » après le verbe." }),
  redac({ id: "fr5-5", subject: "francais", grade: G, chapter: "Rédaction", prompt: "Raconte, au passé simple et à l'imparfait, l'arrivée d'un chevalier dans un château mystérieux (au moins 80 mots).", keywords: ["chevalier", "château", "épée", "pont-levis", "nuit", "il", "soudain", "armure", "cheval", "porte"], minWords: 80, points: 6, modelAnswer: "La nuit tombait lorsque le chevalier Gauvain aperçut enfin le château. Ses tours sombres se dressaient au-dessus de la brume et aucun garde ne veillait sur les remparts. Il descendit de son cheval, ajusta son armure et franchit le pont-levis. Soudain, la lourde porte s'ouvrit toute seule dans un grincement sinistre. Une lumière bleue brillait au fond de la grande salle. Gauvain tira son épée et avança, le cœur battant.", correction: "Attendus : imparfait pour le décor, passé simple pour les actions, vocabulaire médiéval, suspense.", tip: "Imparfait = décor ; passé simple = actions." }),
  calcul({ id: "ma5-1", subject: "maths", grade: G, chapter: "Nombres relatifs", prompt: "Calcule (−7) + (+4).", answer: -3, correction: "Signes contraires : 7 − 4 = 3, et on garde le signe du nombre qui a la plus grande distance à zéro (−7) : −3.", tip: "Pense à une température : il fait −7 °C, elle monte de 4 °C → −3 °C." }),
  calcul({ id: "ma5-2", subject: "maths", grade: G, chapter: "Triangles", prompt: "Dans un triangle, deux angles mesurent 50° et 70°. Combien mesure le troisième (en degrés) ?", answer: 60, unit: "°", correction: "180 − (50 + 70) = 180 − 120 = 60°.", tip: "La somme des angles d'un triangle vaut toujours 180°." }),
  calcul({ id: "ma5-3", subject: "maths", grade: G, chapter: "Proportionnalité", prompt: "3 cahiers coûtent 4,50 €. Combien coûtent 7 cahiers (en €) ?", answer: 10.5, tolerance: 0.01, unit: "€", correction: "1 cahier = 4,50 ÷ 3 = 1,50 €. 7 cahiers = 7 × 1,50 = 10,50 €.", tip: "Passage à l'unité : on calcule d'abord le prix d'un seul objet." }),
  calcul({ id: "ma5-4", subject: "maths", grade: G, chapter: "Calcul", prompt: "Calcule 20 − 4 × 3 + 2.", answer: 10, correction: "Multiplication d'abord : 4 × 3 = 12. Puis de gauche à droite : 20 − 12 + 2 = 10.", tip: "× et ÷ avant + et −." }),
  vf({ id: "ma5-5", subject: "maths", grade: G, chapter: "Triangles", statements: [{ text: "On peut construire un triangle de côtés 3 cm, 4 cm et 9 cm.", answer: false, why: "3 + 4 = 7 < 9 : l'inégalité triangulaire n'est pas respectée." }, { text: "Un triangle équilatéral a trois angles de 60°.", answer: true, why: "180 ÷ 3 = 60." }, { text: "−3 est plus grand que −1.", answer: false, why: "Sur la droite graduée, −3 est à gauche de −1." }], correction: "Inégalité triangulaire et comparaison des relatifs.", tip: "Le plus grand côté doit être plus petit que la somme des deux autres." }),
  qcm({ id: "hg5-1", subject: "histoire-geo", grade: G, chapter: "Moyen Âge", prompt: "Quels sont les trois ordres de la société médiévale ?", choices: ["Rois, reines, princes", "Clergé, nobles, paysans", "Marchands, artisans, soldats", "Esclaves, citoyens, étrangers"], answer: 1, correction: "Ceux qui prient (clergé), ceux qui combattent (nobles) et ceux qui travaillent (paysans, artisans).", tip: "Oratores, bellatores, laboratores." }),
  trous({ id: "hg5-2", subject: "histoire-geo", grade: G, chapter: "Moyen Âge", text: "Charlemagne est couronné empereur en l'an ___. L'islam naît au VIIe siècle avec le prophète ___. La première croisade part en ___.", blanks: [["800"], ["mahomet", "muhammad"], ["1095", "1096"]], correction: "800, Mahomet (Muhammad), 1095 (appel du pape Urbain II).", tip: "Fais une frise du Moyen Âge avec ces trois dates." }),
  qcm({ id: "hg5-3", subject: "histoire-geo", grade: G, chapter: "Temps modernes", prompt: "Qui atteint l'Amérique en 1492 ?", choices: ["Magellan", "Vasco de Gama", "Christophe Colomb", "Marco Polo"], answer: 2, correction: "Christophe Colomb, au service des rois d'Espagne, atteint les Antilles en 1492.", tip: "1492 marque souvent la fin du Moyen Âge." }),
  redac({ id: "hg5-4", subject: "histoire-geo", grade: G, chapter: "Moyen Âge", prompt: "Explique comment un seigneur domine les paysans de sa seigneurie (au moins 60 mots).", keywords: ["seigneur", "paysans", "château", "corvée", "taxes", "justice", "protection", "terres", "banalités"], minWords: 60, points: 4, modelAnswer: "Le seigneur possède les terres de la seigneurie et vit dans un château fort. Il protège les paysans en cas de guerre, mais en échange il les domine : ils doivent lui payer des taxes en argent ou en nature, effectuer des corvées (travail gratuit sur ses terres) et payer pour utiliser son moulin ou son four (banalités). Il rend aussi la justice.", correction: "Attendus : propriété des terres, protection, obligations des paysans (taxes, corvées, banalités), justice.", tip: "Utilise le vocabulaire précis : corvée, banalités, réserve, tenures." }),
  vf({ id: "emc5-1", subject: "emc", grade: G, chapter: "Égalité", statements: [{ text: "Refuser un logement à quelqu'un à cause de son origine est une discrimination.", answer: true, why: "C'est interdit et puni par la loi." }, { text: "Un préjugé repose sur des faits vérifiés.", answer: false, why: "C'est une opinion toute faite, sans vérification." }], correction: "Discrimination = traitement inégal interdit ; préjugé = idée toute faite.", tip: "Le Défenseur des droits peut être saisi gratuitement." }),
  qcm({ id: "svt5-1", subject: "svt", grade: G, chapter: "Respiration", prompt: "Où se font les échanges de gaz entre l'air et le sang ?", choices: ["Dans la trachée", "Dans les alvéoles pulmonaires", "Dans l'estomac", "Dans le cœur"], answer: 1, correction: "Les alvéoles, très nombreuses et entourées de capillaires, permettent le passage du dioxygène dans le sang.", tip: "Surface des alvéoles : environ 100 m², un appartement !" }),
  trous({ id: "svt5-2", subject: "svt", grade: G, chapter: "Géologie", text: "L'usure des roches par l'eau ou le vent s'appelle l'___. Les restes d'êtres vivants conservés dans les roches sont des ___.", blanks: [["erosion"], ["fossiles"]], correction: "Érosion ; fossiles.", tip: "Les fossiles permettent de dater les roches." }),
  qcm({ id: "pc5-1", subject: "physique-chimie", grade: G, chapter: "Électricité", prompt: "Dans un circuit en série avec deux lampes, on dévisse une lampe. Que se passe-t-il ?", choices: ["L'autre lampe brille plus", "L'autre lampe s'éteint", "Rien ne change", "Il y a un court-circuit"], answer: 1, correction: "En série, il n'y a qu'une boucle : le circuit est ouvert, le courant ne passe plus.", tip: "En dérivation, l'autre lampe resterait allumée." }),
  calcul({ id: "pc5-2", subject: "physique-chimie", grade: G, chapter: "Mélanges", prompt: "On dissout 20 g de sucre dans 200 g d'eau. Quelle est la masse de la solution (en g) ?", answer: 220, unit: "g", correction: "La masse se conserve : 20 + 200 = 220 g.", tip: "Le sucre « disparaît » à l'œil mais sa masse est toujours là." }),
  qcm({ id: "te5-1", subject: "technologie", grade: G, chapter: "Énergie", prompt: "Quelle conversion réalise un panneau solaire photovoltaïque ?", choices: ["Lumineuse → électrique", "Électrique → lumineuse", "Thermique → mécanique", "Chimique → électrique"], answer: 0, correction: "Il convertit l'énergie lumineuse du Soleil en énergie électrique.", tip: "Une lampe fait l'inverse : électrique → lumineuse." }),
  calcul({ id: "te5-2", subject: "technologie", grade: G, chapter: "Programmation", prompt: "Un lutin fait « répéter 5 fois : avancer de 20 pas ». De combien de pas a-t-il avancé au total ?", answer: 100, correction: "5 × 20 = 100 pas.", tip: "Une boucle multiplie l'action par le nombre de répétitions." }),
];
