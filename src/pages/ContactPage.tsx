import { ArrowRight, Mail, Whatsapp } from 'iconoir-react'
import { useId, useState, type FormEvent } from 'react'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { PageHero } from '../components/PageHero.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SocialLinks } from '../components/SocialLinks.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import sections from '../sections/sections.module.css'
import { site, socials } from '../site.ts'
import styles from './ContactPage.module.css'

type Topic = { id: string; label: string; hint: string }

const topics: Topic[] = [
  { id: 'question', label: 'Poser une question', hint: 'Sur l’appli, son fonctionnement, ta version…' },
  { id: 'suggestion', label: 'Faire une suggestion', hint: 'Une idée, un thème, un verset qui manque.' },
  { id: 'probleme', label: 'Signaler un problème', hint: 'Une recherche ratée, un bug, un affichage.' },
  { id: 'testeur', label: 'Devenir testeur', hint: 'Essayer l’appli avant tout le monde.' },
  { id: 'aider', label: 'Aider le projet', hint: 'Relecture des thèmes, lingala, développement, design.' },
  { id: 'soutenir', label: 'Soutenir Liloba', hint: 'Don, église partenaire, sponsoring éthique.' },
  { id: 'presse', label: 'Presse et partenariats', hint: 'Médias, associations, programmes.' },
  { id: 'autre', label: 'Autre chose', hint: 'Tout le reste, on lit tout.' },
]

const whatsapp = socials.find((s) => s.id === 'whatsapp')

/** Ouvre la messagerie de la personne avec le message prêt : le site n'envoie ni n'enregistre rien. */
function mailtoLink(topic: Topic, name: string, message: string) {
  const subject = `[Liloba] ${topic.label}${name ? ` · ${name}` : ''}`
  const body = `${message}\n\n${name ? `— ${name}` : ''}`.trim()
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactPage() {
  usePageTitle('Contact')
  const [topicId, setTopicId] = useState<string>('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [opened, setOpened] = useState(false)
  const nameId = useId()
  const messageId = useId()
  const topic = topics.find((t) => t.id === topicId)

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!topic || !message.trim()) return
    window.location.href = mailtoLink(topic, name.trim(), message.trim())
    setOpened(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Parlons de <span className="highlight">Liloba</span>
          </>
        }
      >
        Une question, une idée, envie d’aider ou de soutenir le projet ? Choisis une rubrique et écris-nous : on lit
        chaque message.
      </PageHero>

      <section className={sections.section}>
        <div className={`container ${styles.layout}`}>
          <Reveal className={styles.card}>
            <form onSubmit={submit} noValidate={false}>
              <fieldset className={styles.topics}>
                <legend>
                  Pourquoi nous écris-tu&nbsp;? <span aria-hidden>*</span>
                </legend>
                <div className={styles.topicGrid}>
                  {topics.map((t) => (
                    <label key={t.id} className={`${styles.topic} ${t.id === topicId ? styles.selected : ''}`}>
                      <input
                        type="radio"
                        name="rubrique"
                        value={t.id}
                        checked={t.id === topicId}
                        onChange={() => setTopicId(t.id)}
                        required
                      />
                      <span className={styles.topicLabel}>{t.label}</span>
                      <span className={styles.topicHint}>{t.hint}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {topicId === 'testeur' ? (
                <div className={styles.testerNote}>
                  <p>
                    Pour devenir testeur, le plus simple est le formulaire d’inscription : tu reçois ensuite le lien
                    pour installer l’appli de test.
                  </p>
                  <ButtonLink href={site.testerFormUrl} icon={<ArrowRight aria-hidden />}>
                    M’inscrire comme testeur
                  </ButtonLink>
                </div>
              ) : (
                <>
                  <div className={styles.field}>
                    <label htmlFor={nameId}>
                      Ton prénom <span className={styles.optional}>(facultatif)</span>
                    </label>
                    <input
                      id={nameId}
                      type="text"
                      autoComplete="given-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. : Grâce"
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor={messageId}>
                      Ton message <span aria-hidden>*</span>
                    </label>
                    <textarea
                      id={messageId}
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={topic ? topic.hint : 'Choisis d’abord une rubrique, puis écris ton message.'}
                    />
                  </div>
                  <button type="submit" className={styles.submit} disabled={!topic || !message.trim()}>
                    Écrire le message <ArrowRight aria-hidden />
                  </button>
                  <p className={styles.privacy} role="status">
                    {opened
                      ? `Ta messagerie s’est ouverte avec le message prêt : il ne reste qu’à l’envoyer. Rien ne s’ouvre ? Écris-nous à ${site.contactEmail}.`
                      : 'Le message s’ouvre dans ta propre messagerie, prêt à envoyer. Ce site n’enregistre rien.'}
                  </p>
                </>
              )}
            </form>
          </Reveal>

          <aside className={styles.aside}>
            <Reveal delay={80} className={styles.infoCard}>
              <span className={styles.infoIcon}>
                <Mail aria-hidden />
              </span>
              <h2>Par e-mail</h2>
              <p>On répond en général sous quelques jours.</p>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </Reveal>
            {whatsapp && (
              <Reveal delay={160} className={styles.infoCard}>
                <span className={styles.infoIcon}>
                  <Whatsapp aria-hidden />
                </span>
                <h2>Chaîne WhatsApp</h2>
                <p>Les nouveautés et les versions de test, directement sur ton téléphone.</p>
                <a href={whatsapp.url} target="_blank" rel="noopener noreferrer">
                  Rejoindre la chaîne
                </a>
              </Reveal>
            )}
            <Reveal delay={240} className={`brand-bg ${styles.followCard}`}>
              <h2>Suis Liloba</h2>
              <SocialLinks tone="onGreen" />
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
