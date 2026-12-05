import { ArrowRight, CheckCircle, Mail, Whatsapp } from 'iconoir-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/ButtonLink.tsx'
import { PageHero } from '../components/PageHero.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SocialLinks } from '../components/SocialLinks.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { contactLimits, contactTopics as topics, type ContactTopic } from '../content/contactTopics.ts'
import sections from '../sections/sections.module.css'
import { routes, site, socials } from '../site.ts'
import styles from './ContactPage.module.css'

const whatsapp = socials.find((s) => s.id === 'whatsapp')

/** Secours si l'envoi échoue : la messagerie de la personne s'ouvre avec le message prêt. */
function mailtoLink(topic: ContactTopic, name: string, message: string) {
  const subject = `[Liloba] ${topic.label}${name ? ` · ${name}` : ''}`
  const body = `${message}\n\n${name ? `— ${name}` : ''}`.trim()
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactPage() {
  usePageTitle('Contact')
  const [topicId, setTopicId] = useState<string>('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  // Moment d'ouverture de la page : un envoi trop rapide trahit un robot.
  const [openedAt] = useState(() => performance.now())
  const statusRef = useRef<HTMLDivElement>(null)
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()
  const topic = topics.find((t) => t.id === topicId)
  const canSend = Boolean(topic && email.trim() && message.trim().length >= contactLimits.messageMin)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!topic || !canSend || status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.id,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          elapsed: Math.round(event.timeStamp - openedAt),
        }),
      })
      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null
      setStatus(response.ok && result?.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
    statusRef.current?.focus()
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
            {status === 'sent' ? (
              <div className={styles.sent} ref={statusRef} tabIndex={-1} role="status">
                <CheckCircle aria-hidden />
                <h2>Merci, ton message est bien parti&nbsp;!</h2>
                <p>
                  On te répond à <strong>{email.trim()}</strong>. Pense à regarder aussi dans les courriers
                  indésirables.
                </p>
                <button
                  type="button"
                  className={styles.again}
                  onClick={() => {
                    setMessage('')
                    setStatus('idle')
                  }}
                >
                  Écrire un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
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
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label htmlFor={nameId}>
                          Ton prénom <span className={styles.optional}>(facultatif)</span>
                        </label>
                        <input
                          id={nameId}
                          type="text"
                          autoComplete="given-name"
                          maxLength={contactLimits.name}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex. : Grâce"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor={emailId}>
                          Ton e-mail <span aria-hidden>*</span>
                        </label>
                        <input
                          id={emailId}
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={contactLimits.email}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Pour pouvoir te répondre"
                        />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor={messageId}>
                        Ton message <span aria-hidden>*</span>
                      </label>
                      <textarea
                        id={messageId}
                        rows={6}
                        required
                        minLength={contactLimits.messageMin}
                        maxLength={contactLimits.messageMax}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={topic ? topic.hint : 'Choisis d’abord une rubrique, puis écris ton message.'}
                      />
                    </div>

                    {/* Piège à robots : invisible pour les personnes, à laisser vide. */}
                    <div className={styles.trap} aria-hidden>
                      <label>
                        Site web
                        <input
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </label>
                    </div>

                    <button type="submit" className={styles.submit} disabled={!canSend || status === 'sending'}>
                      {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'} <ArrowRight aria-hidden />
                    </button>

                    <div ref={statusRef} tabIndex={-1} role="status" className={styles.statusBox}>
                      {status === 'error' && topic && (
                        <p className={styles.error}>
                          L’envoi n’a pas marché. Réessaie dans un moment, ou{' '}
                          <a href={mailtoLink(topic, name.trim(), message.trim())}>envoie-le depuis ta messagerie</a> (à{' '}
                          {site.contactEmail}).
                        </p>
                      )}
                    </div>
                    <p className={styles.privacy}>
                      Ton message nous arrive par e-mail pour qu’on puisse te répondre. Le site ne le garde pas et ne
                      s’en sert pour rien d’autre. <Link to={routes.privacy}>En savoir plus</Link>
                    </p>
                  </>
                )}
              </form>
            )}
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
