import { ArrowUp } from 'lucide-react'
import styles from '../styles/portfolio.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Mario Stojanovski</p>
      <a className={styles.textLink} href="#main">Back to top <ArrowUp /></a>
    </footer>
  )
}
