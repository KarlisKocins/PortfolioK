import './globals.css'
import { Gloock, Newsreader, IBM_Plex_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'

const gloock = Gloock({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-gloock',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-newsreader',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kārlis Kociņš | Full-Stack Developer',
  description:
    'Kārlis Kociņš — full-stack developer in Mārupe, Latvia. Next.js, TypeScript and PostgreSQL on one side; Home Assistant, Zigbee and managed switches on the other.',
  keywords: ['Kārlis Kociņš', 'Full-Stack Developer', 'Next.js', 'TypeScript', 'PostgreSQL', 'Home Assistant', 'Homelab', 'Networking', 'Portfolio', 'Mārupe', 'Latvia'],
  authors: [{ name: 'Kārlis Kociņš' }],
  openGraph: {
    title: 'Kārlis Kociņš | Full-Stack Developer',
    description: 'I write web apps and wire up the house they run in. Mārupe, Latvia.',
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport: Viewport = {
  themeColor: '#F2EBDD',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${newsreader.variable} ${plexMono.variable}`}>
      <head>
        {/* Scroll reveals and the band's weave start hidden and are animated in — show them outright without JS. */}
        <noscript>
          <style>{'[data-reveal],.animate-weave{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  )
}
