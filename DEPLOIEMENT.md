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

## Formulaire de contact (envoi par e-mail avec Resend)

La page `/contact` envoie à `POST /api/contact` (fichier `functions/api/contact.ts`). Cloudflare Pages détecte le dossier `functions/` tout seul. La fonction vérifie le message et le transmet par e-mail ; rien n'est stocké.

1. Créer un compte sur **resend.com** avec l'adresse **liloba.bible@gmail.com** (sans domaine vérifié, Resend n'envoie qu'à l'adresse du compte : c'est exactement ce qu'il faut ici).
2. Resend → **API Keys** → **Create API Key**, permission **Sending access** seulement. Copier la clé (elle ne s'affiche qu'une fois).
3. Cloudflare → projet Pages → **Settings** → **Variables and Secrets** → **Add** :
   - `RESEND_API_KEY` = la clé, type **Secret**, pour **Production** et **Preview**.
   - Facultatif : `CONTACT_TO` (boîte qui reçoit, par défaut `liloba.bible@gmail.com`) et `CONTACT_FROM` (par défaut `Liloba <onboarding@resend.dev>`).
4. **Redéployer** (Deployments → dernier déploiement → Retry) : les variables ne s'appliquent qu'aux nouveaux déploiements.
5. Essayer le formulaire sur l'adresse de prévisualisation, puis vérifier la boîte (et les indésirables).

Sans la clé, le formulaire répond « indisponible » et propose d'écrire depuis sa messagerie. Plus tard, avec un nom de domaine : le vérifier dans Resend et passer `CONTACT_FROM` à une adresse du domaine (ex. `contact@…`), pour que les e-mails n'arrivent pas en indésirables.

La clé ne doit **jamais** être écrite dans le dépôt (Gitleaks la bloquerait).

## Après la première mise en ligne

- Remplacer dans la Play Console l'adresse de la politique de confidentialité (page Notion) par `https://<projet>.pages.dev/confidentialite`, et les conditions par `/conditions`.
- Quand un nom de domaine sera choisi (neutre, `.app` ou `.com`, voir `../docs/contexte.md`) : **Custom domains** dans le projet Pages, puis mettre l'adresse complète dans `og:image` (`index.html`) pour les aperçus de liens.

## Version publiée

Le site suit `dev` → `staging` → `main` par PR, comme les autres dépôts. Une fusion sur `main` met le site public à jour en une à deux minutes ; en cas de problème, **Deployments** permet de revenir à la version précédente en un clic (**Rollback**).
