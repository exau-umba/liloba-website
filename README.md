# Liloba : site web

Site de présentation de **Liloba**, l'appli Bible gratuite qui marche sans Internet : présentation, inscription des testeurs, politique de confidentialité et conditions d'utilisation.

React 19 + TypeScript, construit avec Vite. Site statique : aucun serveur, aucun cookie, aucune statistique.

## Démarrer

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # site statique dans dist/
npm run lint
npm run format          # met en forme le code (Prettier)
npm run check:trackers  # après build : aucun traceur ni ressource externe
```

Mise en ligne : Cloudflare Pages, voir [DEPLOIEMENT.md](DEPLOIEMENT.md).

La CI (GitHub Actions) vérifie le format, l'analyse, la compilation, l'absence de traceur et de secret à chaque demande de fusion.

## Organisation

```
src/
  site.ts            liens et coordonnées (formulaire testeur, e-mail, stores)
  index.css          couleurs, polices, styles communs (charte graphique)
  components/        en-tête, pied de page, boutons, démo de recherche
  pages/             accueil, pages légales, page introuvable
  content/           versets de la démo (tirés de bible-fr.db) et textes légaux (Markdown)
public/
  fonts/             Poppins (OFL), limitée aux caractères latins
  images/            captures de l'appli, image de partage
```

## Règles

- **Vrai texte seulement.** Les versets affichés viennent de `bible-fr.db` (Louis Segond 1910), jamais recopiés à la main.
- **Textes légaux** : même texte que les fiches des stores (`../docs/play-store/`). Une modification se fait des deux côtés.
- **Vocabulaire** : « marche sans Internet », jamais « 100 % hors ligne ». Liloba n'est jamais présentée comme réservée à la RDC.
- **Pas de traceur** : ni statistiques, ni cookie, ni police ou script chargé depuis un autre site.
