import { Facebook, Instagram, Linkedin, Whatsapp } from 'iconoir-react'
import type { ReactNode } from 'react'
import { socials, type SocialId } from '../site.ts'
import styles from './SocialLinks.module.css'

const icons: Record<SocialId, ReactNode> = {
  whatsapp: <Whatsapp aria-hidden />,
  facebook: <Facebook aria-hidden />,
  instagram: <Instagram aria-hidden />,
  linkedin: <Linkedin aria-hidden />,
}

/** Icônes des réseaux de Liloba. Liens simples : aucun widget ni script des réseaux n'est chargé. */
export function SocialLinks({ tone = 'dark' }: { tone?: 'dark' | 'light' | 'onGreen' }) {
  return (
    <ul className={`${styles.list} ${styles[tone]}`}>
      {socials.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Liloba sur ${s.label}`}
            title={s.label}
          >
            {icons[s.id]}
          </a>
        </li>
      ))}
    </ul>
  )
}
