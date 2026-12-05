import { usePageTitle } from '../components/usePageTitle.ts'
import { Features } from '../sections/features.tsx'
import { FinalCta } from '../sections/FinalCta.tsx'
import { Books, Hero, HowItWorks, Why } from '../sections/home.tsx'

/** Accueil : l'essentiel, pour lire vite. Le détail est sur les autres pages. */
export function HomePage() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Books />
      <HowItWorks />
      <Features limit={2} />
      <Why />
      <FinalCta />
    </>
  )
}
