import { Mail } from 'iconoir-react'
import { Link } from 'react-router-dom'
import logo from '../assets/brand/logo-horizontal-blanc.svg'
import { routes, site } from '../site.ts'
import { SocialLinks } from './SocialLinks.tsx'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <img src={logo} alt="Liloba" width={541} height={256} className={styles.logo} />
          <p>
            L’appli Bible gratuite qui marche sans Internet. Tape quelques mots, retrouve le verset, dans le vrai texte
            Louis Segond 1910.
          </p>
          <p className={styles.origin}>Née en RDC, pour tous ceux qui cherchent la Parole.</p>
        </div>

        <nav aria-label="Liens du pied de page" className={styles.col}>
          <h2>Liloba</h2>
          <ul>
            <li>
              <Link to="/#comment-ca-marche">Comment ça marche</Link>
            </li>
            <li>
              <Link to="/#fonctionnalites">Fonctionnalités</Link>
            </li>
            <li>
              <Link to="/#questions">Questions fréquentes</Link>
            </li>
            <li>
              <a href={site.testerFormUrl} target="_blank" rel="noopener noreferrer">
                Devenir testeur
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Informations légales" className={styles.col}>
          <h2>Informations</h2>
          <ul>
            <li>
              <Link to={routes.privacy}>Politique de confidentialité</Link>
            </li>
            <li>
              <Link to={routes.terms}>Conditions d’utilisation</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.col}>
          <h2>Contact</h2>
          <a className={styles.mail} href={`mailto:${site.contactEmail}`}>
            <Mail aria-hidden />
            {site.contactEmail}
          </a>
          <h2 className={styles.followTitle}>Suivre Liloba</h2>
          <SocialLinks />
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} Liloba · Développé par {site.developer}
        </p>
        <p>Texte biblique : Louis Segond 1910 (domaine public)</p>
      </div>
    </footer>
  )
}
