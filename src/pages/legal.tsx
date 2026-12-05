// Textes légaux : même texte que la fiche des stores (copie de docs/play-store/).
import terms from '../content/conditions-d-utilisation.md?raw'
import privacy from '../content/politique-de-confidentialite.md?raw'
import { LegalPage } from './LegalPage.tsx'

export function PrivacyPage() {
  return (
    <LegalPage
      markdown={privacy}
      title="Politique de confidentialité"
      siteNote="Sur ce site : pas de cookie, pas de statistiques, pas de traceur. Seul le formulaire de contact transmet ce que tu y écris (rubrique, prénom facultatif, e-mail, message). Il nous arrive par e-mail, via le service d’envoi Resend, pour qu’on puisse te répondre ; le site ne garde rien et ne s’en sert pour rien d’autre."
    />
  )
}

export function TermsPage() {
  return <LegalPage markdown={terms} title="Conditions d’utilisation" />
}
