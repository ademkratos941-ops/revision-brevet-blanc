import type { Fiche, Grade, MindNode, SubjectId } from "@/lib/types";
import { FICHES_6E } from "./levels/g6";
import { FICHES_5E } from "./levels/g5";
import { FICHES_4E } from "./levels/g4";

/**
 * Fiches de révision : cours synthétique, définitions, repères (dates ou formules),
 * méthodes et astuces. Contenu conforme aux programmes de cycle 4 (3e).
 */
export const FICHES: Record<SubjectId, Fiche> = {
  /* ================================================================ */
  francais: {
    subject: "francais",
    intro:
      "L'épreuve de français (3 h, coefficient 2) comprend des questions de compréhension, de grammaire, une dictée et une rédaction (imagination ou réflexion).",
    cours: [
      {
        title: "Les classes grammaticales et les fonctions",
        points: [
          "Classe (nature) = ce qu'est le mot : nom, verbe, adjectif, adverbe, pronom, déterminant, préposition, conjonction.",
          "Fonction = le rôle du mot dans la phrase : sujet, COD, COI, attribut du sujet, complément circonstanciel, épithète, complément du nom.",
          "L'attribut du sujet suit un verbe d'état : être, paraître, sembler, devenir, demeurer, rester, avoir l'air.",
          "Les compléments circonstanciels (temps, lieu, cause, conséquence, but…) sont souvent déplaçables et supprimables.",
        ],
      },
      {
        title: "La phrase complexe",
        points: [
          "Juxtaposition : propositions séparées par une ponctuation (, ; :).",
          "Coordination : reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car).",
          "Subordination : une proposition subordonnée dépend d'une principale (relative, conjonctive complétive, circonstancielle).",
          "La subordonnée relative est introduite par un pronom relatif (qui, que, quoi, dont, où, lequel…) et complète un nom (son antécédent).",
        ],
      },
      {
        title: "Les temps et les valeurs",
        points: [
          "Imparfait : actions de second plan, descriptions, habitudes.",
          "Passé simple : actions de premier plan, ponctuelles et achevées dans un récit.",
          "Présent : d'énonciation, de vérité générale, de narration (rend le récit plus vivant).",
          "Conditionnel : hypothèse, souhait, politesse, futur dans le passé.",
        ],
      },
      {
        title: "Les registres et genres littéraires",
        points: [
          "Registre lyrique : expression des sentiments personnels (1re personne, exclamations).",
          "Registre tragique : fatalité, mort inéluctable ; registre pathétique : susciter la pitié.",
          "Registre comique : faire rire ; registre fantastique : hésitation entre rationnel et surnaturel.",
          "Genres : roman, nouvelle, poésie, théâtre, autobiographie, essai.",
        ],
      },
    ],
    definitions: [
      { term: "Métaphore", meaning: "Comparaison sans outil de comparaison : « Cet homme est un lion. »" },
      { term: "Comparaison", meaning: "Rapprochement de deux éléments avec un outil (comme, tel, pareil à…)." },
      { term: "Personnification", meaning: "Attribuer des caractéristiques humaines à un objet ou un animal." },
      { term: "Hyperbole", meaning: "Exagération pour frapper l'esprit : « Je meurs de faim. »" },
      { term: "Antithèse", meaning: "Rapprochement de deux mots ou idées opposés : « Ce jour obscur et lumineux. »" },
      { term: "Autobiographie", meaning: "Récit rétrospectif qu'une personne réelle fait de sa propre vie (pacte autobiographique : auteur = narrateur = personnage)." },
      { term: "Focalisation interne", meaning: "Le récit est raconté à travers le regard d'un personnage." },
    ],
    keyItemsTitle: "Règles d'orthographe à retenir",
    keyItems: [
      { label: "Participe passé avec « être »", detail: "S'accorde avec le sujet : « Elles sont parties. »" },
      { label: "Participe passé avec « avoir »", detail: "S'accorde avec le COD s'il est placé avant : « Les pommes que j'ai mangées. »" },
      { label: "-é ou -er ?", detail: "Remplacer par « vendre » : vendu → -é, vendre → -er." },
      { label: "Leur / leurs", detail: "Pronom devant un verbe : invariable (« je leur parle »). Déterminant : accordé (« leurs amis »)." },
      { label: "Quel(le)(s) / qu'elle(s)", detail: "Remplacer par « qu'il » : si ça marche, on écrit « qu'elle »." },
      { label: "Ou / où", detail: "« ou » = ou bien ; « où » = lieu ou temps." },
    ],
    methodes: [
      {
        title: "Réussir la rédaction",
        steps: [
          "Lire deux fois le sujet et souligner les consignes (point de vue, temps, personne, type de texte).",
          "Faire un plan au brouillon : introduction, 2 ou 3 parties, conclusion.",
          "Rédiger en paragraphes avec des connecteurs logiques (d'abord, ensuite, cependant, ainsi…).",
          "Garder 10 minutes pour relire l'orthographe (accords, conjugaisons, ponctuation).",
        ],
      },
      {
        title: "Répondre à une question de compréhension",
        steps: [
          "Reformuler la question dans la réponse.",
          "Affirmer une idée, puis la justifier par une citation entre guillemets avec la ligne.",
          "Analyser la citation : expliquer ce qu'elle montre (procédé + effet).",
        ],
      },
    ],
    astuces: [
      "Pour trouver le sujet, pose la question « Qui est-ce qui ? » avant le verbe.",
      "Retiens les conjonctions de coordination avec « Mais où est donc Ornicar ? ».",
      "Une figure de style s'analyse toujours avec son effet sur le lecteur.",
    ],
  },

  /* ================================================================ */
  maths: {
    subject: "maths",
    intro:
      "L'épreuve de mathématiques (2 h, coefficient 2) se compose d'exercices indépendants, dont un d'algorithmique (Scratch) et des questions de type « automatismes ».",
    cours: [
      {
        title: "Calcul numérique et littéral",
        points: [
          "Priorités : parenthèses, puissances, multiplications/divisions, additions/soustractions.",
          "Développer : k(a + b) = ka + kb ; (a + b)(c + d) = ac + ad + bc + bd.",
          "Factoriser : repérer un facteur commun ou une identité remarquable.",
          "Résoudre une équation : isoler l'inconnue en effectuant la même opération des deux côtés.",
        ],
      },
      {
        title: "Fonctions",
        points: [
          "Une fonction associe à un nombre x un unique nombre f(x), son image.",
          "Fonction linéaire : f(x) = ax ; sa représentation est une droite passant par l'origine (proportionnalité).",
          "Fonction affine : f(x) = ax + b ; a est le coefficient directeur, b l'ordonnée à l'origine.",
          "Antécédent : nombre x tel que f(x) = valeur donnée.",
        ],
      },
      {
        title: "Géométrie",
        points: [
          "Théorème de Pythagore : dans un triangle rectangle, l'hypoténuse au carré égale la somme des carrés des deux autres côtés.",
          "Théorème de Thalès : avec deux droites parallèles, les longueurs sont proportionnelles.",
          "Trigonométrie (triangle rectangle) : cos = adjacent/hypoténuse, sin = opposé/hypoténuse, tan = opposé/adjacent.",
          "Transformations : symétries, translation, rotation, homothétie.",
        ],
      },
      {
        title: "Statistiques et probabilités",
        points: [
          "Moyenne = somme des valeurs ÷ effectif total.",
          "Médiane : valeur qui partage la série ordonnée en deux groupes de même effectif.",
          "Étendue = plus grande valeur − plus petite valeur.",
          "Probabilité d'un événement = nombre de cas favorables ÷ nombre de cas possibles (si équiprobabilité).",
        ],
      },
    ],
    definitions: [
      { term: "Nombre premier", meaning: "Entier qui a exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11…)." },
      { term: "Hypoténuse", meaning: "Le plus grand côté d'un triangle rectangle, opposé à l'angle droit." },
      { term: "Image", meaning: "Résultat f(x) obtenu en appliquant la fonction f au nombre x." },
      { term: "Coefficient directeur", meaning: "Le nombre a dans f(x) = ax + b : il indique la pente de la droite." },
      { term: "Équiprobabilité", meaning: "Situation où toutes les issues ont la même probabilité." },
      { term: "Homothétie", meaning: "Transformation qui agrandit ou réduit une figure à partir d'un centre et d'un rapport k." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Identités remarquables", detail: "(a+b)² = a²+2ab+b² ; (a−b)² = a²−2ab+b² ; (a+b)(a−b) = a²−b²" },
      { label: "Pythagore", detail: "BC² = AB² + AC² (triangle ABC rectangle en A)" },
      { label: "Aire du disque", detail: "A = π × r²  ;  périmètre du cercle : P = 2 × π × r" },
      { label: "Volume du cylindre", detail: "V = π × r² × h" },
      { label: "Volume du cône / de la pyramide", detail: "V = (aire de la base × h) ÷ 3" },
      { label: "Volume de la boule", detail: "V = 4/3 × π × r³" },
      { label: "Vitesse", detail: "v = d ÷ t  (d = v × t ; t = d ÷ v)" },
      { label: "Agrandissement-réduction", detail: "Longueurs × k ; aires × k² ; volumes × k³" },
    ],
    methodes: [
      {
        title: "Rédiger un calcul de Pythagore",
        steps: [
          "Annoncer : « Le triangle ABC est rectangle en A, donc d'après le théorème de Pythagore : »",
          "Écrire l'égalité : BC² = AB² + AC².",
          "Remplacer par les valeurs et calculer.",
          "Conclure avec la racine carrée et l'unité : « BC = √… ≈ … cm ».",
        ],
      },
      {
        title: "Lire une image ou un antécédent sur un graphique",
        steps: [
          "Image de x : partir de x sur l'axe des abscisses, monter jusqu'à la courbe, lire sur l'axe des ordonnées.",
          "Antécédent de y : partir de y sur l'axe des ordonnées, aller jusqu'à la courbe, lire sur l'axe des abscisses.",
        ],
      },
    ],
    astuces: [
      "Toujours vérifier la cohérence : une longueur est positive, une probabilité est entre 0 et 1.",
      "Pour la trigonométrie, retiens « SOH CAH TOA ».",
      "Écris toutes les étapes : les points de démarche comptent même si le résultat est faux.",
    ],
  },

  /* ================================================================ */
  "histoire-geo": {
    subject: "histoire-geo",
    intro:
      "L'épreuve d'histoire-géographie et EMC dure 2 h (coefficients 1,5 + 0,5). Elle comprend une analyse de document(s), un développement construit et des repères.",
    cours: [
      {
        title: "L'Europe, théâtre majeur des guerres totales (1914-1945)",
        points: [
          "Première Guerre mondiale (1914-1918) : guerre de position, mobilisation totale des sociétés, violences de masse (génocide arménien en 1915).",
          "Révolution russe (1917) puis URSS stalinienne : régime totalitaire.",
          "Régimes totalitaires : URSS (Staline), Italie fasciste (Mussolini), Allemagne nazie (Hitler).",
          "Seconde Guerre mondiale (1939-1945) : guerre d'anéantissement, génocide des Juifs et des Tsiganes, bombes atomiques sur Hiroshima et Nagasaki.",
        ],
      },
      {
        title: "Le monde depuis 1945",
        points: [
          "Guerre froide (1947-1991) : affrontement indirect entre les États-Unis et l'URSS, crises de Berlin et de Cuba.",
          "Décolonisation : indépendance de l'Inde (1947), guerre d'Algérie (1954-1962).",
          "Construction européenne : traité de Rome (1957), traité de Maastricht (1992), euro (2002).",
        ],
      },
      {
        title: "Françaises et Français dans une République repensée",
        points: [
          "1940-1944 : régime de Vichy et collaboration ; Résistance (appel du 18 juin 1940 du général de Gaulle).",
          "1944-1947 : refondation républicaine, droit de vote des femmes (1944), Sécurité sociale (1945).",
          "1958 : naissance de la Ve République ; 1962 : élection du président au suffrage universel direct.",
        ],
      },
      {
        title: "Dynamiques territoriales de la France",
        points: [
          "Aires urbaines : métropolisation, étalement urbain, périurbanisation.",
          "Espaces productifs : agricoles, industriels, touristiques, de plus en plus tertiarisés.",
          "Espaces de faible densité : espaces ruraux, montagnes, en déprise ou en renouveau.",
          "La France et l'Union européenne : politiques d'aménagement, territoires ultramarins.",
        ],
      },
    ],
    definitions: [
      { term: "Totalitarisme", meaning: "Régime à parti unique qui contrôle tous les aspects de la vie des individus par la propagande et la terreur." },
      { term: "Génocide", meaning: "Extermination volontaire et organisée d'un peuple en raison de son origine." },
      { term: "Guerre froide", meaning: "Opposition entre deux blocs (États-Unis / URSS) sans affrontement militaire direct." },
      { term: "Décolonisation", meaning: "Processus par lequel les colonies obtiennent leur indépendance." },
      { term: "Métropolisation", meaning: "Concentration des populations, activités et pouvoirs dans les grandes villes." },
      { term: "Aire urbaine", meaning: "Ensemble formé par une ville-centre, sa banlieue et sa couronne périurbaine." },
      { term: "Périurbanisation", meaning: "Extension des espaces urbanisés autour des villes, dans les anciennes campagnes (maisons individuelles, zones commerciales)." },
      { term: "Étalement urbain", meaning: "Progression des surfaces urbanisées au détriment des espaces agricoles et naturels." },
      { term: "Migrations pendulaires", meaning: "Déplacements quotidiens entre le domicile et le lieu de travail ou d'études." },
      { term: "Gentrification", meaning: "Arrivée de populations aisées dans un quartier populaire rénové, qui en chasse peu à peu les habitants modestes." },
      { term: "Espace productif", meaning: "Espace aménagé et exploité pour produire des richesses (agricole, industriel, touristique, tertiaire)." },
      { term: "Technopôle", meaning: "Pôle qui réunit entreprises de haute technologie, universités et centres de recherche (ex. : Sophia-Antipolis)." },
      { term: "Littoralisation", meaning: "Concentration des hommes et des activités sur les littoraux." },
      { term: "Espace de faible densité", meaning: "Espace peu peuplé (moins de 30 hab./km² environ) : espaces ruraux isolés, montagnes." },
      { term: "Aménagement du territoire", meaning: "Politiques publiques qui organisent et équipent le territoire pour réduire les inégalités entre régions." },
      { term: "DROM", meaning: "Départements et régions d'outre-mer : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte." },
      { term: "Région ultrapériphérique (RUP)", meaning: "Territoire de l'UE très éloigné du continent européen (les DROM en font partie)." },
      { term: "Mondialisation", meaning: "Mise en relation des différentes parties du monde par les échanges de marchandises, de capitaux, d'informations et de personnes." },
      { term: "Endiguement", meaning: "Politique américaine (1947) visant à empêcher l'extension du communisme dans le monde." },
      { term: "Collaboration", meaning: "Politique de coopération du régime de Vichy avec l'Allemagne nazie (1940-1944)." },
      { term: "Résistance", meaning: "Ensemble des actions menées contre l'occupant allemand et le régime de Vichy." },
    ],
    keyItemsTitle: "Dates à retenir",
    keyItems: [
      { label: "1914-1918", detail: "Première Guerre mondiale" },
      { label: "1916", detail: "Bataille de Verdun" },
      { label: "1917", detail: "Révolutions russes" },
      { label: "1933", detail: "Hitler au pouvoir en Allemagne" },
      { label: "1939-1945", detail: "Seconde Guerre mondiale" },
      { label: "18 juin 1940", detail: "Appel du général de Gaulle" },
      { label: "1944", detail: "Droit de vote des femmes en France" },
      { label: "1957", detail: "Traité de Rome (CEE)" },
      { label: "1958", detail: "Début de la Ve République" },
      { label: "1962", detail: "Fin de la guerre d'Algérie" },
      { label: "1989", detail: "Chute du mur de Berlin" },
      { label: "1991", detail: "Fin de l'URSS" },
    ],
    methodes: [
      {
        title: "Le développement construit",
        steps: [
          "Introduction : présenter le sujet (dates, lieux) et annoncer le plan.",
          "2 ou 3 paragraphes, chacun avec une idée, des exemples précis, des dates et du vocabulaire.",
          "Conclusion : répondre à la question en une ou deux phrases.",
        ],
      },
      {
        title: "Analyser un document",
        steps: [
          "Présenter : nature, auteur, date, source, thème.",
          "Prélever les informations demandées en citant le document.",
          "Expliquer avec tes connaissances et porter un regard critique (point de vue de l'auteur).",
        ],
      },
    ],
    astuces: [
      "Crée une frise chronologique et affiche-la dans ta chambre.",
      "Apprends 2 exemples précis par chapitre : ils font la différence au brevet.",
      "Sur un croquis, la légende doit être organisée en parties.",
    ],
  },

  /* ================================================================ */
  emc: {
    subject: "emc",
    intro:
      "L'EMC est évaluée dans l'épreuve d'histoire-géographie (coefficient 0,5) à partir d'une situation pratique et de documents.",
    cours: [
      {
        title: "Les valeurs et symboles de la République",
        points: [
          "Devise : « Liberté, Égalité, Fraternité ».",
          "Symboles : drapeau tricolore, Marianne, La Marseillaise, le 14 juillet, le coq.",
          "Principes : République indivisible, laïque, démocratique et sociale (article 1 de la Constitution de 1958).",
        ],
      },
      {
        title: "La citoyenneté",
        points: [
          "Le citoyen français a des droits (vote, libertés) et des devoirs (respect des lois, impôts, défense).",
          "Le vote est un droit à partir de 18 ans ; il est personnel et secret.",
          "Engagement : associations, délégués de classe, service civique, réserve.",
        ],
      },
      {
        title: "La laïcité",
        points: [
          "Loi de 1905 : séparation des Églises et de l'État.",
          "L'État est neutre et garantit la liberté de conscience de chacun.",
          "Loi de 2004 : interdiction des signes religieux ostensibles à l'école publique.",
        ],
      },
      {
        title: "La défense et la paix",
        points: [
          "Défense nationale : armées, mais aussi défense civile et économique.",
          "Journée défense et citoyenneté (JDC) obligatoire entre 16 et 25 ans.",
          "Engagements internationaux : ONU, OTAN, opérations de maintien de la paix.",
        ],
      },
    ],
    definitions: [
      { term: "Démocratie", meaning: "Régime politique où le pouvoir appartient au peuple, qui l'exerce par le vote." },
      { term: "Laïcité", meaning: "Principe de séparation entre l'État et les religions, qui garantit la liberté de croire ou de ne pas croire." },
      { term: "Citoyenneté", meaning: "Statut qui donne des droits civils et politiques et impose des devoirs." },
      { term: "Discrimination", meaning: "Traitement inégal d'une personne fondé sur un critère interdit par la loi (origine, sexe, handicap…)." },
      { term: "Souveraineté nationale", meaning: "Le pouvoir appartient au peuple, qui l'exerce par ses représentants et par le référendum." },
    ],
    keyItemsTitle: "Textes et dates clés",
    keyItems: [
      { label: "1789", detail: "Déclaration des droits de l'homme et du citoyen" },
      { label: "1905", detail: "Loi de séparation des Églises et de l'État" },
      { label: "1944", detail: "Droit de vote des femmes" },
      { label: "1948", detail: "Déclaration universelle des droits de l'homme (ONU)" },
      { label: "1958", detail: "Constitution de la Ve République" },
      { label: "1974", detail: "Majorité civile et droit de vote à 18 ans" },
    ],
    methodes: [
      {
        title: "Répondre à une situation pratique",
        steps: [
          "Identifier la situation et les acteurs.",
          "Mobiliser la valeur ou le principe en jeu (laïcité, égalité…).",
          "Proposer une réponse argumentée et une action concrète.",
        ],
      },
    ],
    astuces: [
      "Relie chaque notion à un exemple de la vie au collège (délégués, règlement intérieur…).",
      "Cite toujours le texte de loi ou l'article quand tu le connais.",
    ],
  },

  /* ================================================================ */
  svt: {
    subject: "svt",
    intro:
      "Les SVT font partie de l'épreuve de sciences (1 h, deux disciplines parmi SVT, physique-chimie et technologie, annoncées environ deux mois avant).",
    cours: [
      {
        title: "Génétique et hérédité",
        points: [
          "Chaque cellule contient un noyau avec des chromosomes portant l'ADN.",
          "L'être humain possède 23 paires de chromosomes (46).",
          "Un gène est une portion d'ADN ; ses différentes versions sont les allèles.",
          "La méiose forme des gamètes à 23 chromosomes ; la fécondation rétablit 46 chromosomes. Elles assurent la diversité génétique.",
        ],
      },
      {
        title: "Le système immunitaire",
        points: [
          "Barrières naturelles : peau, muqueuses.",
          "Réaction rapide : la phagocytose par les phagocytes (inflammation).",
          "Réaction lente et spécifique : les lymphocytes B produisent des anticorps, les lymphocytes T tuent les cellules infectées.",
          "Vaccination : mémoire immunitaire ; antibiotiques : efficaces seulement contre les bactéries.",
        ],
      },
      {
        title: "Évolution du vivant",
        points: [
          "Les espèces se modifient au cours du temps par mutations et sélection naturelle.",
          "Les êtres vivants partagent des caractères hérités d'ancêtres communs.",
          "La biodiversité change au cours des temps géologiques (crises biologiques).",
        ],
      },
      {
        title: "La planète Terre et l'environnement",
        points: [
          "Tectonique des plaques : séismes et volcans aux frontières des plaques.",
          "Météorologie et climat : le climat se mesure sur au moins 30 ans.",
          "Activités humaines : effet de serre, réchauffement climatique, ressources.",
        ],
      },
    ],
    definitions: [
      { term: "Gène", meaning: "Portion d'ADN qui détermine un caractère héréditaire." },
      { term: "Allèle", meaning: "Version différente d'un même gène." },
      { term: "Anticorps", meaning: "Molécule produite par les lymphocytes B qui neutralise un antigène précis." },
      { term: "Antigène", meaning: "Molécule reconnue comme étrangère par le système immunitaire." },
      { term: "Sélection naturelle", meaning: "Les individus les mieux adaptés à leur milieu survivent et se reproduisent davantage." },
      { term: "Biodiversité", meaning: "Diversité des écosystèmes, des espèces et des gènes." },
    ],
    keyItemsTitle: "Repères à retenir",
    keyItems: [
      { label: "46 chromosomes", detail: "23 paires dans chaque cellule humaine (sauf gamètes : 23)." },
      { label: "XX / XY", detail: "Chromosomes sexuels : femme XX, homme XY." },
      { label: "4,6 milliards d'années", detail: "Âge de la Terre." },
      { label: "66 millions d'années", detail: "Crise Crétacé-Paléogène (disparition des dinosaures non aviens)." },
      { label: "Photosynthèse", detail: "CO₂ + eau + lumière → glucose + O₂" },
    ],
    methodes: [
      {
        title: "Exploiter un graphique",
        steps: [
          "Présenter : titre, axes, unités.",
          "Décrire l'évolution avec des valeurs chiffrées.",
          "Interpréter : « J'en déduis que… ».",
        ],
      },
      {
        title: "Rédiger une démarche scientifique",
        steps: ["Problème", "Hypothèse", "Expérience (avec témoin)", "Résultats", "Conclusion"],
      },
    ],
    astuces: [
      "Dans une expérience, ne change qu'un seul paramètre à la fois.",
      "Utilise le vocabulaire précis : « lymphocyte » plutôt que « globule blanc » quand c'est possible.",
    ],
  },

  /* ================================================================ */
  "physique-chimie": {
    subject: "physique-chimie",
    intro: "La physique-chimie fait partie de l'épreuve de sciences (1 h, coefficient 2).",
    cours: [
      {
        title: "Organisation et transformations de la matière",
        points: [
          "L'atome est constitué d'un noyau (protons + neutrons) et d'électrons ; il est électriquement neutre.",
          "Un ion est un atome qui a gagné (anion, −) ou perdu (cation, +) des électrons.",
          "pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.",
          "Lors d'une transformation chimique, la masse se conserve (Lavoisier).",
        ],
      },
      {
        title: "Mouvements et interactions",
        points: [
          "Un mouvement se décrit par rapport à un référentiel : trajectoire (rectiligne, circulaire) et vitesse (uniforme, accéléré, ralenti).",
          "Une action mécanique est modélisée par une force (point d'application, direction, sens, valeur en newtons).",
          "Le poids P = m × g avec g ≈ 9,8 N/kg sur Terre.",
        ],
      },
      {
        title: "L'énergie et ses conversions",
        points: [
          "Formes d'énergie : cinétique, potentielle, thermique, électrique, chimique, lumineuse, nucléaire.",
          "Énergie cinétique : Ec = ½ × m × v².",
          "L'énergie se conserve : elle est convertie d'une forme à une autre.",
          "Électricité : loi d'Ohm U = R × I ; puissance P = U × I ; énergie E = P × t.",
        ],
      },
      {
        title: "Des signaux pour observer et communiquer",
        points: [
          "La lumière se propage dans le vide à 300 000 km/s.",
          "Le son a besoin d'un milieu matériel : environ 340 m/s dans l'air.",
          "Fréquence audible par l'humain : de 20 Hz à 20 000 Hz.",
        ],
      },
    ],
    definitions: [
      { term: "Atome", meaning: "Constituant de base de la matière, formé d'un noyau et d'électrons." },
      { term: "Molécule", meaning: "Assemblage d'atomes liés entre eux (H₂O, CO₂…)." },
      { term: "Référentiel", meaning: "Objet de référence par rapport auquel on étudie un mouvement." },
      { term: "Masse volumique", meaning: "Masse d'un volume donné de matière : ρ = m ÷ V." },
      { term: "Conducteur ohmique", meaning: "Dipôle qui obéit à la loi d'Ohm (résistance)." },
    ],
    keyItemsTitle: "Formules à retenir",
    keyItems: [
      { label: "Vitesse", detail: "v = d ÷ t (m/s ou km/h)" },
      { label: "Poids", detail: "P = m × g (N, kg, N/kg)" },
      { label: "Énergie cinétique", detail: "Ec = ½ m v² (J, kg, m/s)" },
      { label: "Loi d'Ohm", detail: "U = R × I (V, Ω, A)" },
      { label: "Puissance électrique", detail: "P = U × I (W)" },
      { label: "Énergie", detail: "E = P × t (J si t en s ; Wh si t en h)" },
      { label: "Masse volumique", detail: "ρ = m ÷ V (g/cm³ ou kg/m³)" },
    ],
    methodes: [
      {
        title: "Résoudre un calcul en physique",
        steps: [
          "Écrire la formule littérale.",
          "Convertir les grandeurs dans les bonnes unités.",
          "Remplacer et calculer.",
          "Donner le résultat avec son unité et un nombre de chiffres raisonnable.",
        ],
      },
    ],
    astuces: [
      "3,6 : pour passer des km/h aux m/s on divise par 3,6.",
      "Pense au « triangle » des formules (U = R × I) pour retrouver chaque grandeur.",
    ],
  },

  /* ================================================================ */
  technologie: {
    subject: "technologie",
    intro: "La technologie fait partie de l'épreuve de sciences (1 h). Elle s'appuie sur l'étude d'objets techniques et la programmation.",
    cours: [
      {
        title: "Analyse d'un objet technique",
        points: [
          "Besoin : ce qui est nécessaire à l'utilisateur ; fonction d'usage : à quoi sert l'objet.",
          "Cahier des charges : liste les fonctions et contraintes (coût, esthétique, sécurité, environnement).",
          "Cycle de vie : extraction des matières, fabrication, transport, utilisation, fin de vie (recyclage).",
        ],
      },
      {
        title: "Chaîne d'information et chaîne d'énergie",
        points: [
          "Chaîne d'information : ACQUÉRIR (capteurs) → TRAITER (microcontrôleur) → COMMUNIQUER.",
          "Chaîne d'énergie : ALIMENTER → DISTRIBUER → CONVERTIR (actionneurs) → TRANSMETTRE.",
          "Capteur : détecte une grandeur (température, lumière, présence) ; actionneur : agit (moteur, LED, buzzer).",
        ],
      },
      {
        title: "Programmation et algorithmes",
        points: [
          "Un algorithme est une suite d'instructions ordonnées pour résoudre un problème.",
          "Structures : séquence, boucle (répéter, tant que), condition (si… alors… sinon).",
          "Variable : zone mémoire nommée qui stocke une valeur.",
        ],
      },
      {
        title: "Réseaux et communication",
        points: [
          "Un réseau relie des machines ; chaque machine a une adresse IP.",
          "Internet est un réseau de réseaux ; le web est un service d'Internet.",
          "Les données circulent en paquets ; les routeurs les aiguillent.",
        ],
      },
    ],
    definitions: [
      { term: "Capteur", meaning: "Composant qui transforme une grandeur physique en information." },
      { term: "Actionneur", meaning: "Composant qui transforme une énergie pour produire une action (mouvement, lumière, son)." },
      { term: "Algorigramme", meaning: "Représentation graphique d'un algorithme." },
      { term: "Adresse IP", meaning: "Identifiant numérique unique d'un appareil sur un réseau." },
      { term: "Développement durable", meaning: "Développement qui répond aux besoins présents sans compromettre ceux des générations futures." },
    ],
    keyItemsTitle: "Repères à retenir",
    keyItems: [
      { label: "Acquérir / Traiter / Communiquer", detail: "Les 3 fonctions de la chaîne d'information." },
      { label: "Alimenter / Distribuer / Convertir / Transmettre", detail: "Les 4 fonctions de la chaîne d'énergie." },
      { label: "Bit / Octet", detail: "1 octet = 8 bits ; 1 Ko = 1 000 octets." },
      { label: "Si… alors… sinon", detail: "Structure conditionnelle." },
    ],
    methodes: [
      {
        title: "Lire un programme Scratch",
        steps: [
          "Repérer l'événement de départ (drapeau vert, touche…).",
          "Suivre les blocs dans l'ordre, en notant la valeur des variables à chaque étape.",
          "Pour une boucle « répéter n fois », compter les tours.",
        ],
      },
    ],
    astuces: [
      "Pour classer un composant : s'il « sent », c'est un capteur ; s'il « agit », c'est un actionneur.",
      "Fais un tableau de suivi des variables quand tu lis un algorithme.",
    ],
  },
};

/** Fiches par niveau de classe. */
export const FICHES_BY_GRADE: Record<Grade, Record<SubjectId, Fiche>> = {
  "6e": FICHES_6E,
  "5e": FICHES_5E,
  "4e": FICHES_4E,
  "3e": FICHES,
};

export function getFiche(subject: SubjectId, grade: Grade): Fiche {
  return FICHES_BY_GRADE[grade][subject];
}

/** Construit une carte mentale à partir d'une fiche (utilisé pour les niveaux 6e à 4e). */
export function mindMapFromFiche(fiche: Fiche, rootLabel: string): MindNode {
  const cut = (s: string) => (s.length > 34 ? s.slice(0, 32) + "…" : s);
  return {
    label: rootLabel,
    children: [
      ...fiche.cours.map((c) => ({ label: cut(c.title), children: c.points.slice(0, 3).map((p) => ({ label: cut(p.split(/[:.;(]/)[0]) })) })),
      { label: "Définitions", children: fiche.definitions.slice(0, 5).map((d) => ({ label: cut(d.term) })) },
      { label: fiche.keyItemsTitle, children: fiche.keyItems.slice(0, 4).map((k) => ({ label: cut(k.label) })) },
    ],
  };
}
