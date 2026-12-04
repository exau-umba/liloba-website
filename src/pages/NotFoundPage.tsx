import { ButtonLink } from '../components/ButtonLink.tsx'

export function NotFoundPage() {
  return (
    <section className="container" style={{ paddingBlock: '120px', textAlign: 'center' }}>
      <p style={{ color: 'var(--coral-text)', fontWeight: 600 }}>Page introuvable</p>
      <h1 style={{ marginTop: 12, fontSize: 'clamp(1.8rem, 1.2rem + 2.4vw, 2.6rem)' }}>
        Ce verset-là, on ne l’a pas trouvé.
      </h1>
      <p style={{ marginTop: 14, color: 'var(--text-muted)' }}>
        La page que tu cherches n’existe pas ou a changé d’adresse.
      </p>
      <div style={{ marginTop: 32 }}>
        <ButtonLink href="/">Retour à l’accueil</ButtonLink>
      </div>
    </section>
  )
}
