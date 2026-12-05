import { PageHero } from '../components/PageHero.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { Faq } from '../sections/faq.tsx'
import { FinalCta } from '../sections/FinalCta.tsx'

export function FaqPage() {
  usePageTitle('Questions fréquentes')
  return (
    <>
      <PageHero
        eyebrow="Questions fréquentes"
        title={
          <>
            Tes questions, <span className="highlight">nos réponses</span>
          </>
        }
      >
        Gratuité, connexion, traduction, vie privée : tout ce qu’on nous demande le plus souvent.
      </PageHero>
      <Faq />
      <FinalCta />
    </>
  )
}
