# 🎓 Révision Brevet Blanc

Application web moderne pour aider les élèves de 3e à préparer le brevet blanc : fiches de révision, cartes mentales,
exercices corrigés, évaluations notées, calculateur de moyenne, tableau de bord et badges.

**Installable gratuitement** sur iPhone, iPad, Android et ordinateur (application web progressive, sans App Store ni Play Store).

---

## ✨ Fonctionnalités

| Module | Contenu |
| --- | --- |
| 📚 Fiches | 7 matières (Français, Maths, Histoire-Géo, EMC, SVT, Physique-Chimie, Technologie) : cours synthétique, définitions, dates/formules, méthodes, astuces, impression |
| 🧠 Cartes mentales | Interactives, couleur par matière, zoom (boutons + molette), déplacement, branches repliables, **export PDF** |
| 📝 Exercices | ~45 exercices classés par matière et chapitre : QCM, textes à trous, vrai/faux, rédaction, calcul |
| ✅ Corrections | Correction détaillée, explication des erreurs, conseil de progression, réponse modèle (rédaction) |
| 🎯 Évaluations | 2 brevets blancs complets, 1 mini-test par chapitre, notation automatique, note /20, 4 niveaux (Insuffisant, Fragile, Satisfaisant, Très bonne maîtrise) |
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

### (Facultatif) Assistant IA

Sans clé, l'assistant affiche une explication construite à partir de la correction. Pour des explications personnalisées et
pouvoir poser des questions, ajoutez dans Vercel la variable `ANTHROPIC_API_KEY` (clé créée sur <https://console.anthropic.com>, service payant à l'usage)
puis redéployez. La clé reste côté serveur et n'est jamais envoyée au navigateur.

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
│   │   ├── api/assistant/           Assistant IA (côté serveur)
│   │   └── manifest.ts              Manifeste de l'application installable
│   ├── components/            Composants réutilisables (ExerciseInput, CorrectionPanel, MindMap, Timer, ExamRunner…)
│   ├── data/                  Contenus : matières, fiches, cartes mentales, exercices, évaluations
│   └── lib/                   Types, notation, correction automatique, badges, état global, Supabase
```

### Ajouter du contenu

- **Un exercice** : ajouter un objet dans `src/data/exercises.ts` (le mini-test du chapitre se met à jour tout seul).
- **Une fiche** : modifier `src/data/fiches.ts`.
- **Une carte mentale** : modifier `src/data/mindmaps.ts`.
- **Un brevet blanc** : ajouter une entrée dans `BREVETS_BLANCS` (`src/data/evaluations.ts`) avec la liste des identifiants d'exercices.

---

## 🛠️ Technologies

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts · Supabase (Auth + Postgres) · jsPDF · Lucide · API Claude (facultatif)
