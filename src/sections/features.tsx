import { ArrowRight, Heart, LightBulbOn, OpenBook, Search, ShareAndroid } from 'iconoir-react'
import type { ReactNode } from 'react'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { readerPassage } from '../content/bibleFacts.ts'
import { demoVerses } from '../content/demoVerses.ts'
import { routes, site } from '../site.ts'
import { SectionHeading } from './SectionHeading.tsx'
import styles from './sections.module.css'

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

/** Les fonctionnalités en rangées. Sur l'accueil, on n'en montre que quelques-unes avec un lien vers la page. */
export function Features({ limit, heading = true }: { limit?: number; heading?: boolean }) {
  const rows = limit ? featureRows.slice(0, limit) : featureRows
  return (
    <section id="fonctionnalites" className={styles.section}>
      <div className="container">
        {heading && (
          <SectionHeading eyebrow="Fonctionnalités" title="Simple. Léger. Fidèle.">
            Quatre façons de chercher, un seul résultat : le vrai verset.
          </SectionHeading>
        )}
        <div className={styles.rows}>
          {rows.map((row) => (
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
              <div className={`brand-bg ${styles.rowVisual}`} aria-hidden>
                {row.visual}
              </div>
            </Reveal>
          ))}
        </div>
        {limit && (
          <Reveal className={styles.moreLink}>
            <ButtonLink href={routes.features} variant="secondary" icon={<ArrowRight aria-hidden />}>
              Voir toutes les fonctionnalités
            </ButtonLink>
          </Reveal>
        )}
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

export function Screens() {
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
                  <img src={s.src} alt={s.alt} width={540} height={1081} loading="lazy" decoding="async" />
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
