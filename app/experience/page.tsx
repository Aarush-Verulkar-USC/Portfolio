import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Experience — Aarush Verulkar',
  description: "Where I've worked.",
}

const roles = [
  {
    company: 'University of Southern California',
    position: 'Research Software Engineer',
    location: 'Los Angeles, CA',
    period: '2025',
    href: 'https://www.usc.edu/',
    bullets: [
      'Architected distributed Apache Airflow DAGs with parallel task execution for 26K+ daily records, reducing pipeline latency by 60%.',
      'Engineered high-throughput FastAPI microservices with AsyncIO, handling 100+ concurrent requests at sub-50ms P99 latency.',
      'Built CI/CD pipeline using GitHub Actions, automating testing to cut manual release time by 20%.',
      'Diagnosed CPU bottlenecks using cProfile, reducing server resource consumption by 47%.',
    ],
  },
  {
    company: 'BMH Technologies',
    position: 'Software Engineering Intern',
    location: 'Mumbai, India',
    period: '2023',
    href: 'https://www.bmhtechnologies.co/',
    bullets: [
      'Architected event-driven Python microservices for telemetry data processing with <200ms end-to-end latency.',
      'Automated SQL ETL pipelines across 12 tables, eliminating 40+ hours/week of manual overhead.',
      'Developed real-time monitoring dashboards with React and Plotly, reducing incident response time by 30%.',
    ],
  },
]

export default function Experience() {
  return (
    <article>
      <nav className={styles.nav}>
        <Link href="/" className={styles.backLink}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M6.5 12.5L2 8m0 0l4.5-4.5M2 8h12"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <em>Index</em>
        </Link>
      </nav>

      <h1>Experience</h1>

      <p>Where I&apos;ve worked.</p>

      {roles.map((role) => (
        <section key={role.company} className={styles.role}>
          <div className={styles.header}>
            <a
              href={role.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.company}
            >
              {role.company}
              <span className={styles.arrow}> ↗</span>
            </a>
            <span className={styles.period}>{role.period}</span>
          </div>
          <p className={styles.meta}>
            {role.position} · {role.location}
          </p>
          <ul className={styles.list}>
            {role.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}
