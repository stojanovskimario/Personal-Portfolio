import { ArrowUpRight, CirclePlay } from 'lucide-react'
import styles from '../styles/portfolio.module.css'

export function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <a href={project.githubLink} target="_blank" rel="noreferrer"
        aria-label={project.title + ' on GitHub'}>
        <div className={styles.cover}>
          <img src={project.image} alt="" loading="lazy" width="1120" height="680" />
        </div>
        <h3>{project.title} <ArrowUpRight /></h3>
      </a>
      <p>{project.description}</p>
      <div className={styles.cardMeta}>
        <ul aria-label="Technologies">
          {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        {project.demoLink && (
          <a href={project.demoLink} target="_blank" rel="noreferrer" className={styles.textLink}>
            <CirclePlay /> Watch demo
          </a>
        )}
      </div>
    </article>
  )
}
