import type { Metadata } from 'next'
import { Inter, Newsreader, Geist_Mono } from 'next/font/google'
import Footer from '@/components/Footer'
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aarush Verulkar',
  description: 'Software engineer and CS grad student at USC.',
  metadataBase: new URL('https://aarushverulkar.com'),
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${geistMono.variable}`}>
      <body>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
