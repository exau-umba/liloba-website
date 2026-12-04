// Contrôle « aucun traceur » : le site promet de ne rien collecter (voir la politique de confidentialité).
// 1. Aucune dépendance de statistiques, de publicité ou de suivi d'erreurs dans package.json.
// 2. Le site compilé (dist/) ne charge aucun script, style, police ni image depuis un autre site.
// Les simples liens cliquables (<a href>, formulaire testeur, e-mail) restent permis : ils ne chargent rien.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const errors = []

// --- 1. Dépendances interdites ---
const forbidden = [
  /analytics/i,
  /gtag/i,
  /google-tag/i,
  /tagmanager/i,
  /posthog/i,
  /mixpanel/i,
  /amplitude/i,
  /segment/i,
  /hotjar/i,
  /plausible/i,
  /matomo/i,
  /umami/i,
  /sentry/i,
  /datadog/i,
  /facebook-pixel|fbq|meta-pixel/i,
  /clarity/i,
  /adsense|admob|doubleclick/i,
]
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
for (const dep of deps) {
  if (forbidden.some((re) => re.test(dep))) errors.push(`Dépendance de suivi interdite : ${dep}`)
}

// --- 2. Aucune ressource chargée depuis un autre site ---
const dist = join(root, 'dist')
let files = []
try {
  const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name)
      return statSync(path).isDirectory() ? walk(path) : [path]
    })
  files = walk(dist)
} catch {
  errors.push('Dossier dist/ absent : lancer « npm run build » avant ce contrôle.')
}

// Ce qui déclenche un chargement : <script src>, <link href> (styles, polices, préchargements),
// <img|source|iframe|video|audio src>, url(...) en CSS, @import, et import() distant en JS.
const loaders = [
  /<script[^>]+src=["'](https?:)?\/\/[^"']+/gi,
  /<link[^>]+href=["'](https?:)?\/\/[^"']+/gi,
  /<(img|source|iframe|video|audio|embed|object)[^>]+(src|data)=["'](https?:)?\/\/[^"']+/gi,
  /url\(\s*["']?(https?:)?\/\/[^)"']+/gi,
  /@import\s+["'](https?:)?\/\//gi,
  /import\(\s*["']https?:\/\//gi,
]
// Exceptions connues : l'espace de noms SVG (pas un chargement) et les métadonnées des logos.
const harmless = /(www\.w3\.org|c2pa\.org)/

for (const file of files) {
  if (!/\.(html|css|js|svg)$/.test(file)) continue
  const text = readFileSync(file, 'utf8')
  for (const re of loaders) {
    for (const match of text.matchAll(re)) {
      if (harmless.test(match[0])) continue
      errors.push(`${relative(root, file)} charge une ressource externe : ${match[0].slice(0, 120)}`)
    }
  }
}

if (errors.length) {
  console.error('Contrôle « aucun traceur » : échec\n')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`Contrôle « aucun traceur » : OK (${deps.length} dépendances, ${files.length} fichiers compilés).`)
