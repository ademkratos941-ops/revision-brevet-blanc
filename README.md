# 🎓 Révision Brevet Blanc

Application web moderne pour aider les collégiens, **de la 6e à la 3e**, à réviser et à préparer le brevet : fiches, cartes mentales,
cartes flash, exercices corrigés, évaluations notées, Prof IA, calculateur de moyenne, tableau de bord, badges et 10 rangs.

**Installable gratuitement** sur iPhone, iPad, Android et ordinateur (application web progressive, sans App Store ni Play Store).

---

## ✨ Fonctionnalités

| Module | Contenu |
| --- | --- |
| 📚 Fiches | 7 matières (Français, Maths, Histoire-Géo, EMC, SVT, Physique-Chimie, Technologie) : cours synthétique, définitions, dates/formules, méthodes, astuces, impression |
| 🧠 Cartes mentales | Interactives, couleur par matière, zoom (boutons + molette), déplacement, branches repliables, **export PDF** |
| 🎒 Niveaux | 6e, 5e, 4e et 3e : fiches, cartes mentales, exercices et évaluations adaptés à chaque classe |
| 📝 Exercices | 166 exercices classés par niveau, matière et chapitre : QCM, textes à trous, vrai/faux, rédaction, calcul (dont des sujets de type brevet : textes, dictée, réécriture, développements construits, Scratch…) |
| ✅ Corrections | Correction détaillée, explication des erreurs, conseil de progression, réponse modèle ; les **rédactions sont corrigées comme par un professeur** (note, appréciation, points forts, à améliorer, orthographe) |
| 🎯 Évaluations | 4 brevets blancs complets, un contrôle bilan par niveau, 1 mini-test par chapitre, note /20, 4 niveaux (Insuffisant, Fragile, Satisfaisant, Très bonne maîtrise) |
| 🤖 Prof IA | Répond aux questions sur tous les cours, explique les corrections, invente de nouvelles questions |
| 🃏 Cartes flash | Cartes à retourner et à glisser (je sais / à revoir) à partir des définitions et repères |
| 🧰 Outils | Bouton **Brouillon** (texte + dessin au doigt) partout, bouton **Calculatrice** scientifique en maths, physique et évaluations |
| 🏅 Rangs | 10 rangs gagnés avec l'XP : Bronze, Argent, Or, Diamant, Rubis, Saphir, Émeraude, Maître, Grand Maître, Champion (célébration à chaque passage) |
| ✨ Animations | Confettis, vibrations sur téléphone, sons, transitions de pages |
| 📊 Calculateur | Notes de Français, Maths, Histoire-Géo, Sciences (+ EMC, oral, contrôle continu en option) → moyenne, total des points, note finale estimée, % de réussite, mention, graphique |
| 🏆 Tableau de bord | Progression, exercices réalisés, scores par matière, historique, 11 badges, série de jours |
| 👤 Comptes | Inscription, connexion, profil (avatar, classe), sauvegarde des progrès |
| ⭐ Bonus | Mode sombre, révision du jour personnalisée, chronomètre d'examen, générateur de sujets (lien partageable), classement, assistant IA |

### Règles du brevet utilisées par le calculateur

Règles en vigueur depuis la session 2026 (vérifiées en décembre 2026, valables pour la session 2027) :

- Note finale sur 20 = **40 % contrôle continu** (moyenne des moyennes annuelles de 3e) + **60 % épreuves finales**.
- Coefficients des épreuves : Français 2 · Mathématiques 2 · Histoire-géographie 1,5 · EMC 0,5 · Sciences 2 · Oral 2.
- Brevet obtenu à partir de **10/20**. Mentions : Assez bien 12 · Bien 14 · Très bien 16 · Félicitations du jury 18.

Ces paramètres sont regroupés dans `src/lib/scoring.ts` pour être modifiés facilement si la réglementation change.

---

## 🚀 Mettre l'application en ligne gratuitement (Vercel)

Compte gratuit, aucune carte bancaire nécessaire. Compter environ 15 minutes.

