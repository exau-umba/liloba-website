import { PageHero } from '../components/PageHero.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { Features, Screens } from '../sections/features.tsx'
import { FinalCta } from '../sections/FinalCta.tsx'

export function FeaturesPage() {
  usePageTitle('Fonctionnalités')
  return (
    <>
      <PageHero
        eyebrow="Fonctionnalités"
        title={
          <>
            Tout pour retrouver <span className="highlight">le verset</span>
          </>
        }
      >
        Une phrase, une idée, une référence : quatre façons de chercher, et toujours le vrai texte Louis Segond 1910.
      </PageHero>
      <Features heading={false} />
      <Screens />
      <FinalCta />
    </>
  )
}
