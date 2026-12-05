import { ArrowRight } from 'iconoir-react'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { site } from '../site.ts'
import styles from './sections.module.css'

/* ---------- Appel final ---------- */

export function FinalCta() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Reveal effect="zoom" className={`brand-bg ${styles.cta}`}>
          <h2>Prêt à retrouver tes versets&nbsp;?</h2>
          <p>Rejoins les testeurs : essaie l’appli avant tout le monde et dis-nous ce qui marche et ce qui coince.</p>
          <div className={styles.ctaActions}>
            <ButtonLink href={site.testerFormUrl} size="lg" icon={<ArrowRight aria-hidden />}>
              Devenir testeur
            </ButtonLink>
            <ButtonLink href={`mailto:${site.contactEmail}`} size="lg" variant="ghost-light">
              Nous écrire
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
