import { Sun, Moon } from 'lucide-react'
import styles from '../styles/portfolio.module.css'

export function ThemeToggle({ theme, onToggleTheme }) {
  const dark = theme === 'dark'
  return (
    <button className={styles.themeToggle} onClick={onToggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
