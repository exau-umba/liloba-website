import {
  ArrowRight,
  Check,
  Heart,
  LightBulbOn,
  OpenBook,
  Search,
  ShareAndroid,
  ShieldCheck,
  WifiOff,
} from 'iconoir-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { CountUp } from '../components/CountUp.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SearchDemo } from '../components/SearchDemo.tsx'
import { bookCount, bookNames, featuredVerse, readerPassage, verseCount } from '../content/bibleFacts.ts'
import { demoVerses } from '../content/demoVerses.ts'
import { routes, site } from '../site.ts'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <>
      <Hero />
      <Books />
      <Features />
      <Why />
      <HowItWorks />
      <Screens />
      <Word />
      <Faq />
      <FinalCta />
    </>
  )
}

function SectionHeading({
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

/* ---------- Haut de page ---------- */

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden />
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
          <ButtonLink href="/#fonctionnalites" size="lg" variant="ghost-light">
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
          <div className={styles.stageRings} aria-hidden />
          <div className={styles.stageDemo}>
            <SearchDemo />
          </div>
          <figure className={styles.stagePhone}>
            <div className={styles.phoneFrame}>
              <img
                src="/images/capture-01.webp"
                alt="Écran d’accueil de Liloba avec la barre de recherche"
                width={540}
                height={960}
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

function Books() {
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

/* ---------- Fonctionnalités, en rangées ---------- */

const [phraseDemo, ideaDemo, , keywordsDemo] = demoVerses

type FeatureRow = {
  icon: ReactNode
  title: string
  text: string
  example: { label: string; value: ReactNode }
  visual: ReactNode
}

const featureRows: FeatureRow[] = [
  {
    icon: <Search aria-hidden />,
    title: 'Une phrase à moitié retenue',
    text: 'Tu te souviens de quelques mots, pas du texte exact ? Liloba cherche dans les 31 170 versets, classe les plus proches et surligne les mots trouvés.',
    example: { label: 'Tu tapes', value: `« ${phraseDemo.query} »` },
    visual: <PhraseVisual />,
  },
  {
    icon: <LightBulbOn aria-hidden />,
    title: 'Une idée, un besoin',
    text: 'La peur, le pardon, la fatigue… Des thèmes relus par des personnes relient tes mots aux bons versets. Aucune IA n’invente de texte : tu ne lis que la Bible.',
    example: { label: 'Tu tapes', value: `« ${ideaDemo.query} »` },
    visual: <IdeaVisual />,
  },
  {
    icon: <OpenBook aria-hidden />,
    title: 'Une référence, directement',
    text: 'Tape « Jean 3 16 » comme tu le dirais : le chapitre s’ouvre sur le bon verset. Tu lis la suite, tu changes la taille du texte, en clair ou en sombre.',
    example: { label: 'Tu tapes', value: '« Jean 3 16 »' },
    visual: <ReaderVisual />,
  },
  {
    icon: <Heart aria-hidden />,
    title: 'Garde et partage',
    text: 'Mets en favori les versets qui te parlent et partage-les en image sur WhatsApp. Favoris et recherches restent sur ton téléphone, et tu peux tout effacer.',
    example: { label: 'Partage', value: 'en image, fond vert ou blanc' },
    visual: <ShareVisual />,
  },
]

function Features() {
  return (
    <section id="fonctionnalites" className={styles.section}>
      <div className="container">
        <SectionHeading eyebrow="Fonctionnalités" title="Simple. Léger. Fidèle.">
          Quatre façons de chercher, un seul résultat : le vrai verset.
        </SectionHeading>
        <div className={styles.rows}>
          {featureRows.map((row) => (
            <Reveal key={row.title} as="article" className={styles.row}>
              <div className={styles.rowText}>
                <h3>
                  <span className={styles.rowIcon}>{row.icon}</span>
                  {row.title}
                </h3>
                <p>{row.text}</p>
                <div className={styles.rowLinks}>
                  <ButtonLink href={site.testerFormUrl} icon={<ArrowRight aria-hidden />}>
                    Essayer l’appli
                  </ButtonLink>
                </div>
                <p className={styles.example}>
                  <span>{row.example.label}</span> {row.example.value}
                </p>
              </div>
              <div className={styles.rowVisual} aria-hidden>
                {row.visual}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MiniSearch({ query }: { query: string }) {
  return (
    <div className={styles.miniSearch}>
      <Search />
      <span>{query}</span>
    </div>
  )
}

function MiniCard({ reference, text, className = '' }: { reference: string; text: ReactNode; className?: string }) {
  return (
    <div className={`${styles.miniCard} ${className}`}>
      <p className={styles.miniRef}>{reference}</p>
      <p className={styles.miniText}>{text}</p>
      <p className={styles.miniTranslation}>Louis Segond 1910</p>
    </div>
  )
}

/** Surligne des mots dans un verset (affichage seulement : le texte reste identique). */
function highlightWords(text: string, words: string[]) {
  const pattern = new RegExp(`(${words.join('|')})`, 'gi')
  return text.split(pattern).map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : part))
}

function PhraseVisual() {
  return (
    <div className={styles.visualStack}>
      <MiniSearch query={phraseDemo.query} />
      <p className={styles.visualMeta}>Les versets les plus proches d’abord</p>
      <MiniCard reference={phraseDemo.reference} text={highlightWords(phraseDemo.text, ['patiente'])} />
    </div>
  )
}

const themeChips = ['Peur de l’avenir', 'Paix', 'Pardon', 'Fatigue', 'Solitude', 'Espérance']

function IdeaVisual() {
  return (
    <div className={styles.visualStack}>
      <MiniSearch query={ideaDemo.query} />
      <ul className={styles.themeChips}>
        {themeChips.map((t, i) => (
          <li key={t} className={i === 0 ? styles.themeActive : ''}>
            {t}
          </li>
        ))}
      </ul>
      <MiniCard reference={ideaDemo.reference} text={ideaDemo.text} />
    </div>
  )
}

function ReaderVisual() {
  return (
    <div className={styles.reader}>
      <div className={styles.readerBar}>
        <span>
          {readerPassage.book} {readerPassage.chapter}
        </span>
        <span className={styles.readerAa}>Aa</span>
      </div>
      {readerPassage.verses.map((v) => (
        <p key={v.v} className={v.v === 16 ? styles.readerFocus : ''}>
          <sup>{v.v}</sup> {v.text}
        </p>
      ))}
    </div>
  )
}

function ShareVisual() {
  const favorites = demoVerses.slice(0, 3)
  return (
    <div className={styles.shareLayout}>
      <ul className={styles.favorites}>
        {favorites.map((f) => (
          <li key={f.reference}>
            <Heart />
            {f.reference}
          </li>
        ))}
      </ul>
      <div className={styles.shareCard}>
        <p className={styles.shareText}>« {keywordsDemo.text} »</p>
        <p className={styles.shareRef}>{keywordsDemo.reference}</p>
        <span className={styles.shareButton}>
          <ShareAndroid /> WhatsApp
        </span>
      </div>
    </div>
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

function Why() {
  return (
    <section id="engagements" className={styles.why}>
      <div className={`container ${styles.whyInner}`}>
        <Reveal className={styles.whyText}>
          <p className={`eyebrow ${styles.eyebrowOnDark}`}>Pourquoi Liloba</p>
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

function HowItWorks() {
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

/* ---------- Captures ---------- */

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
    <section className={`${styles.section} ${styles.soft}`} aria-labelledby="captures-titre">
      <div className="container">
        <Reveal className={styles.heading}>
          <p className="eyebrow">L’appli en images</p>
          <h2 id="captures-titre">
            Simple dès le <span className="highlight">premier regard</span>
          </h2>
        </Reveal>
        <ul className={styles.screens}>
          {screens.map((s, i) => (
            <Reveal as="li" key={s.src} delay={i * 90}>
              <figure className={styles.screen}>
                <div className={styles.phoneFrame}>
                  <img src={s.src} alt={s.alt} width={540} height={960} loading="lazy" decoding="async" />
                </div>
                <figcaption>{s.title}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- La Parole (grande citation) ---------- */

function Word() {
  // « Ta parole est une lampe à mes pieds, » puis « Et une lumière sur mon sentier. » mis en avant.
  const cut = featuredVerse.text.indexOf(' Et ')
  const first = cut > 0 ? featuredVerse.text.slice(0, cut + 1) : featuredVerse.text
  const second = cut > 0 ? featuredVerse.text.slice(cut + 1) : ''
  return (
    <section className={styles.section} aria-labelledby="parole-titre">
      <div className={`container ${styles.word}`}>
        <Reveal>
          <p className="eyebrow">Liloba, « la parole » en lingala</p>
          <h2 id="parole-titre" className="visually-hidden">
            La Parole
          </h2>
        </Reveal>
        <Reveal as="figure" delay={100} className={styles.quote}>
          <blockquote>
            <p>
              {first}
              {second && <span>{second}</span>}
            </p>
          </blockquote>
          <figcaption>
            <span className={styles.quoteMark} aria-hidden>
              <OpenBook />
            </span>
            <span>
              <strong>{featuredVerse.reference}</strong>
              <br />
              Louis Segond 1910
            </span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}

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

function Faq() {
  return (
    <section id="questions" className={`${styles.section} ${styles.soft}`}>
      <div className={`container ${styles.faqLayout}`}>
        <SectionHeading eyebrow="Questions fréquentes" title="Tu te demandes peut-être…" align="left">
          Une autre question ? Écris-nous à <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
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

/* ---------- Appel final ---------- */

function FinalCta() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Reveal effect="zoom" className={styles.cta}>
          <div className={styles.ctaPattern} aria-hidden />
          <h2>Prêt à retrouver tes versets&nbsp;?</h2>
          <p>Rejoins les testeurs : essaie l’appli avant tout le monde et dis-nous ce qui marche et ce qui coince.</p>
          <div className={styles.ctaActions}>
            <ButtonLink href={site.testerFormUrl} size="lg" variant="light" icon={<ArrowRight aria-hidden />}>
              Devenir testeur
            </ButtonLink>
            <ButtonLink href={`mailto:${site.contactEmail}`} size="lg" variant="ghost-light">
              Nous écrire
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
