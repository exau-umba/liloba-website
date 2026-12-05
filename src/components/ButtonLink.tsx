import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './ButtonLink.module.css'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost-light' | 'light'
  size?: 'md' | 'lg'
  icon?: ReactNode
}

/** Bouton en pilule (charte : corail, texte blanc, survol #C9442A). Lien interne ou externe. */
export function ButtonLink({ href, children, variant = 'primary', size = 'md', icon }: Props) {
  const className = [styles.button, styles[variant], styles[size]].join(' ')
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  )
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {content}
      </Link>
    )
  }
  const external = href.startsWith('http')
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  )
}
