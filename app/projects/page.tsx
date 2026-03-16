import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Projects — Aarush Verulkar',
  description: 'Collection of past and present work.',
}

const projects = [
  {
    title: 'QuantSpot',
    description: 'Quantitative finance platform',
    href: 'https://github.com/Aarush-Verulkar-USC/QuantSpot',
    lang: 'TypeScript',
  },
  {
    title: 'Uptime-Monitor',
    description: 'Service uptime monitoring tool',
    href: 'https://github.com/Aarush-Verulkar-USC/Uptime-Monitor',
    lang: 'Go',
  },
  {
    title: 'RaftKV',
    description: 'Distributed key-value store using the Raft consensus protocol',
    href: 'https://github.com/Aarush-Verulkar-USC/RaftKV',
    lang: 'Go',
  },
  {
    title: 'Lumiere',
    description: 'AI-powered application',
    href: 'https://github.com/Aarush-Verulkar-USC/Lumiere',
    lang: 'Python',
  },
  {
    title: 'NeatPDF',
    description: 'PDF utility tool',
    href: 'https://github.com/Aarush-Verulkar-USC/NeatPDF',
    lang: 'JavaScript',
  },
  {
    title: 'DormSC',
    description:
      'Student-focused housing platform for USC students to find verified, affordable housing near campus',
    href: 'https://github.com/Aarush-Verulkar-USC/DormSC',
    lang: 'TypeScript',
  },
  {
    title: 'Intellihealth',
    description: 'Health technology platform',
    href: 'https://github.com/Aarush-Verulkar-USC/Intellihealth',
    lang: 'TypeScript',
  },
  {
    title: 'Transfer Learning for Image Classification',
    description: 'Image classification on the RealWaste dataset',
    href: 'https://github.com/Aarush-Verulkar-USC/Transfer-Learning-for-Image-Classification',
    lang: 'Jupyter Notebook',
  },
  {
    title: 'Deep Learning Conveyor Belt System',
    description: 'Deep learning-based conveyor belt monitoring system',
    href: 'https://github.com/Aarush-Verulkar-USC/Deep-Learning-Based-Conveyor-Belt-System',
    lang: 'Jupyter Notebook',
  },
  {
    title: 'Continual Learning',
    description: 'CSCI 566: Continual learning research',
    href: 'https://github.com/Aarush-Verulkar-USC/Continual-Learning',
    lang: 'Jupyter Notebook',
  },
]

export default function Projects() {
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

      <h1>Projects</h1>

      <p>Collection of past and present work.</p>

      <div className={styles.list}>
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.row}
          >
            <span className={styles.title}>
              {p.title}
              <span className={styles.arrow}> ↗</span>
            </span>
            <span className={styles.desc}>{p.description}</span>
          </a>
        ))}
      </div>
    </article>
  )
}
