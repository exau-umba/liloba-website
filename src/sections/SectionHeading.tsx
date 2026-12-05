import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal.tsx'
import styles from './sections.module.css'

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  align?: 'center' | 'left'
}) {
  return (
    <Reveal className={`${styles.heading} ${align === 'left' ? styles.headingLeft : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className={styles.lead}>{children}</p>}
    </Reveal>
  )
}