1. **Créer un compte GitHub** sur <https://github.com/signup> (gratuit).
2. **Créer un dépôt** : bouton « New repository », nom `revision-brevet-blanc`, puis « uploading an existing file » :
   glisser **tout le contenu** du dossier décompressé (sauf `node_modules` et `.next` s'ils existent) et valider (« Commit changes »).
3. **Créer un compte Vercel** sur <https://vercel.com/signup> en choisissant « Continue with GitHub ».
4. Dans Vercel : **Add New… → Project**, choisir le dépôt `revision-brevet-blanc`, puis **Deploy** (Vercel détecte Next.js tout seul).
5. Au bout de 1 à 2 minutes, Vercel donne une adresse du type `https://revision-brevet-blanc.vercel.app` : c'est le site à partager.

L'application fonctionne immédiatement en **mode local** (comptes et progression enregistrés dans le navigateur de chaque appareil).
Pour synchroniser les comptes entre appareils et avoir un vrai classement, ajoutez Supabase (étape facultative ci-dessous).

### Mettre à jour le site après une nouvelle version

GitHub accepte au maximum **100 fichiers par envoi** : on envoie donc en deux fois.

1. Décompresser le nouveau zip.
2. Sur la page du dépôt GitHub : **Add file → Upload files**, glisser **le dossier `src` en entier** (79 fichiers) → **Commit changes**.
3. Recommencer **Add file → Upload files** avec les fichiers **`README.md`** et **`.env.example`** → **Commit changes**.
4. Vercel remet le site à jour tout seul en 1 à 2 minutes.

Les fichiers déjà présents sont remplacés, les nouveaux sont ajoutés : rien à supprimer.

### (Facultatif) Base de données Supabase — gratuite

1. Créer un projet sur <https://supabase.com> (offre gratuite).
2. Dans **SQL Editor**, coller et exécuter le fichier `supabase/migrations/001_init.sql`.
3. Dans **Project Settings → API**, copier l'URL du projet et la clé `anon public`.
4. Dans Vercel : **Settings → Environment Variables**, ajouter :
   - `NEXT_PUBLIC_SUPABASE_URL` = l'URL du projet
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = la clé anon
5. **Deployments → Redeploy**. Les comptes passent alors par Supabase Auth (mots de passe chiffrés, e-mail de confirmation).

> Dans Supabase → Authentication → URL Configuration, mettez l'adresse Vercel comme « Site URL » pour que le lien de confirmation
> d'e-mail renvoie vers l'application.

### (Facultatif mais conseillé) Activer l'IA gratuite — Google Gemini

Sans clé, tout fonctionne quand même : le Prof IA répond à partir des fiches et les rédactions ont une correction automatique.
Avec la clé gratuite, l'IA explique vraiment, corrige les rédactions comme un professeur et invente des questions.

1. Aller sur <https://aistudio.google.com/apikey> et se connecter avec un compte Google (gratuit, sans carte bancaire).
2. Cliquer sur **« Create API key »** (Créer une clé API), puis **copier** la clé (elle commence par `AIza…`).
3. Sur <https://vercel.com> : ouvrir le projet → **Settings** → **Environment Variables**.
4. **Key** : `GEMINI_API_KEY` · **Value** : coller la clé → **Save**.
5. Onglet **Deployments** → menu **⋯** du dernier déploiement → **Redeploy**.

La clé reste côté serveur et n'est jamais envoyée au navigateur. Ne la partagez avec personne.
(Alternative payante : `ANTHROPIC_API_KEY`, clé Claude créée sur <https://console.anthropic.com>.)

---

## 📲 Installer l'application sur un appareil

Une fois le site en ligne, chaque élève ouvre l'adresse puis :

- **iPhone / iPad** : ouvrir dans **Safari** → bouton **Partager** → **« Sur l'écran d'accueil »** → **Ajouter**.
- **Android** : ouvrir dans **Chrome** → menu **⋮** → **« Installer l'application »**.
- **Ordinateur** (Windows, Mac, Linux, Chromebook) : ouvrir dans **Chrome** ou **Edge** → icône d'installation à droite de la barre d'adresse → **Installer**.
  Sur Mac avec Safari : **Fichier → Ajouter au Dock**.

La page `/installer` de l'application reprend ces étapes avec un bouton d'installation en un clic quand l'appareil le permet.
L'application s'ouvre ensuite en plein écran, avec sa propre icône, et les pages déjà consultées restent disponibles hors connexion.

---

## 💻 Lancer le projet sur son ordinateur (développeurs)

Prérequis : Node.js 20 ou plus récent.

```bash
npm install
cp .env.example .env.local   # facultatif : Supabase et assistant IA
npm run dev                  # http://localhost:3000
npm run build && npm start   # version de production
```

---

## 🗂️ Architecture des fichiers

```
├── public/                    Icônes de l'appli, service worker (sw.js)
├── supabase/migrations/       Schéma SQL : profils, progression, classement, sécurité RLS
├── src/
│   ├── app/                   Pages (Next.js App Router)
│   │   ├── page.tsx                 Accueil
│   │   ├── fiches/                  Liste + fiche par matière
│   │   ├── cartes-mentales/         Cartes mentales
│   │   ├── exercices/               Liste + exercices par matière
│   │   ├── evaluations/             Brevets blancs, mini-tests, sujets générés
│   │   ├── calculateur/             Calculateur de moyenne DNB
│   │   ├── tableau-de-bord/         Statistiques, graphiques, badges, historique
│   │   ├── revision-du-jour/        Révision quotidienne personnalisée
│   │   ├── generateur/              Générateur de sujets
│   │   ├── classement/              Classement des élèves
│   │   ├── connexion/ inscription/ profil/   Comptes utilisateurs
│   │   ├── installer/ hors-ligne/   Installation de l'appli et page hors connexion
│   │   ├── assistant/ flashcards/   Prof IA et cartes flash
│   │   ├── api/                     IA côté serveur : assistant, chat, corriger, generer-questions
│   │   └── manifest.ts              Manifeste de l'application installable
│   ├── components/            Composants réutilisables (ExerciseInput, CorrectionPanel, MindMap, Timer, ExamRunner…)
│   ├── components/tools/      Brouillon, calculatrice, Prof IA (boutons flottants)
│   ├── data/                  Contenus : matières, fiches, cartes mentales, exercices, évaluations
│   │   └── levels/                  Contenus de 6e, 5e et 4e
│   └── lib/                   Types, notation, correction automatique, badges, état global, Supabase
```

### Ajouter du contenu

- **Un exercice** : ajouter un objet dans `src/data/exercises.ts` (3e) ou `src/data/levels/g6.ts`, `g5.ts`, `g4.ts` (le mini-test du chapitre se met à jour tout seul).
- **Une fiche** : modifier `src/data/fiches.ts`.
- **Une carte mentale** : modifier `src/data/mindmaps.ts`.
- **Un brevet blanc** : ajouter une entrée dans `BREVETS_BLANCS` (`src/data/evaluations.ts`) avec la liste des identifiants d'exercices.

---

## 🛠️ Technologies

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts · Supabase (Auth + Postgres) · jsPDF · Lucide · Google Gemini ou Claude (facultatif)
