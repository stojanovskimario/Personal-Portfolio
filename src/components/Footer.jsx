import { Link } from 'react-router-dom'
import styles from '../styles/portfolio.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <p>© {year} Your Name. Built with React, Vite, and Framer Motion.</p>
      <div className={styles.footerLinks}>
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  )
}


