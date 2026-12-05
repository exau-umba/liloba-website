import { Menu, Xmark } from 'iconoir-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/brand/logo-horizontal-blanc.svg'
import { site } from '../site.ts'
import { ButtonLink } from './ButtonLink.tsx'
import styles from './Header.module.css'

const navItems = [
  { href: '/#fonctionnalites', label: 'Fonctionnalités' },
  { href: '/#engagements', label: 'Pourquoi Liloba' },
  { href: '/#comment-ca-marche', label: 'Comment ça marche' },
  { href: '/#questions', label: 'Questions' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const [lastLocation, setLastLocation] = useState(location)

  // Ferme le menu mobile à chaque navigation (ajusté pendant le rendu, sans effet).
  if (location !== lastLocation) {
    setLastLocation(location)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label="Liloba, accueil">
          <img src={logo} alt="" width={541} height={256} />
        </Link>

        <nav aria-label="Navigation principale" className={`${styles.nav} ${open ? styles.open : ''}`} id="menu">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <div className={styles.navCta}>
            <ButtonLink href={site.testerFormUrl}>Devenir testeur</ButtonLink>
          </div>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Xmark aria-hidden /> : <Menu aria-hidden />}
          <span className="visually-hidden">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
        </button>
      </div>
    </header>
  )
}
