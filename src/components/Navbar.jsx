import { Link, useLocation } from 'react-router-dom'
import avatarPhoto from '../assets/slika-matura.jpg'
import { ThemeToggle } from './ThemeToggle.jsx'
import styles from '../styles/portfolio.module.css'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar({ theme, onToggleTheme }) {
  const location = useLocation()

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <Link className={styles.brand} to="/" aria-label="Go to home page">
          <img
            className={styles.brandAvatar}
            src={avatarPhoto}
            alt=""
            aria-hidden="true"
          />
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className={styles.navActions}>
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}

