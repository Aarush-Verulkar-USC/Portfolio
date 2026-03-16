'use client'

import { useEffect, useState } from 'react'
import styles from './Footer.module.css'

const quotes: Record<string, string> = {
  '/': 'Pray at the altar of hard work.',
  '/experience': 'The only way to do great work is to love what you do.',
  '/projects': 'Ship early, ship often.',
  '/skills': 'Never stop learning.',
  '/contact': 'The best time to start is now.',
  '/finds': 'Stay curious.',
}

function Clock() {
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    function tick() {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  if (!time) return null

  return <span className={styles.clock}>{time}</span>
}

export default function Footer({ quote }: { quote?: string }) {
  const text = quote || quotes['/']
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.quote}>{text}</span>
        <div className={styles.right}>
          <Clock />
          <span className={styles.dot}>·</span>
          <span className={styles.year}>{year}</span>
        </div>
      </div>
    </footer>
  )
}
