import type { Metadata } from 'next'
import BackNav from '@/components/BackNav'

export const metadata: Metadata = {
  title: 'Contact — Aarush Verulkar',
  description: 'Get in touch.',
}

export default function Contact() {
  return (
    <article>
      <BackNav href="/" label="Index" />

      <h1>Contact</h1>

      <p>Get in touch.</p>

      <p>
        <a href="mailto:aarush@usc.edu">aarush@usc.edu</a>
      </p>

      <p>
        <a
          href="https://github.com/aarush-verulkar-usc"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
        {' · '}
        <a
          href="https://linkedin.com/in/aarush-verulkar"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>
      </p>
    </article>
  )
}
