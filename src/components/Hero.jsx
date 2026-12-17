import { Link } from 'react-router-dom'
import { ArrowDown, Eye } from 'lucide-react'
import portrait from '../assets/slika-matura.jpg'
import styles from '../styles/portfolio.module.css'

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className={styles.hero} aria-labelledby="name">
      <div className={styles.intro}>
        <p className={styles.availability}>Available for internships</p>
        <h1 id="name">Mario<br />Stojanovski<span>.</span></h1>
        <p className={styles.lead}>
          I’m a computer science student building full-stack web applications with React and Spring Boot.
        </p>
        <div className={styles.actions}>
          <Link to="/#projects" className={styles.primary}>View projects <ArrowDown /></Link>
          <a href="/CV.pdf" target="_blank" rel="noopener noreferrer"
            aria-label="Preview CV (opens in a new tab)" className={styles.secondary}>
            Preview CV <Eye />
          </a>
        </div>
      </div>
      <div className={styles.portrait}>
        <img src={portrait} width="400" height="400" alt="Mario Stojanovski" />
      </div>
    </section>
  )
}
