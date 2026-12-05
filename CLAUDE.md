# CLAUDE.md — Liloba Website (site web)

Ce dépôt est le **site web** de Liloba (`exau-umba/liloba-website`). Le contexte commun (projet, règles, vocabulaire) est dans `../CLAUDE.md`, lu automatiquement. Les docs sont dans `../docs/`. Ne pas toucher aux autres dépôts depuis ici.

## Stack

- React 19 + TypeScript, Vite, react-router-dom (routes `/`, `/fonctionnalites`, `/a-propos`, `/questions`, `/contact`, `/confidentialite`, `/conditions`), iconoir-react (icônes de la charte), react-markdown (pages légales, chargées à la demande).
- CSS simple : variables dans `src/index.css`, un module CSS par composant ou page. Pas de framework CSS.
- Pages dans `src/pages/`, sections réutilisables dans `src/sections/` (styles communs : `sections.module.css`). L'accueil reste court : l'essentiel, le détail va sur les autres pages.
- Contact : le formulaire envoie à `POST /api/contact`, une fonction Cloudflare Pages (`functions/`) qui transmet le message par e-mail via Resend (décidé le 5 déc. 2026). Rien n'est stocké. Clé `RESEND_API_KEY` dans les secrets Cloudflare, jamais dans le dépôt. Anti-robots : champ piège et délai minimal (pas de Turnstile : il chargerait un script externe). Tests : `npm run test:functions`. Procédure dans `DEPLOIEMENT.md`.
- Site **statique** (`npm run build` → `dist/`), hébergé sur **Cloudflare Pages** (décidé le 5 déc. 2026 ; pas encore de nom de domaine). Procédure et réglages dans `DEPLOIEMENT.md`. En-têtes HTTP (CSP, cache) dans `public/_headers` : une nouvelle ressource externe y serait bloquée, et c'est voulu.

## Règles propres au site

1. **Vrai texte biblique seulement.** Les versets de la démo (`src/content/demoVerses.ts`), les noms des livres, le verset mis en avant et le passage du lecteur (`src/content/bibleFacts.ts`, généré par `tool/content/gen_bible_facts.py`) sont extraits de `../liloba_app/assets/db/bible-fr.db`. Pour en changer, relancer l'extraction, ne jamais taper un verset à la main.
   Ne jamais inventer de témoignage, de chiffre ni de résultat : le site ne montre que ce qui est vrai.
2. **Aucun traceur :** ni statistiques, ni cookie, ni ressource chargée depuis un autre domaine. Seule exception de données : le formulaire de contact, transmis par e-mail et jamais stocké (polices Poppins dans `public/fonts/`, avec leur licence OFL). La politique de confidentialité le dit.
3. **Textes légaux** (`src/content/*.md`) : copies de `../docs/play-store/`. Les garder identiques.
4. **Vocabulaire public :** « marche sans Internet ». Liloba n'est jamais réservée à la RDC ; dire qu'elle y est née est permis.
5. **Charte** (`../docs/charte-graphique.md`) : vert `#0B5D4B`, corail `#E8573A`, crème `#FFF8EC`, Poppins, icônes Iconoir, sans effets de brillance. Sur fond vert, un texte corail utilise `--coral-on-green` (le corail de marque n'y atteint pas le contraste AA).
6. **Accessibilité :** lisible dès 360 px et à 200 % de zoom, contraste AA, navigation au clavier, animations coupées si `prefers-reduced-motion`.
7. Tutoiement, phrases courtes, chaleureux.

## Branches et commits

Modèle `dev` → `staging` → `main`, comme les autres dépôts. Conventional Commits en français, **sans aucune mention de Claude**. Ne rien commiter ni pousser sans demande explicite d'Exaucé.

## Commandes

```powershell
npm install
npm run dev
npm run build
npm run lint
npm run format          # Prettier (la CI vérifie avec format:check)
npm run check:trackers  # après build : aucun traceur, aucune ressource externe
```

## CI (`.github/workflows/ci.yml`)

À chaque PR et envoi sur `dev`, `staging`, `main` : format (Prettier), analyse (oxlint, avertissements bloquants), types et compilation, contrôle « aucun traceur » (`tool/ci/check-no-trackers.mjs`), recherche de secrets (Gitleaks). Dependabot propose les mises à jour vers `dev`.
