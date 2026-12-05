import type { ReactNode } from 'react'
import styles from './PageHero.module.css'

type Props = {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}

/** En-tête des pages intérieures : dégradé de marque, loupe en filigrane, titre et chapeau. */
export function PageHero({ eyebrow, title, children }: Props) {
  return (
    <header className={`brand-bg ${styles.hero}`}>
      <div className="container">
        <p className={`eyebrow-pill ${styles.intro}`}>{eyebrow}</p>
        <h1 className={styles.intro} style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        {children && (
          <p className={`${styles.lead} ${styles.intro}`} style={{ animationDelay: '160ms' }}>
            {children}
          </p>
        )}
      </div>
    </header>
  )
}
