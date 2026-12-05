import { ArrowRight, Check, OpenBook, Search, ShieldCheck, WifiOff } from 'iconoir-react'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { CountUp } from '../components/CountUp.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SearchDemo } from '../components/SearchDemo.tsx'
import { bookCount, bookNames, verseCount } from '../content/bibleFacts.ts'
import { routes, site } from '../site.ts'
import { SectionHeading } from './SectionHeading.tsx'
import styles from './sections.module.css'

/* ---------- Haut de page ---------- */

export function Hero() {
  return (
    <section className={`brand-bg ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.intro}>
          <p className={styles.pill}>
            <span className={styles.pillDot} aria-hidden />
            Appli Bible gratuite · marche sans Internet
          </p>
        </div>
        <div className={styles.intro} style={{ animationDelay: '80ms' }}>
          <h1 id="hero-title">
            Tu te souviens d’une phrase,
            <br className="br-wide" /> mais pas du{' '}
            <span className="nowrap">
              <span className="highlight">verset</span>&nbsp;?
            </span>
          </h1>
        </div>
        <div className={styles.intro} style={{ animationDelay: '160ms' }}>
          <p className={styles.heroLead}>
            Tape quelques mots, une idée ou une référence. Liloba retrouve le verset en un instant, même sans connexion,
            et n’affiche que le vrai texte biblique.
          </p>
        </div>
        <div className={`${styles.intro} ${styles.heroActions}`} style={{ animationDelay: '240ms' }}>
          <ButtonLink href={site.testerFormUrl} size="lg" icon={<ArrowRight aria-hidden />}>
            Devenir testeur
          </ButtonLink>
          <ButtonLink href={routes.features} size="lg" variant="ghost-light">
            Découvrir l’appli
          </ButtonLink>
        </div>
        <div className={styles.intro} style={{ animationDelay: '320ms' }}>
          <ul className={styles.facts}>
            <li>
              <Check aria-hidden /> Sans Internet
            </li>
            <li>
              <Check aria-hidden /> Gratuite
            </li>
            <li>
              <Check aria-hidden /> Louis Segond 1910
            </li>
            <li>
              <Check aria-hidden /> Android et iPhone
            </li>
          </ul>
        </div>

        <div className={`${styles.intro} ${styles.introZoom} ${styles.stage}`} style={{ animationDelay: '200ms' }}>
          <div className={styles.stageDemo}>
            <SearchDemo />
          </div>
          <figure className={styles.stagePhone}>
            <div className={styles.phoneFrame}>
              <img
                src="/images/capture-01.webp"
                alt="Écran d’accueil de Liloba avec la barre de recherche"
                width={540}
                height={1081}
                fetchPriority="high"
              />
            </div>
          </figure>
        </div>
        <p className={styles.availability}>Android : test en cours · iPhone : bientôt</p>
      </div>
    </section>
  )
}

/* ---------- Bandeau des livres ---------- */

export function Books() {
  const half = Math.ceil(bookNames.length / 2)
  const rows = [bookNames.slice(0, half), bookNames.slice(half)]
  return (
    <section className={styles.books} aria-labelledby="livres-titre">
      <Reveal className="container">
        <h2 id="livres-titre" className={styles.booksTitle}>
          Les <span className="highlight">{bookCount} livres</span> de la Bible,
          <br className="br-wide" /> dans le vrai texte Louis Segond 1910.
        </h2>
      </Reveal>
      <div className={styles.marquee} aria-hidden>
        {rows.map((row, i) => (
          <div key={i} className={`${styles.marqueeTrack} ${i === 1 ? styles.reverse : ''}`}>
            {[...row, ...row].map((name, j) => (
              <span key={j} className={styles.book}>
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Pourquoi Liloba : bande sombre de chiffres ---------- */

const stats = [
  { value: bookCount, unit: 'livres', text: 'Ancien et Nouveau Testament, au complet.' },
  { value: verseCount, unit: 'versets', text: 'Le texte Louis Segond 1910, sans un mot changé.' },
  { value: 4, unit: 'façons de chercher', text: 'Phrase, mots-clés, idée ou référence.' },
  { value: 0, unit: 'connexion', text: 'Toute la Bible est dans l’appli : pas de data dépensée.' },
  { value: 0, unit: 'donnée collectée', text: 'Tes recherches et tes favoris restent chez toi.' },
  { value: 0, unit: 'abonnement', text: 'Lire et chercher, c’est gratuit, pour tout le monde.' },
]

const commitments = [
  'Gratuite pour tous, financée par des subventions et des dons facultatifs',
  'Aucune donnée vendue, aucun sponsor ne touche aux résultats',
  'Pas de publicité intrusive',
  'Recherche par idée relue par des humains',
]

export function Why() {
  return (
    <section id="engagements" className={`brand-bg ${styles.why}`}>
      <div className={`container ${styles.whyInner}`}>
        <Reveal className={styles.whyText}>
          <p className="eyebrow-pill">Pourquoi Liloba ?</p>
          <h2>
            La Parole, <span className="highlight">partout</span> avec toi.
          </h2>
          <p>
            La data coûte cher et la connexion lâche souvent. Liloba est pensée pour ça : légère, rapide, même sur un
            petit téléphone, et fidèle au texte.
          </p>
          <ul className={styles.commitments}>
            {commitments.map((c) => (
              <li key={c}>
                <ShieldCheck aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <ul className={styles.stats}>
          {stats.map((s, i) => (
            <Reveal as="li" key={s.unit} delay={i * 70} className={styles.stat}>
              <p className={styles.statValue}>
                {s.value === 0 ? '0' : <CountUp value={s.value} />}
                <span>{s.unit}</span>
              </p>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Comment ça marche ---------- */

const steps = [
  {
    icon: <Search aria-hidden />,
    title: 'Tape ce dont tu te souviens',
    text: 'Une phrase à moitié retenue, quelques mots, une idée ou une référence.',
  },
  {
    icon: <WifiOff aria-hidden />,
    title: 'Liloba retrouve le verset',
    text: 'La recherche se fait sur ton téléphone, en un instant, même en mode avion.',
  },
  {
    icon: <OpenBook aria-hidden />,
    title: 'Lis, garde, partage',
    text: 'Ouvre le chapitre, mets le verset en favori ou partage-le en image.',
  },
]

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className={styles.section}>
      <div className="container">
        <SectionHeading eyebrow="Comment ça marche" title="Comment ça marche ?" align="left">
          Trois gestes entre ton souvenir et le verset. Pas besoin de connaître la référence.
        </SectionHeading>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.stepIcon}>{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
