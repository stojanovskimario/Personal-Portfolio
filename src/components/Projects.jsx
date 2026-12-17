import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import { ProjectCard } from './ProjectCard.jsx'
import styles from '../styles/portfolio.module.css'

export function Projects({ featured = false }) {
  const visible = featured ? projects.slice(0, 2) : projects
  return (
    <section id="projects" tabIndex={-1} className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sectionHeader}>
        {featured ? (
          <>
            <h2 id="work-heading">Selected projects</h2>
            <Link to="/projects" className={styles.textLink}>All projects <ArrowRight /></Link>
          </>
        ) : (
          <>
            <h1 id="work-heading">All projects</h1>
            <Link to="/" className={styles.textLink}><ArrowLeft /> Back home</Link>
          </>
        )}
      </div>
      <div className={styles.projectsGrid}>
        {visible.map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}
