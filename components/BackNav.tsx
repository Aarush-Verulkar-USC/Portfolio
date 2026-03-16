import Link from 'next/link'
import styles from './BackNav.module.css'

export default function BackNav({
  href,
  label,
}: {
  href: string
  label: string
}) {
  return (
    <nav className={styles.nav}>
      <Link href={href} className={styles.link}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M6.5 12.5L2 8m0 0l4.5-4.5M2 8h12"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <em>{label}</em>
      </Link>
    </nav>
  )
}
