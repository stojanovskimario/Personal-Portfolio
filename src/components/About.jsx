import styles from '../styles/portfolio.module.css'

export function About() {
  return (
    <section id="about" tabIndex={-1} className={styles.section} aria-labelledby="about-heading">
      <div className={styles.split}>
        <h2 id="about-heading">About me</h2>
        <p>I study computer science at Ss. Cyril and Methodius University in Skopje. I like working on both sides of a web application, from the Java code that handles the data to the React components you interact with.</p>
      </div>
    </section>
  )
}
