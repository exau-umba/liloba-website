import { Gift, Lock, OpenBook, UserCircle } from 'iconoir-react'
import { PageHero } from '../components/PageHero.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { Word } from '../sections/about.tsx'
import { FinalCta } from '../sections/FinalCta.tsx'
import { SectionHeading } from '../sections/SectionHeading.tsx'
import sections from '../sections/sections.module.css'
import { site } from '../site.ts'
import styles from './AboutPage.module.css'

const values = [
  {
    icon: <OpenBook aria-hidden />,
    title: 'Fidèle au texte',
    text: 'La Bible Louis Segond 1910, sans un mot changé. Aucune IA ne génère de texte : tu ne lis que la Bible.',
  },
  {
    icon: <Gift aria-hidden />,
    title: 'Accessible à tous',
    text: 'Gratuite, légère, et elle marche sans Internet, même sur un petit téléphone. Sur Android et sur iPhone.',
  },
  {
    icon: <Lock aria-hidden />,
    title: 'Respect de ta vie privée',
    text: 'Tes recherches et tes favoris restent sur ton téléphone. Aucune donnée n’est vendue.',
  },
  {
    icon: <UserCircle aria-hidden />,
    title: 'Relue par des humains',
    text: 'La recherche par idée passe par des thèmes reliés à des versets, chacun relu par une personne avant d’entrer dans l’appli.',
  },
]

const steps = [
  { when: 'Aujourd’hui', text: 'Test fermé sur Android avec nos premiers testeurs.' },
  { when: 'Bientôt', text: 'Publication sur le Play Store, puis arrivée sur iPhone.' },
  {
    when: 'Prochaine version',
    text: 'La Bible en lingala, et des statistiques facultatives, seulement avec ton accord.',
  },
  { when: 'Plus tard', text: 'Des mises à jour de contenu à télécharger, et un pack pour les églises.' },
]

const funding = [
  'Subventions de programmes d’innovation',
  'Dons facultatifs de celles et ceux qui veulent soutenir',
  'Églises partenaires',
  'Sponsoring éthique, sans aucune influence sur les résultats',
]

export function AboutPage() {
  usePageTitle('À propos')
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Retrouver la <span className="highlight">Parole</span>, simplement
          </>
        }
      >
        Liloba veut dire « la parole » en lingala. C’est une appli Bible gratuite qui marche sans Internet, pour
        retrouver un verset même quand on ne s’en souvient qu’à moitié.
      </PageHero>

      <section className={sections.section}>
        <div className={`container ${styles.story}`}>
          <Reveal>
            <p className="eyebrow">Pourquoi ce projet</p>
            <h2>On se souvient d’un verset… à peu près.</h2>
          </Reveal>
          <Reveal delay={100} className={styles.storyText}>
            <p>
              « L’amour est patient », « ne crains point »… On garde souvent une phrase en tête, sans le texte exact ni
              la référence. Les moteurs de recherche et les IA demandent une connexion et de la data, et une IA peut
              même inventer un verset qui n’existe pas.
            </p>
            <p>
              Liloba fait une seule chose, et la fait bien : retrouver le vrai verset à partir de ce dont tu te
              souviens, en un instant, directement sur ton téléphone.
            </p>
            <p className={styles.origin}>
              Née en RDC, développée par {site.developer}, pour tous ceux qui cherchent la Parole, où qu’ils soient.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${sections.section} ${sections.soft}`}>
        <div className="container">
          <SectionHeading eyebrow="Nos valeurs" title="Ce à quoi nous tenons" />
          <ul className={styles.values}>
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className={styles.value}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Word />

      <section className={`${sections.section} ${sections.soft}`}>
        <div className={`container ${styles.twoCols}`}>
          <div>
            <SectionHeading eyebrow="Les étapes" title="Où en est Liloba ?" align="left" />
            <ol className={styles.timeline}>
              {steps.map((s, i) => (
                <Reveal as="li" key={s.when} delay={i * 80}>
                  <span className={styles.when}>{s.when}</span>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className={styles.fundingCard}>
            <p className="eyebrow">Comment Liloba vit</p>
            <h2>Gratuite, et elle le restera</h2>
            <p>Lire et chercher ne coûtera jamais rien. Le projet compte sur :</p>
            <ul>
              {funding.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className={styles.fundingNote}>Pas de publicité intrusive, aucune donnée vendue.</p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
