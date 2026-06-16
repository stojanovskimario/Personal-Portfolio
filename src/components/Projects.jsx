import { motion } from 'framer-motion'
import { projects } from '../data/projects.js'
import { ProjectCard } from './ProjectCard.jsx'
import styles from '../styles/portfolio.module.css'

const sectionFade = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08 },
  },
}

export function Projects() {
  return (
    <motion.section
      id="projects"
      className={styles.section}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionFade}
    >
      <div className={styles.sectionHeader}>
        <p className={styles.kicker}>Projects</p>
        <h2 className={styles.sectionTitle}>A few projects</h2>
        <p className={styles.sectionLead}>
          These examples show a clean product mindset, responsive layout work, and a
          balance of usability, structure, and visual clarity.
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </motion.section>
  )
}

