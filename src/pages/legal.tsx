// Textes légaux : même texte que la fiche des stores (copie de docs/play-store/).
import terms from '../content/conditions-d-utilisation.md?raw'
import privacy from '../content/politique-de-confidentialite.md?raw'
import { LegalPage } from './LegalPage.tsx'

export function PrivacyPage() {
  return (
    <LegalPage
      markdown={privacy}
      title="Politique de confidentialité"
      siteNote="Ce site non plus ne collecte rien : pas de cookie, pas de statistiques, pas de traceur."
    />
  )
}

export function TermsPage() {
  return <LegalPage markdown={terms} title="Conditions d’utilisation" />
}
