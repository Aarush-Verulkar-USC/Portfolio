import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Finds — Aarush Verulkar',
  description: 'Random blogs, articles, and things I found interesting.',
}

const finds = [
  {
    title: 'How you play games, is how you do everything',
    author: 'Kevlyn Kadamala',
    href: 'https://kad99kev.github.io/klog/how-you-do-things/',
    note: 'An introspective take on how your gaming play-style mirrors the way you live your life.',
  },
]

export default function Finds() {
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

      <h1>Finds ✤</h1>

      <p>
        Random blogs, articles, and things I found interesting.
      </p>

      <div className={styles.list}>
        {finds.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.row}
          >
            <span className={styles.title}>
              {item.title}
              <span className={styles.arrow}> ↗</span>
            </span>
            <span className={styles.meta}>
              {item.author}
            </span>
            {item.note && (
              <span className={styles.note}>{item.note}</span>
            )}
          </a>
        ))}
      </div>
    </article>
  )
}
