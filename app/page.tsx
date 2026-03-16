import Link from 'next/link'
import styles from './page.module.css'

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className={styles.arrow}> ↗</span>
    </a>
  )
}

export default function Home() {
  return (
    <article>
      <h1>Aarush Verulkar</h1>

      <p>
        <em>Building efficient systems</em>. Software engineer with experience
        in distributed pipelines, full-stack development, and machine learning.
        CS grad student at{' '}
        <ExtLink href="https://www.usc.edu/">USC</ExtLink>.
      </p>

      <p>
        Previously built high-throughput data pipelines at USC and event-driven
        microservices at{' '}
        <ExtLink href="https://www.bmhtechnologies.co/">BMH Technologies</ExtLink>.
      </p>

      <div className={styles.grid}>
        <h2>Experience</h2>
        <h2>Projects</h2>
        <h2>Skills</h2>

        <div className={styles.item}>
          <Link href="/experience">USC</Link>
          <p className={styles.desc}>Research Software Engineer</p>
        </div>
        <div className={styles.item}>
          <ExtLink href="https://github.com/Aarush-Verulkar-USC/QuantSpot">
            QuantSpot
          </ExtLink>
          <p className={styles.desc}>Quantitative finance platform.</p>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Languages</span>
          <p className={styles.desc}>Python, TypeScript, JavaScript, Go</p>
        </div>

        <div className={styles.item}>
          <Link href="/experience">BMH Technologies</Link>
          <p className={styles.desc}>Software Engineering Intern</p>
        </div>
        <div className={styles.item}>
          <ExtLink href="https://github.com/Aarush-Verulkar-USC/RaftKV">
            RaftKV
          </ExtLink>
          <p className={styles.desc}>Distributed key-value store using Raft.</p>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Backend</span>
          <p className={styles.desc}>FastAPI, Node.js, Express, GraphQL</p>
        </div>

        <div className={styles.item}>
          <Link href="/experience" className={styles.more}>All experience</Link>
        </div>
        <div className={styles.item}>
          <ExtLink href="https://dorm-sc.vercel.app">
            DormSC
          </ExtLink>
          <p className={styles.desc}>Housing platform for USC students.</p>
        </div>
        <div className={styles.item}>
          <span className={styles.label}>Infrastructure</span>
          <p className={styles.desc}>Docker, AWS, GCP, Airflow, PostgreSQL</p>
        </div>

        <div className={styles.item} />
        <div className={styles.item}>
          <Link href="/projects" className={styles.more}>All projects</Link>
          <p className={styles.desc}>+7 more on the projects page.</p>
        </div>
        <div className={styles.item}>
          <Link href="/skills" className={styles.more}>All skills</Link>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Now</h2>
        <p>
          Pursuing my master&apos;s in Computer Science at USC. Trying to keep
          up with data structures and algorithms in my free time, and routinely
          explore ML. When I&apos;m not coding, I&apos;m either outside,
          traveling, cooking, playing Table Tennis, or reading a history book.
          I&apos;m also passionate about startups, F1, anime and everything
          tech. I am usually wearing a smile. Also{' '}
          <Link href="/finds">✤</Link>
        </p>
      </section>

      <section className={styles.section}>
        <h2>Connect</h2>
        <p>
          Reach me at{' '}
          <a href="https://github.com/aarush-verulkar-usc" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {', '}
          <a href="https://linkedin.com/in/aarush-verulkar" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {', or '}
          <a href="mailto:verulkar@usc.edu">verulkar@usc.edu</a>.
        </p>
      </section>
    </article>
  )
}
