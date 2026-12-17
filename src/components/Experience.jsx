import styles from '../styles/portfolio.module.css'

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className={styles.section} aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <ol className={styles.timeline}>
        <li aria-current="true">
          <span><time dateTime="2026-10">October 2026</time> – Present</span>
          <div>
            <h3>Indium Play</h3>
            <strong>QA Game Tester Intern</strong>
          </div>
        </li>
        <li>
          <span><time dateTime="2023-07">July 2023</time> – <time dateTime="2023-10">October 2023</time></span>
          <div>
            <h3>Multimedia-Net</h3>
            <strong>Intern</strong>
            <p>I helped set up and troubleshoot routers, modems, and switches. I also assembled cable connectors for internet and cable TV installations.</p>
          </div>
        </li>
        <li>
          <span><time dateTime="2021-11">November 2021</time> – <time dateTime="2023-05">May 2023</time></span>
          <div>
            <h3>IDS Computers</h3>
            <strong>Intern</strong>
            <p>I diagnosed hardware faults and software issues, helped repair PCs, and performed routine maintenance.</p>
          </div>
        </li>
      </ol>
    </section>
  )
}
