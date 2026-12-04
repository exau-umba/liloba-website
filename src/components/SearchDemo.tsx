import { Search } from 'iconoir-react'
import { useEffect, useState } from 'react'
import { demoVerses } from '../content/demoVerses.ts'
import styles from './SearchDemo.module.css'

const TYPE_MS = 55
const HOLD_MS = 4200

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Démo de recherche : la requête s'écrit dans la barre, puis la carte du verset apparaît.
 * Les versets viennent de bible-fr.db (texte exact). Les pastilles permettent de choisir un exemple.
 */
export function SearchDemo() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? demoVerses[0].query.length : 0))
  const [auto, setAuto] = useState(() => !prefersReducedMotion())

  const demo = demoVerses[index]
  const done = typed >= demo.query.length

  useEffect(() => {
    if (!auto) return
    const timer = done
      ? window.setTimeout(() => {
          setIndex((i) => (i + 1) % demoVerses.length)
          setTyped(0)
        }, HOLD_MS)
      : window.setTimeout(() => setTyped((n) => n + 1), TYPE_MS)
    return () => window.clearTimeout(timer)
  }, [auto, done, typed])

  function choose(i: number) {
    setAuto(false)
    setIndex(i)
    setTyped(demoVerses[i].query.length)
  }

  return (
    <div className={styles.demo}>
      <div className={styles.bar} aria-hidden>
        <Search className={styles.icon} />
        <span className={styles.query}>
          {demo.query.slice(0, typed)}
          {!done && <span className={styles.caret} />}
        </span>
      </div>

      <div className={styles.chips} role="group" aria-label="Exemples de recherche">
        {demoVerses.map((d, i) => (
          <button
            key={d.query}
            type="button"
            className={`${styles.chip} ${i === index ? styles.active : ''}`}
            aria-pressed={i === index}
            onClick={() => choose(i)}
          >
            {d.kind}
          </button>
        ))}
      </div>

      <div className={styles.slot} aria-live="polite">
        {done && (
          <article key={demo.reference} className={styles.card}>
            <p className={styles.visuallyQuery}>Recherche : « {demo.query} »</p>
            <h3 className={styles.ref}>{demo.reference}</h3>
            <p className={styles.text}>{demo.text}</p>
            <p className={styles.translation}>Louis Segond 1910</p>
          </article>
        )}
      </div>
    </div>
  )
}
