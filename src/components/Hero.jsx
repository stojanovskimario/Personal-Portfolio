import { motion } from 'framer-motion'
import styles from '../styles/portfolio.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <motion.section
      id="home"
      className={`${styles.section} ${styles.heroSection}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ staggerChildren: 0.08 }}
    >
      <div className={styles.heroGrid}>
        <motion.div variants={fadeUp} className={styles.heroCopy}>
          <p className={styles.kicker}>Hello, I’m</p>
          <h1 className={styles.heroName}>Mario Stojanovski</h1>
          {/*<p className={styles.heroTitle}>Software Engineering Student</p>*/}
          <p className={styles.heroLead}>
            I design and build responsive web interfaces with thoughtful details,
            clean code, and a strong focus on usability. I enjoy turning ideas into
            fast, modern experiences that feel simple and polished.
          </p>

          <div className={styles.heroActions}>
            <a
              href="/CV.pdf"
              download="Mario-Stojanovski-CV.pdf"
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Download CV
            </a>
          </div>

          <div className={styles.heroStats} aria-label="Portfolio highlights">
            <div className={styles.statCard}>
              <span className={styles.statValue}>4+</span>
              <span className={styles.statLabel}>Projects built</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statValue}>Learning</span>
              <span className={styles.statLabel}>Always improving</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statValue}>Driven</span>
              <span className={styles.statLabel}>Building real projects</span>
            </div>
          </div>
        </motion.div>

        <motion.aside variants={fadeUp} className={styles.heroPhotoPanel} aria-label="Education summary">
          <div className={styles.heroCard}>
            <div className={styles.heroCardContent}>
              <span className={styles.heroCardPill}>Education</span>
              <h2 className={styles.heroCardTitle}>Software Engineering Student</h2>
              <p className={styles.heroCardText}>
                Currently building a strong foundation in programming, web development,
                and problem-solving while working on practical projects and modern UI work.
              </p>

              <ul className={styles.heroCardList}>
                <li className={styles.heroCardListItem}>
                  <span className={styles.heroCardListIcon}>1</span>
                  <span>Bachelor’s degree in progress, focused on software engineering.</span>
                </li>
                <li className={styles.heroCardListItem}>
                  <span className={styles.heroCardListIcon}>2</span>
                  <span>Experience in advanced programming and web development</span>
                </li>
                <li className={styles.heroCardListItem}>
                  <span className={styles.heroCardListIcon}>3</span>
                  <span>Interested in building clean, user-friendly applications.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.aside>
      </div>
    </motion.section>
  )
}

