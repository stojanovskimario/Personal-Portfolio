import styles from '../styles/portfolio.module.css'

export function SocialLinks() {
  return (
    <div className={styles.socials}>
      <a href="https://github.com/stojanovskimario" target="_blank" rel="noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5a11.8 11.8 0 0 0-3.73 23c.59.1.8-.26.8-.57v-2.2c-3.28.72-3.97-1.39-3.97-1.39-.54-1.36-1.32-1.72-1.32-1.72-1.07-.73.08-.72.08-.72 1.19.09 1.81 1.22 1.81 1.22 1.05 1.8 2.76 1.28 3.43.98.11-.76.41-1.28.75-1.58-2.62-.3-5.38-1.31-5.38-5.83 0-1.29.46-2.34 1.22-3.17-.12-.3-.53-1.5.12-3.13 0 0 .99-.32 3.25 1.21a11.26 11.26 0 0 1 5.92 0c2.25-1.53 3.24-1.21 3.24-1.21.65 1.63.24 2.83.12 3.13.76.83 1.22 1.88 1.22 3.17 0 4.54-2.76 5.53-5.39 5.82.43.37.8 1.09.8 2.2v3.22c0 .32.21.69.81.57A11.8 11.8 0 0 0 12 .5Z"/>
        </svg>
      </a>
      <a href="https://www.linkedin.com/in/mario-stojanovski-76407b386/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.3 9.2h3.25v10.5H4.3ZM5.94 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Zm3.8 5.2v10.5H13v-5.2c0-1.38.26-2.72 1.97-2.72 1.68 0 1.7 1.57 1.7 2.81v5.1h3.25v-5.76c0-2.83-.61-4.99-3.91-4.99-1.59 0-2.65.87-3.09 1.7V9.2Z"/>
        </svg>
      </a>
    </div>
  )
}
