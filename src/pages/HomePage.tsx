import {
  ArrowRight,
  Check,
  Gift,
  HalfMoon,
  Heart,
  Lock,
  OpenBook,
  Search,
  ShareAndroid,
  ShieldCheck,
  WifiOff,
} from 'iconoir-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { SearchDemo } from '../components/SearchDemo.tsx'
import { routes, site } from '../site.ts'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <Screens />
      <Commitments />
      <Faq />
      <FinalCta />
    </>
  )
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className={styles.heading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className={styles.lead}>{children}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.rings} aria-hidden />
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <p className={styles.pill}>Appli Bible gratuite · marche sans Internet</p>
          <h1 id="hero-title">
            Tu te souviens d’une phrase, <span>mais pas du verset&nbsp;?</span>
          </h1>
          <p className={styles.heroLead}>
            Tape quelques mots, une idée ou une référence. Liloba retrouve le verset en un instant, même sans connexion,
            et n’affiche que le vrai texte biblique.
          </p>
          <div className={styles.heroActions}>
            <ButtonLink href={site.testerFormUrl} size="lg" icon={<ArrowRight aria-hidden />}>
              Devenir testeur
            </ButtonLink>
            <ButtonLink href="/#comment-ca-marche" size="lg" variant="ghost-light">
              Voir comment ça marche
            </ButtonLink>
          </div>
          <ul className={styles.badges}>
            <li>
              <WifiOff aria-hidden /> Sans Internet
            </li>
            <li>
              <Gift aria-hidden /> Gratuite
            </li>
            <li>
              <OpenBook aria-hidden /> Vrai texte
            </li>
          </ul>
          <p className={styles.availability}>Android : test en cours · iPhone : bientôt</p>
        </div>
        <div className={styles.heroDemo}>
          <SearchDemo />
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    title: 'Tape ce dont tu te souviens',
    text: 'Une phrase à moitié retenue, quelques mots, une idée comme « j’ai peur de l’avenir » ou une référence comme « Jean 3 16 ».',
  },
  {
    title: 'Liloba retrouve le verset',
    text: 'La recherche se fait sur ton téléphone, en un instant, même en mode avion. Les mots trouvés sont surlignés.',
  },
  {
    title: 'Lis, garde, partage',
    text: 'Ouvre le chapitre entier, mets le verset en favori ou partage-le en image sur WhatsApp.',
  },
]

