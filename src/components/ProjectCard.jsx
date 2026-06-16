import { motion } from 'framer-motion'
import styles from '../styles/portfolio.module.css'

const cardFade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
}

export function ProjectCard({ project }) {
  return (
    <motion.article
      className={styles.projectCard}
      variants={cardFade}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
    >
      <div className={styles.projectMeta}>
        <p className={styles.projectTag}>Selected Project</p>
      </div>

      <h3 className={styles.projectTitle}>{project.title}</h3>
      <p className={styles.projectDescription}>{project.description}</p>

      <div className={styles.techList} aria-label={`${project.title} technologies`}>
        {project.technologies.map((technology) => (
          <span key={technology} className={styles.techChip}>
            {technology}
          </span>
        ))}
      </div>

      <div className={styles.projectLinks}>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noreferrer"
          className={`${styles.button} ${styles.buttonSecondary}`}
        >
          GitHub
        </a>
        {project.demoLink ? (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noreferrer"
            className={`${styles.button} ${styles.buttonGhost}`}
          >
            Live Demo
          </a>
        ) : null}
      </div>
    </motion.article>
  )
}

