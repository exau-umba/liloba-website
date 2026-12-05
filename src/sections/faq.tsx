import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal.tsx'
import { routes, site } from '../site.ts'
import { SectionHeading } from './SectionHeading.tsx'
import styles from './sections.module.css'

/* ---------- Questions ---------- */

const questions: { q: string; a: ReactNode }[] = [
  {
    q: 'Liloba est-elle vraiment gratuite ?',
    a: 'Oui. Liloba est financée par des subventions et des dons facultatifs. Il n’y a pas de publicité intrusive et aucune donnée n’est vendue.',
  },
  {
    q: 'Faut-il une connexion Internet ?',
    a: 'Non. Toute la Bible et la recherche sont dans l’appli. Il faut seulement Internet pour l’installer et la mettre à jour depuis le store.',
  },
  {
    q: 'Quelle traduction de la Bible ?',
    a: 'La Louis Segond 1910, affichée telle quelle, sans aucun verset modifié. Le lingala est prévu dans une prochaine version.',
  },
  {
    q: 'Comment marche la recherche par idée ?',
    a: 'Des thèmes (la peur, le pardon, la paix…) sont reliés à des versets, et chaque thème est relu par une personne avant d’entrer dans l’appli. Il n’y a pas d’IA qui génère du texte : tu ne lis que la Bible.',
  },
  {
    q: 'Mes recherches sont-elles envoyées quelque part ?',
    a: (
      <>
        Non. Tes recherches, tes favoris et tes réglages restent sur ton téléphone. Les détails sont dans la{' '}
        <Link to={routes.privacy}>politique de confidentialité</Link>.
      </>
    ),
  },
  {
    q: 'Sur quels téléphones marche Liloba ?',
    a: 'Sur Android et sur iPhone, y compris les téléphones d’entrée de gamme. La version Android est en test ; la version iPhone arrive bientôt.',
  },
  {
    q: 'Comment devenir testeur ?',
    a: (
      <>
        Inscris-toi par{' '}
        <a href={site.testerFormUrl} target="_blank" rel="noopener noreferrer">
          le formulaire
        </a>
        . Tu reçois ensuite le lien pour installer l’appli de test depuis le Play Store.
      </>
    ),
  },
]

export function Faq() {
  return (
    <section id="questions" className={`${styles.section} ${styles.soft}`}>
      <div className={`container ${styles.faqLayout}`}>
        <SectionHeading eyebrow="Questions fréquentes" title="Tu te demandes peut-être…" align="left">
          Une autre question ? <Link to={routes.contact}>Écris-nous</Link>, on te répond.
        </SectionHeading>
        <Reveal className={styles.faq}>
          {questions.map((item) => (
            <details key={item.q} className={styles.faqItem}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
