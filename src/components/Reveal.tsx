import type { CSSProperties, ElementType, ReactNode } from 'react'
import styles from './Reveal.module.css'

type Props = {
  children: ReactNode
  as?: ElementType
  /** Décalage en millisecondes (converti en avance de défilement), pour faire apparaître une liste en cascade. */
  delay?: number
  effect?: 'up' | 'fade' | 'zoom'
  className?: string
}

/**
 * Fait apparaître son contenu en douceur quand il arrive à l'écran.
 * CSS seul (animation liée au défilement) : sans prise en charge, ou si prefers-reduced-motion,
 * le contenu est simplement visible. Rien ne reste jamais caché.
 */
export function Reveal({ children, as: Tag = 'div', delay = 0, effect = 'up', className = '' }: Props) {
  const style = delay ? ({ '--reveal-start': `${5 + delay / 20}%` } as CSSProperties) : undefined
  return (
    <Tag style={style} className={`${styles.reveal} ${styles[effect]} ${className}`}>
      {children}
    </Tag>
  )
}
