import { OpenBook } from 'iconoir-react'
import { Reveal } from '../components/Reveal.tsx'
import { featuredVerse } from '../content/bibleFacts.ts'
import styles from './sections.module.css'

/* ---------- La Parole (grande citation) ---------- */

export function Word() {
  // « Ta parole est une lampe à mes pieds, » puis « Et une lumière sur mon sentier. » mis en avant.
  const cut = featuredVerse.text.indexOf(' Et ')
  const first = cut > 0 ? featuredVerse.text.slice(0, cut + 1) : featuredVerse.text
  const second = cut > 0 ? featuredVerse.text.slice(cut + 1) : ''
  return (
    <section className={styles.section} aria-labelledby="parole-titre">
      <div className={`container ${styles.word}`}>
        <Reveal>
          <p className="eyebrow">Liloba, « la parole » en lingala</p>
          <h2 id="parole-titre" className="visually-hidden">
            La Parole
          </h2>
        </Reveal>
        <Reveal as="figure" delay={100} className={styles.quote}>
          <blockquote>
            <p>
              {first}
              {second && <span>{second}</span>}
            </p>
          </blockquote>
          <figcaption>
            <span className={styles.quoteMark} aria-hidden>
              <OpenBook />
            </span>
            <span>
              <strong>{featuredVerse.reference}</strong>
              <br />
              Louis Segond 1910
            </span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
