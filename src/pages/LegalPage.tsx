import Markdown from 'react-markdown'
import { usePageTitle } from '../components/usePageTitle.ts'
import styles from './LegalPage.module.css'

type Props = {
  /** Texte en Markdown, copié de docs/play-store/ (même texte que la fiche du store). */
  markdown: string
  title: string
  /** Précision propre au site, affichée sous le texte. */
  siteNote?: string
}

export function LegalPage({ markdown, title, siteNote }: Props) {
  usePageTitle(title)

  // Le titre « # … » du fichier devient l'en-tête vert de la page.
  const [, heading = title, body = markdown] = markdown.match(/^#\s+(.+?)\r?\n([\s\S]*)$/) ?? []

  return (
    <article>
      <header className={`brand-bg ${styles.banner}`}>
        <div className="container">
          <p className="eyebrow-pill">Informations</p>
          <h1>{heading}</h1>
        </div>
      </header>
      <div className={`container ${styles.body}`}>
        <div className={styles.prose}>
          <Markdown>{body}</Markdown>
          {siteNote && <p className={styles.note}>{siteNote}</p>}
        </div>
      </div>
    </article>
  )
}
