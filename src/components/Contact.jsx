import { motion } from 'framer-motion'
import styles from '../styles/portfolio.module.css'

const contactFade = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08 },
  },
}

export function Contact() {
  return (
    <motion.section
      id="contact"
      className={`${styles.section} ${styles.contactSection}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={contactFade}
    >
      <div className={styles.sectionHeader}>
        <p className={styles.kicker}>Contact</p>
        <h2 className={styles.sectionTitle}>Let’s connect</h2>
        <p className={styles.sectionLead}>
          I’m open to internships, collaborative projects, and opportunities to grow
          as a software engineer.
        </p>
      </div>

      <div className={styles.contactGrid}>
        <motion.div className={styles.contactCard} variants={contactFade}>
          <span className={styles.contactCardPill}>Open to internships</span>
          <p className={styles.sectionTitle} style={{ fontSize: '1.5rem' }}>
            Reach me directly
          </p>
          <p className={styles.sectionLead}>
            Email is the quickest way to reach me. You can also connect with me on
            GitHub and LinkedIn.
          </p>

          <ul className={styles.contactList}>
            <li>
              <a className={styles.contactLink} href="mailto:stojanovskim69@gmail.com">
                <span className={styles.contactLinkBadge}>@</span>
                stojanovskim69@gmail.com
              </a>
            </li>
            <li>
              <a
                className={styles.contactLink}
                href="https://github.com/stojanovskimario"
                target="_blank"
                rel="noreferrer"
              >
                <span className={styles.contactLinkBadge}>GH</span>
                GitHub
              </a>
            </li>
            <li>
              <a
                className={styles.contactLink}
                href="https://www.linkedin.com/in/mario-stojanovski-76407b386/"
                target="_blank"
                rel="noreferrer"
              >
                <span className={styles.contactLinkBadge}>in</span>
                LinkedIn
              </a>
            </li>
          </ul>

          <p className={styles.contactNote}>I usually reply within 1–2 days.</p>
        </motion.div>
      </div>
    </motion.section>
  )
}

