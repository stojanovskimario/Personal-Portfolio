import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Projects } from './components/Projects.jsx'
import { About } from './components/About.jsx'
import { Experience } from './components/Experience.jsx'
import styles from './styles/portfolio.module.css'

function Home() {
  return (
    <>
      <Hero />
      <Projects featured />
      <Experience />
      <About />
      <Contact />
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The theme can still be changed when browser storage is disabled.
    }
  }, [theme])

  useEffect(() => {
    document.title = pathname === '/projects'
      ? 'Projects - Mario Stojanovski'
      : 'Mario Stojanovski - Full Stack Developer'

    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key])

  return (
    <>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