function HowItWorks() {
  return (
    <section id="comment-ca-marche" className={styles.section}>
      <div className="container">
        <SectionHeading eyebrow="Comment ça marche" title="Trois secondes entre ton souvenir et le verset">
          Pas besoin de connaître la référence ni le texte exact.
        </SectionHeading>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden>
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const features = [
  {
    icon: <Search aria-hidden />,
    title: 'Une recherche qui te comprend',
    text: 'Phrase, mots-clés, idée ou référence : Liloba cherche dans toute la Bible et classe les versets les plus proches.',
  },
  {
    icon: <WifiOff aria-hidden />,
    title: 'Marche sans Internet',
    text: 'Toute la Bible est dans l’appli. Pas de data dépensée, pas d’attente : elle marche partout, tout le temps.',
  },
  {
    icon: <OpenBook aria-hidden />,
    title: 'Le vrai texte, rien d’autre',
    text: 'La Bible Louis Segond 1910, sans aucune modification. Liloba n’invente jamais un verset.',
  },
  {
    icon: <ShareAndroid aria-hidden />,
    title: 'Partage en image',
    text: 'Une belle carte du verset, sur fond vert ou blanc, prête pour ton statut WhatsApp.',
  },
  {
    icon: <Heart aria-hidden />,
    title: 'Favoris et recherches récentes',
    text: 'Garde les versets qui te parlent. Tout reste sur ton téléphone, et tu peux tout effacer.',
  },
  {
    icon: <HalfMoon aria-hidden />,
    title: 'Confortable à lire',
    text: 'Mode clair ou sombre, texte agrandi : la lecture s’adapte à toi. Légère, même sur les petits téléphones.',
  },
]

function Features() {
  return (
    <section id="fonctionnalites" className={`${styles.section} ${styles.soft}`}>
      <div className="container">
        <SectionHeading eyebrow="Fonctionnalités" title="Tout ce qu’il faut, rien de trop">
          Une appli simple, pensée pour retrouver un verset vite et le garder près de toi.
        </SectionHeading>
        <ul className={styles.features}>
          {features.map((f) => (
            <li key={f.title} className={styles.feature}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const screens = [
  {
    src: '/images/capture-01.webp',
    title: 'Rechercher',
    alt: 'Écran d’accueil de Liloba avec la barre de recherche et des exemples',
  },
  {
    src: '/images/capture-02.webp',
    title: 'Lire le verset',
    alt: 'Verset Romains 12:10 affiché avec son thème et les actions copier, partager, taille',
  },
  {
    src: '/images/capture-03.webp',
    title: 'Partager en image',
    alt: 'Fenêtre de partage d’un verset en image, sur fond blanc',
  },
  { src: '/images/capture-04.webp', title: 'Garder ses favoris', alt: 'Liste des versets favoris' },
]

function Screens() {
  return (
    <section className={styles.section} aria-label="L’appli en images">
      <div className="container">
        <SectionHeading eyebrow="L’appli en images" title="Simple dès le premier regard" />
        <ul className={styles.screens}>
          {screens.map((s) => (
            <li key={s.src}>
              <figure className={styles.phone}>
                <div className={styles.phoneFrame}>
                  <img src={s.src} alt={s.alt} width={540} height={960} loading="lazy" decoding="async" />
                </div>
                <figcaption>{s.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const commitments = [
  { icon: <Gift aria-hidden />, title: 'Gratuite pour tous', text: 'Aucune fonction payante pour lire ou chercher.' },
  {
    icon: <Lock aria-hidden />,
    title: 'Aucune donnée vendue',
    text: 'Tes recherches et tes favoris restent sur ton téléphone.',
  },
  {
    icon: <ShieldCheck aria-hidden />,
    title: 'Pas de publicité intrusive',
    text: 'Rien ne vient couper ta lecture ni orienter les résultats.',
  },
  {
    icon: <Check aria-hidden />,
    title: 'Relue par des humains',
    text: 'La recherche par idée passe par des thèmes relus, pas par une IA qui invente.',
  },
]

function Commitments() {
  return (
    <section id="engagements" className={styles.commitments}>
      <div className={styles.rings} aria-hidden />
      <div className="container">
        <div className={`${styles.heading} ${styles.headingLight}`}>
          <p className={styles.eyebrow}>Nos engagements</p>
          <h2>
            La Parole, <span>sans conditions</span>
          </h2>
          <p className={styles.lead}>
            Liloba vit de subventions et de dons facultatifs. Aucun sponsor ne peut influencer les résultats.
          </p>
        </div>
        <ul className={styles.commitmentList}>
          {commitments.map((c) => (
            <li key={c.title}>
              <span className={styles.commitmentIcon}>{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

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

function Faq() {
  return (
    <section id="questions" className={`${styles.section} ${styles.soft}`}>
      <div className={`container ${styles.faqLayout}`}>
        <SectionHeading eyebrow="Questions fréquentes" title="Tu te demandes peut-être…">
          Une autre question ? Écris-nous à <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </SectionHeading>
        <div className={styles.faq}>
          {questions.map((item) => (
            <details key={item.q} className={styles.faqItem}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.cta}>
          <div>
            <h2>
              Aide-nous à construire <span>Liloba</span>
            </h2>
            <p>Rejoins les testeurs : essaie l’appli avant tout le monde et dis-nous ce qui marche et ce qui coince.</p>
          </div>
          <div className={styles.ctaActions}>
            <ButtonLink href={site.testerFormUrl} size="lg" icon={<ArrowRight aria-hidden />}>
              Devenir testeur
            </ButtonLink>
            <ButtonLink href={`mailto:${site.contactEmail}`} size="lg" variant="secondary">
              Nous écrire
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
