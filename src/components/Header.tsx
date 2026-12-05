import { Menu, Xmark } from 'iconoir-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/brand/logo-horizontal.svg'
import { routes, site } from '../site.ts'
import { ButtonLink } from './ButtonLink.tsx'
import styles from './Header.module.css'

const navItems = [
  { href: routes.features, label: 'Fonctionnalités' },
  { href: routes.about, label: 'À propos' },
  { href: routes.faq, label: 'Questions' },
  { href: routes.contact, label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const [lastLocation, setLastLocation] = useState(location)

  // Ferme le menu mobile à chaque navigation (ajusté pendant le rendu, sans effet).
  if (location !== lastLocation) {
    setLastLocation(location)
    setOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.bar}>
          <Link to="/" className={styles.brand} aria-label="Liloba, accueil">
            <img src={logo} alt="" width={541} height={256} />
          </Link>

          <nav aria-label="Navigation principale" className={`${styles.nav} ${open ? styles.open : ''}`} id="menu">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} className={({ isActive }) => (isActive ? styles.active : undefined)}>
                    {item.label}
                  </NavLink>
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
      </div>
    </header>
  )
}
