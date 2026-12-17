import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle.jsx'
import { SocialLinks } from './SocialLinks.jsx'
import styles from '../styles/portfolio.module.css'

const sections = ['Home', 'Projects', 'Experience', 'About', 'Contact']

export function Navbar({ theme, onToggleTheme }) {
  const { pathname, hash } = useLocation()
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const nav = useRef(null)
  const gallery = pathname === '/projects'

  useEffect(() => {
    if (open) nav.current.querySelector('a').focus()
  }, [open])

  useEffect(() => {
    const update = () => {
      if (gallery) return setActive('Projects')
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        // Several sections can share the same scroll position on tall screens.
        const selected = sections.find(section => hash === '#' + section.toLowerCase())
        if (selected && document.getElementById(hash.slice(1))?.getBoundingClientRect().top >= 0) {
          return setActive(selected)
        }
        return setActive('Contact')
      }
      const current = sections.findLast(section =>
        document.getElementById(section.toLowerCase())?.getBoundingClientRect().top <= innerHeight * 0.36
      )
      setActive(current ?? 'Home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [gallery, hash])

  return (
    <header className={styles.navbar} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        menuButton.current.focus()
        setOpen(false)
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className={styles.navInner}>
        <Link to="/" aria-label="Mario Stojanovski, home" className={styles.brand} onClick={() => setOpen(false)}>
          MS<span>.</span>
        </Link>
        <nav ref={nav} id="navigation" className={styles.nav} data-open={open} aria-label="Main">
          {sections.map(section => (
            <Link
              key={section}
              to={section === 'Projects' && gallery ? '/projects' : '/#' + section.toLowerCase()}
              aria-current={active === section ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {section}
            </Link>
          ))}
        </nav>
        <div className={styles.navActions}>
          <SocialLinks />
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <button ref={menuButton} className={styles.menuButton} aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
