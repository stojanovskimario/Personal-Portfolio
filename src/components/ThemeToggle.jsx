import styles from '../styles/portfolio.module.css'

export function ThemeToggle({ theme, onToggleTheme }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={onToggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
    >
      <span className={styles.themeToggleIcon} aria-hidden="true">
        {theme === 'dark' ? '☀' : '☾'}
      </span>
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}

