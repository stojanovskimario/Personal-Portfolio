import styles from '../styles/portfolio.module.css'

export function About() {
  return (
    <section id="about" tabIndex={-1} className={styles.section} aria-labelledby="about-heading">
      <div className={styles.about}>
        <h2 id="about-heading">About me</h2>
        <div>
          <p>I study computer science at Ss. Cyril and Methodius University in Skopje. I like working on both sides of a web application, from the Java code that handles the data to the React components you interact with.</p>
          <p>During my internships, I diagnosed hardware and software issues at IDS Computers and helped set up routers, modems, and network cabling at Multimedia-Net.</p>
        </div>
      </div>
    </section>
  )
}
