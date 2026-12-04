# Mise en ligne du site (Cloudflare Pages)

Le site est un site statique (`npm run build` → `dist/`). Cloudflare Pages le construit et le publie à chaque envoi sur GitHub.

## Qui va où

| Branche   | Adresse                                        | Rôle                                         |
| --------- | ---------------------------------------------- | -------------------------------------------- |
| `main`    | `https://<projet>.pages.dev` (puis le domaine) | le site public                               |
| `staging` | `https://staging.<projet>.pages.dev`           | préversion à relire avant de passer en ligne |
| `dev`     | `https://dev.<projet>.pages.dev`               | travail en cours                             |

Les adresses de prévisualisation ne sont pas indexées par les moteurs de recherche (`X-Robots-Tag: noindex` dans `public/_headers`).

## Brancher le dépôt (une seule fois)

1. Cloudflare → **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git**.
2. Autoriser GitHub **seulement** pour le dépôt `exau-umba/liloba-website`.
3. Réglages de construction :
   - **Project name** : `liloba` (donne `liloba.pages.dev` s'il est libre, sinon `liloba-bible`, `liloba-app`…)
   - **Production branch** : `main`
   - **Framework preset** : `React (Vite)` (ou `None`)
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
   - Node : lu dans `.nvmrc` (22). Sinon, variable d'environnement `NODE_VERSION` = `22`.
4. **Save and Deploy**.
5. Dans **Settings → Builds → Branch control** : déploiements de prévisualisation pour **toutes les branches** (ou seulement `dev` et `staging`).

## À ne pas activer (règle « aucun traceur »)

- **Web Analytics** (Cloudflare) : laisser **désactivé**. Il ajoute un script de mesure à chaque page.
- Plus tard, avec un domaine dans Cloudflare : **Email Address Obfuscation** et **Rocket Loader** à désactiver aussi, ils injectent des scripts.

La politique de confidentialité dit que le site ne collecte rien : tout script ajouté par l'hébergeur la rendrait fausse.

## Ce que le dépôt fournit déjà

- `public/_headers` : en-têtes de sécurité (CSP qui n'autorise que le site lui-même, pas d'intégration dans un cadre, pas d'accès à la caméra, au micro ni à la position), cache long pour les fichiers compilés et les polices.
- Pas de fichier `404.html` : Cloudflare Pages sert alors `index.html` pour toute adresse inconnue, et c'est l'application qui affiche `/confidentialite`, `/conditions` ou la page « introuvable ».
- `public/robots.txt` : le site peut être indexé.

## Après la première mise en ligne

- Remplacer dans la Play Console l'adresse de la politique de confidentialité (page Notion) par `https://<projet>.pages.dev/confidentialite`, et les conditions par `/conditions`.
- Quand un nom de domaine sera choisi (neutre, `.app` ou `.com`, voir `../docs/contexte.md`) : **Custom domains** dans le projet Pages, puis mettre l'adresse complète dans `og:image` (`index.html`) pour les aperçus de liens.

## Version publiée

Le site suit `dev` → `staging` → `main` par PR, comme les autres dépôts. Une fusion sur `main` met le site public à jour en une à deux minutes ; en cas de problème, **Deployments** permet de revenir à la version précédente en un clic (**Rollback**).
