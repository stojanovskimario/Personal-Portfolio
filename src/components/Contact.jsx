import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { SocialLinks } from './SocialLinks.jsx'
import styles from '../styles/portfolio.module.css'

const email = 'stojanovskim69@gmail.com'

export function Contact() {
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 2500)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied')
    } catch {
      setFeedback('Select the address to copy it.')
    }
  }

  return (
    <section id="contact" tabIndex={-1} className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.contact}>
        <h2 id="contact-heading">Let’s connect<span>.</span></h2>
        <p>Get in touch about internships or working on a project together.</p>
        <div className={styles.contactLinks}>
          <a href={'mailto:' + email}>{email} <ArrowUpRight /></a>
          <button aria-label="Copy email address" onClick={copyEmail}>
            {feedback === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <span role="status">{feedback}</span>
        </div>
        <SocialLinks />
      </div>
    </section>
  )
}
