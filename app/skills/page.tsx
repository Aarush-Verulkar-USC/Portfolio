import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Skills — Aarush Verulkar',
  description: 'Technologies and tools I work with.',
}

const skills = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'Java', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Node.js', 'Express', 'GraphQL', 'REST APIs', 'Django'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'Redux'],
  },
  {
    category: 'Data & ML',
    items: ['PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'Jupyter'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'SQLite'],
  },
  {
    category: 'Infrastructure & DevOps',
    items: ['Docker', 'AWS', 'GCP', 'Airflow', 'GitHub Actions', 'CI/CD', 'Linux'],
  },
  {
    category: 'Tools',
    items: ['Git', 'VS Code', 'Postman', 'Figma', 'Jira', 'Vercel'],
  },
]

export default function Skills() {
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

      <h1>Skills</h1>

      <p>Technologies and tools I work with.</p>

      <div className={styles.list}>
        {skills.map((group) => (
          <div key={group.category} className={styles.group}>
            <h3 className={styles.category}>{group.category}</h3>
            <div className={styles.items}>
              {group.items.map((item) => (
                <span key={item} className={styles.tag}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}
