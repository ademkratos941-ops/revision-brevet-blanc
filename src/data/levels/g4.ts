/** Contenus de 4e : fiches et exercices (programme de cycle 4). */
import type { Exercise, Fiche, SubjectId } from "@/lib/types";
import { calcul, qcm, redac, trous, vf } from "../helpers";

const G = "4e" as const;

export const FICHES_4E: Record<SubjectId, Fiche> = {
  francais: {
    subject: "francais", grade: G,
    intro: "En 4e : la nouvelle (réaliste et fantastique), le roman du XIXe siècle, la lettre, la poésie et l'argumentation.",
    cours: [
      { title: "Le fantastique", points: ["Le récit commence dans un cadre réaliste.", "Un événement étrange survient.", "Le personnage (et le lecteur) hésite entre explication rationnelle et surnaturelle."] },
      { title: "La phrase complexe", points: ["Proposition indépendante, principale, subordonnée.", "Subordonnée relative : complète un nom (antécédent).", "Subordonnée conjonctive : introduite par une conjonction (que, quand, parce que…)."] },
      { title: "Argumenter", points: ["Thèse : l'opinion défendue.", "Arguments : les raisons qui la justifient.", "Exemples : les faits qui illustrent les arguments."] },
    ],
    definitions: [
      { term: "Nouvelle", meaning: "Récit bref, avec peu de personnages, souvent une chute surprenante." },
      { term: "Réalisme", meaning: "Mouvement du XIXe siècle qui veut représenter le réel tel qu'il est (Maupassant, Balzac)." },
      { term: "Chute", meaning: "Fin inattendue d'une nouvelle." },
      { term: "Modalisateur", meaning: "Mot qui montre le degré de certitude du narrateur (peut-être, sans doute)." },
    ],
    keyItemsTitle: "Règles à retenir",
    keyItems: [
      { label: "Accord du participe avec être", detail: "Accord avec le sujet : elles sont venues." },
      { label: "Subjonctif", detail: "Après « il faut que », « bien que », « pour que »." },
      { label: "Connecteurs", detail: "Addition : de plus ; opposition : cependant ; conséquence : donc." },
    ],
    methodes: [{ title: "Repérer le fantastique", steps: ["Trouver le cadre réaliste.", "Repérer l'élément étrange.", "Relever les modalisateurs qui montrent l'hésitation."] }],
    astuces: ["Maupassant, Le Horla : exemple parfait de récit fantastique."],
  },
  maths: {
    subject: "maths", grade: G,
    intro: "En 4e : calcul littéral, puissances, équations, Pythagore, proportionnalité et statistiques.",
    cours: [
      { title: "Calcul littéral", points: ["Réduire : 3x + 5x = 8x.", "Développer : k(a + b) = ka + kb.", "Double distributivité : (a + b)(c + d) = ac + ad + bc + bd."] },
      { title: "Puissances", points: ["aⁿ = a × a × … × a (n facteurs).", "10ⁿ = 1 suivi de n zéros ; 10⁻ⁿ = 0,0…01.", "Écriture scientifique : a × 10ⁿ avec 1 ≤ a < 10."] },
      { title: "Théorème de Pythagore", points: ["Si un triangle est rectangle, alors le carré de l'hypoténuse égale la somme des carrés des deux autres côtés.", "Réciproque : si l'égalité est vraie, le triangle est rectangle.", "On l'utilise pour calculer une longueur."] },
    ],
    definitions: [
      { term: "Équation", meaning: "Égalité contenant une inconnue ; la résoudre, c'est trouver la valeur de l'inconnue." },
      { term: "Hypoténuse", meaning: "Côté opposé à l'angle droit, le plus long du triangle rectangle." },
      { term: "Fréquence", meaning: "Effectif d'une valeur ÷ effectif total." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Pythagore", detail: "BC² = AB² + AC²" },
      { label: "Puissances", detail: "aⁿ × aᵐ = aⁿ⁺ᵐ ; (aⁿ)ᵐ = aⁿˣᵐ" },
      { label: "Vitesse", detail: "v = d ÷ t" },
      { label: "Volume pyramide/cône", detail: "V = base × h ÷ 3" },
    ],
    methodes: [{ title: "Résoudre une équation", steps: ["Regrouper les x d'un côté.", "Regrouper les nombres de l'autre.", "Diviser par le coefficient de x.", "Vérifier."] }],
    astuces: ["Pour la réciproque de Pythagore, calcule séparément le carré du plus grand côté et la somme des deux autres."],
  },
  "histoire-geo": {
    subject: "histoire-geo", grade: G,
    intro: "En 4e : le XVIIIe siècle (Lumières, Révolution), le XIXe siècle (industrialisation, colonisation, IIIe République) ; en géographie, l'urbanisation du monde et la mondialisation.",
    cours: [
      { title: "Les Lumières et la Révolution", points: ["Les philosophes des Lumières (Voltaire, Montesquieu, Rousseau) critiquent l'absolutisme.", "1789 : prise de la Bastille, abolition des privilèges, Déclaration des droits de l'homme et du citoyen.", "1792 : proclamation de la République ; 1804 : Napoléon empereur."] },
      { title: "Le XIXe siècle", points: ["Révolution industrielle : charbon, machine à vapeur, chemin de fer, usines.", "Naissance de la classe ouvrière et du mouvement ouvrier.", "Colonisation : la France constitue un empire en Afrique et en Asie."] },
      { title: "La IIIe République", points: ["1848 : abolition de l'esclavage et suffrage universel masculin.", "1870 : naissance de la IIIe République.", "1881-1882 : lois Ferry (école gratuite, laïque et obligatoire)."] },
      { title: "Géographie : mondialisation", points: ["Échanges mondiaux par conteneurs (ports, routes maritimes).", "Firmes transnationales.", "Inégalités entre territoires intégrés et à l'écart."] },
    ],
    definitions: [
      { term: "Absolutisme", meaning: "Régime où le roi détient tous les pouvoirs, qu'il tient de Dieu." },
      { term: "Lumières", meaning: "Mouvement intellectuel du XVIIIe siècle qui défend la raison, la liberté et le progrès." },
      { term: "Révolution industrielle", meaning: "Passage d'une économie agricole et artisanale à une économie industrielle et mécanisée." },
      { term: "Colonisation", meaning: "Conquête et domination d'un territoire et de sa population par une puissance étrangère." },
      { term: "Firme transnationale", meaning: "Grande entreprise implantée dans plusieurs pays." },
      { term: "Conteneur", meaning: "Grande caisse métallique standardisée pour transporter des marchandises." },
    ],
    keyItemsTitle: "Dates à retenir",
    keyItems: [
      { label: "1789", detail: "Début de la Révolution, DDHC" },
      { label: "1792", detail: "Proclamation de la République" },
      { label: "1804", detail: "Napoléon Ier empereur" },
      { label: "1848", detail: "Abolition de l'esclavage, suffrage universel masculin" },
      { label: "1870", detail: "Début de la IIIe République" },
      { label: "1881-1882", detail: "Lois Ferry sur l'école" },
    ],
    methodes: [{ title: "Raconter un événement", steps: ["Dire quand et où.", "Présenter les acteurs.", "Raconter les étapes.", "Expliquer les conséquences."] }],
    astuces: ["Associe chaque philosophe des Lumières à une idée : Montesquieu = séparation des pouvoirs."],
  },
  emc: {
    subject: "emc", grade: G,
    intro: "En 4e, l'EMC traite des libertés, de la justice et du droit.",
    cours: [
      { title: "Les libertés", points: ["Libertés individuelles : expression, conscience, aller et venir.", "Elles ont des limites : ne pas nuire à autrui.", "Liberté de la presse : loi de 1881."] },
      { title: "La justice", points: ["Justice civile (conflits entre personnes) et pénale (infractions).", "Un mineur est jugé par le juge des enfants.", "Présomption d'innocence."] },
    ],
    definitions: [
      { term: "Présomption d'innocence", meaning: "Toute personne est considérée innocente tant que sa culpabilité n'est pas prouvée." },
      { term: "Infraction", meaning: "Acte interdit par la loi : contravention, délit, crime." },
      { term: "Liberté d'expression", meaning: "Droit de dire et de publier ses opinions, dans les limites fixées par la loi." },
    ],
    keyItemsTitle: "À retenir",
    keyItems: [{ label: "Article 4 DDHC", detail: "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui. »" }],
    methodes: [{ title: "Argumenter sur une liberté", steps: ["Définir la liberté.", "Montrer son importance.", "Montrer ses limites."] }],
    astuces: ["Sur Internet aussi, insulter ou diffamer est puni par la loi."],
  },
  svt: {
    subject: "svt", grade: G,
    intro: "En 4e : reproduction humaine, système nerveux, activité interne du globe.",
    cours: [
      { title: "La reproduction", points: ["À la puberté, les organes reproducteurs deviennent fonctionnels.", "Fécondation : rencontre d'un ovule et d'un spermatozoïde.", "La cellule-œuf se développe en embryon puis en fœtus."] },
      { title: "La Terre active", points: ["La lithosphère est découpée en plaques.", "Séismes et volcans aux limites de plaques.", "Prévenir les risques : construction parasismique, surveillance."] },
    ],
    definitions: [
      { term: "Puberté", meaning: "Période de transformation du corps qui rend capable de se reproduire." },
      { term: "Fécondation", meaning: "Union d'un ovule et d'un spermatozoïde qui forme une cellule-œuf." },
      { term: "Magma", meaning: "Roche fondue qui remonte lors d'une éruption volcanique." },
      { term: "Épicentre", meaning: "Point de la surface situé au-dessus du foyer d'un séisme." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [
      { label: "Cycle féminin", detail: "≈ 28 jours, ovulation vers le 14e jour" },
      { label: "Grossesse", detail: "≈ 9 mois" },
    ],
    methodes: [{ title: "Lire une carte des séismes", steps: ["Repérer les zones de concentration.", "Les comparer aux limites de plaques.", "Conclure."] }],
    astuces: ["Volcans effusifs (lave fluide) / explosifs (lave visqueuse)."],
  },
  "physique-chimie": {
    subject: "physique-chimie", grade: G,
    intro: "En 4e : atomes et molécules, transformations chimiques, lois de l'électricité, vitesse.",
    cours: [
      { title: "Atomes et molécules", points: ["Une molécule est un assemblage d'atomes.", "H₂O : 2 atomes d'hydrogène, 1 atome d'oxygène.", "Lors d'une transformation chimique, les atomes se réarrangent."] },
      { title: "Électricité", points: ["Intensité (A) mesurée avec un ampèremètre en série.", "Tension (V) mesurée avec un voltmètre en dérivation.", "En série, l'intensité est la même partout."] },
    ],
    definitions: [
      { term: "Molécule", meaning: "Assemblage d'atomes liés entre eux." },
      { term: "Réactif", meaning: "Espèce chimique consommée lors d'une transformation." },
      { term: "Produit", meaning: "Espèce chimique formée lors d'une transformation." },
      { term: "Intensité", meaning: "Débit du courant électrique, en ampères (A)." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Vitesse", detail: "v = d ÷ t" },
      { label: "Loi d'Ohm", detail: "U = R × I" },
      { label: "Combustion du carbone", detail: "C + O₂ → CO₂" },
    ],
    methodes: [{ title: "Équilibrer une équation", steps: ["Compter les atomes de chaque côté.", "Ajouter des nombres devant les molécules.", "Vérifier la conservation des atomes."] }],
    astuces: ["L'ampèremètre se branche en série, le voltmètre en dérivation."],
  },
  technologie: {
    subject: "technologie", grade: G,
    intro: "En 4e : chaîne d'information, réseaux et programmation avec conditions.",
    cours: [
      { title: "Chaîne d'information", points: ["Acquérir (capteurs), traiter (carte programmable), communiquer.", "Un capteur logique donne 0 ou 1.", "Un capteur analogique donne une valeur variable."] },
      { title: "Programmer avec des conditions", points: ["Si … alors … sinon.", "Opérateurs : =, <, >, et, ou.", "Variables pour mémoriser une valeur."] },
    ],
    definitions: [
      { term: "Capteur logique", meaning: "Capteur qui ne donne que deux états (appuyé / relâché)." },
      { term: "Carte programmable", meaning: "Circuit (Arduino, micro:bit) qui exécute un programme." },
      { term: "Protocole", meaning: "Ensemble de règles de communication entre machines." },
    ],
    keyItemsTitle: "Repères",
    keyItems: [{ label: "Binaire", detail: "Information codée avec des 0 et des 1." }],
    methodes: [{ title: "Écrire un algorigramme", steps: ["Début.", "Lire les capteurs.", "Test (losange).", "Actions.", "Fin ou retour."] }],
    astuces: ["Le losange d'un algorigramme correspond toujours à une condition."],
  },
};

export const EXERCISES_4E: Exercise[] = [
  qcm({ id: "fr4-1", subject: "francais", grade: G, chapter: "Le fantastique", prompt: "Qu'est-ce qui caractérise un récit fantastique ?", choices: ["Des fées acceptées comme normales", "L'hésitation entre explication rationnelle et surnaturelle", "Un récit qui se passe dans le futur", "Une histoire qui finit toujours bien"], answer: 1, correction: "Dans le fantastique, un événement étrange survient dans un cadre réaliste et le personnage hésite entre deux explications.", tip: "Merveilleux = magie acceptée ; fantastique = doute." }),
  vf({ id: "fr4-2", subject: "francais", grade: G, chapter: "Grammaire", statements: [{ text: "Dans « Le livre que je lis est passionnant », « que je lis » est une subordonnée relative.", answer: true, why: "Introduite par le pronom relatif « que », elle complète « livre »." }, { text: "« Parce qu'il pleut » est une subordonnée de cause.", answer: true, why: "« Parce que » exprime la cause." }, { text: "« Il faut que tu viens » est correct.", answer: false, why: "Subjonctif : « que tu viennes »." }], correction: "Relative = complète un nom ; conjonctive = introduite par une conjonction.", tip: "Repère le mot introducteur pour identifier la subordonnée." }),
  trous({ id: "fr4-3", subject: "francais", grade: G, chapter: "Orthographe", prompt: "Accorde les participes passés.", text: "Les filles sont (arrivé) ___ en retard. Les lettres qu'il a (écrit) ___ sont belles. Nous avons (mangé) ___ des crêpes.", blanks: [["arrivees"], ["ecrites"], ["mange"]], correction: "arrivées (être → accord avec le sujet), écrites (avoir + COD placé avant), mangé (COD placé après : pas d'accord).", tip: "Avec avoir, cherche si le COD est placé avant le verbe." }),
  redac({ id: "fr4-4", subject: "francais", grade: G, chapter: "Rédaction", prompt: "Écris la fin d'un récit fantastique : le narrateur entend chaque nuit des pas dans le grenier (au moins 100 mots). Laisse planer le doute.", keywords: ["je", "nuit", "peut-être", "sembla", "étrange", "grenier", "pas", "peur", "réel", "rêve", "soudain", "il me sembla"], minWords: 100, points: 8, modelAnswer: "Cette nuit-là, je décidai de monter. Les marches grinçaient sous mes pieds et ma lampe tremblait dans ma main. Arrivé en haut, je poussai la porte du grenier : il était vide. Pourtant, il me sembla voir la poussière bouger sur le plancher, comme si quelqu'un venait de passer. Soudain, une voix chuchota mon prénom. Je dévalai l'escalier, le cœur battant. Le lendemain, tout semblait normal. Avais-je rêvé ? Était-ce le vent dans la charpente ? Peut-être. Mais depuis, je dors avec la lumière allumée, et chaque nuit, les pas reviennent.", correction: "Attendus : 1re personne, cadre réaliste, événement étrange, modalisateurs (il me sembla, peut-être), fin ouverte qui maintient le doute.", tip: "Termine par une question ou une hésitation : c'est la marque du fantastique." }),
  calcul({ id: "ma4-1", subject: "maths", grade: G, chapter: "Calcul littéral", prompt: "Résous 4x + 7 = 31.", answer: 6, correction: "4x = 31 − 7 = 24, donc x = 24 ÷ 4 = 6.", tip: "Vérifie : 4 × 6 + 7 = 31 ✔." }),
  calcul({ id: "ma4-2", subject: "maths", grade: G, chapter: "Pythagore", prompt: "Un triangle ABC est rectangle en A, avec AB = 5 cm et AC = 12 cm. Calcule BC (en cm).", answer: 13, unit: "cm", points: 3, correction: "BC² = 5² + 12² = 25 + 144 = 169, donc BC = √169 = 13 cm.", tip: "Triplets à connaître : (3, 4, 5), (5, 12, 13), (8, 15, 17)." }),
  qcm({ id: "ma4-3", subject: "maths", grade: G, chapter: "Puissances", prompt: "Quelle est l'écriture scientifique de 0,00052 ?", choices: ["52 × 10⁻⁵", "5,2 × 10⁻⁴", "5,2 × 10⁴", "0,52 × 10⁻³"], answer: 1, points: 2, correction: "On place la virgule après le premier chiffre non nul : 5,2 ; on l'a décalée de 4 rangs vers la droite → 10⁻⁴.", tip: "Le nombre devant la puissance doit être entre 1 et 10." }),
  calcul({ id: "ma4-4", subject: "maths", grade: G, chapter: "Calcul littéral", prompt: "Développe et réduis 3(2x + 5) − 4x. Quel est le coefficient de x ?", answer: 2, correction: "3(2x + 5) − 4x = 6x + 15 − 4x = 2x + 15. Le coefficient de x est 2.", tip: "Distribue d'abord, puis regroupe les termes en x." }),
  calcul({ id: "ma4-5", subject: "maths", grade: G, chapter: "Statistiques", prompt: "Sur 25 élèves, 10 ont un chat. Quelle est la fréquence en pourcentage ?", answer: 40, unit: "%", correction: "10 ÷ 25 = 0,4 = 40 %.", tip: "Fréquence = effectif ÷ effectif total." }),
  qcm({ id: "hg4-1", subject: "histoire-geo", grade: G, chapter: "La Révolution française", prompt: "Quel texte est adopté en août 1789 ?", choices: ["Le Code civil", "La Déclaration des droits de l'homme et du citoyen", "La Constitution de 1958", "L'édit de Nantes"], answer: 1, correction: "La DDHC, adoptée le 26 août 1789, affirme la liberté, l'égalité en droits et la souveraineté nationale.", tip: "Article 1 : « Les hommes naissent et demeurent libres et égaux en droits. »" }),
  trous({ id: "hg4-2", subject: "histoire-geo", grade: G, chapter: "Le XIXe siècle", text: "L'esclavage est définitivement aboli dans les colonies françaises en ___. Les lois ___ rendent l'école gratuite, laïque et obligatoire. La révolution industrielle repose sur le charbon et la machine à ___.", blanks: [["1848"], ["ferry", "jules ferry"], ["vapeur"]], correction: "1848 (Victor Schœlcher), lois Ferry (1881-1882), machine à vapeur.", tip: "1848 est une date double : abolition de l'esclavage et suffrage universel masculin." }),
  vf({ id: "hg4-3", subject: "histoire-geo", grade: G, chapter: "Mondialisation", statements: [{ text: "La plupart des marchandises mondiales voyagent par voie maritime.", answer: true, why: "Environ 80 % du commerce mondial, grâce aux porte-conteneurs." }, { text: "Une firme transnationale est implantée dans un seul pays.", answer: false, why: "Elle est implantée dans plusieurs pays." }, { text: "Shanghai est l'un des plus grands ports du monde.", answer: true, why: "C'est le premier port à conteneurs mondial." }], correction: "La mondialisation repose sur la conteneurisation et les grands ports.", tip: "Retiens 3 grands ports : Shanghai, Singapour, Rotterdam." }),
  redac({ id: "hg4-4", subject: "histoire-geo", grade: G, chapter: "Le XIXe siècle", prompt: "Décris les conditions de vie et de travail des ouvriers au XIXe siècle (au moins 70 mots).", keywords: ["usine", "enfants", "heures", "salaire", "logement", "insalubre", "danger", "syndicats", "grève", "machines"], minWords: 70, points: 5, modelAnswer: "Au XIXe siècle, avec la révolution industrielle, de nombreux paysans partent travailler à l'usine. Les ouvriers travaillent jusqu'à 14 heures par jour, six jours sur sept, pour un salaire très faible. Les enfants travaillent aussi, parfois dès 8 ans, dans les mines ou les filatures. Le travail est dangereux et épuisant à cause des machines. Les ouvriers vivent dans des logements insalubres et surpeuplés. Pour défendre leurs droits, ils s'organisent en syndicats et font grève.", correction: "Attendus : durée du travail, salaires, travail des enfants, dangers, logement, naissance du mouvement ouvrier.", tip: "Cite un exemple : Germinal de Zola décrit la vie des mineurs." }),
  qcm({ id: "emc4-1", subject: "emc", grade: G, chapter: "La justice", prompt: "Que signifie la présomption d'innocence ?", choices: ["Tout accusé est coupable", "Une personne est innocente tant que sa culpabilité n'est pas prouvée", "Les mineurs ne sont jamais jugés", "La police décide de la peine"], answer: 1, correction: "C'est un principe fondamental de la justice (article 9 de la DDHC).", tip: "C'est à l'accusation de prouver la culpabilité." }),
  trous({ id: "svt4-1", subject: "svt", grade: G, chapter: "Reproduction", text: "La rencontre d'un ovule et d'un spermatozoïde s'appelle la ___. Elle forme une cellule-___ qui se développe dans l'___.", blanks: [["fecondation"], ["oeuf", "œuf"], ["uterus"]], correction: "Fécondation, cellule-œuf, utérus.", tip: "Ordre : ovule + spermatozoïde → cellule-œuf → embryon → fœtus." }),
  qcm({ id: "svt4-2", subject: "svt", grade: G, chapter: "La Terre active", prompt: "Comment appelle-t-on le point de la surface situé à la verticale du foyer d'un séisme ?", choices: ["Le cratère", "L'épicentre", "La faille", "Le magma"], answer: 1, correction: "L'épicentre est à la surface, au-dessus du foyer (hypocentre) où la roche se rompt.", tip: "Les dégâts sont souvent les plus importants près de l'épicentre." }),
  calcul({ id: "pc4-1", subject: "physique-chimie", grade: G, chapter: "Mouvements", prompt: "Une voiture roule à 90 km/h pendant 2 h. Quelle distance parcourt-elle (en km) ?", answer: 180, unit: "km", correction: "d = v × t = 90 × 2 = 180 km.", tip: "d = v × t ; t = d ÷ v." }),
  qcm({ id: "pc4-2", subject: "physique-chimie", grade: G, chapter: "Électricité", prompt: "Comment branche-t-on un voltmètre ?", choices: ["En série", "En dérivation", "Directement sur le générateur seul", "On ne le branche pas"], answer: 1, correction: "Le voltmètre mesure une tension entre deux points : il se branche en dérivation aux bornes du dipôle.", tip: "Ampèremètre en série, voltmètre en dérivation." }),
  vf({ id: "pc4-3", subject: "physique-chimie", grade: G, chapter: "Atomes et molécules", statements: [{ text: "La molécule de CO₂ contient 3 atomes.", answer: true, why: "1 carbone + 2 oxygènes." }, { text: "Lors d'une transformation chimique, des atomes disparaissent.", answer: false, why: "Les atomes se conservent, ils se réarrangent." }], correction: "Conservation des atomes = conservation de la masse.", tip: "Compte les atomes de chaque côté d'une équation." }),
  calcul({ id: "te4-1", subject: "technologie", grade: G, chapter: "Programmation", prompt: "Programme : « si température > 25 alors allumer ventilateur ». La température vaut 25. Combien de ventilateurs s'allument ? (0 ou 1)", answer: 0, correction: "25 > 25 est faux : la condition n'est pas vérifiée, le ventilateur reste éteint.", tip: "Attention à la différence entre > (strictement) et ≥." }),
  qcm({ id: "te4-2", subject: "technologie", grade: G, chapter: "Chaîne d'information", prompt: "Un bouton-poussoir est un capteur…", choices: ["analogique", "logique", "de température", "d'énergie"], answer: 1, correction: "Il n'a que deux états (appuyé / relâché) : c'est un capteur logique (tout ou rien).", tip: "Un capteur de luminosité, lui, donne une valeur variable : analogique." }),
];
