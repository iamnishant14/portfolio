import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { person } from '@/content/site'
import { body, display, mono } from './fonts'
import 'lenis/dist/lenis.css'
import './globals.css'

const name = `${person.firstName} ${person.lastName}`
const title = `${name}: ${person.role}`
const description = `${person.roleLine}. ${person.lede}`

/** public/og.png: the hero with the live field, 1200 × 630 (DESIGN.md). */
const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${name}, ${person.role}, over a glowing network of cyan and violet nodes`,
}

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: name,
    title,
    description,
    locale: 'en_US',
    images: [ogImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0f' },
    { media: '(prefers-color-scheme: light)', color: '#f5f5f8' },
  ],
  colorScheme: 'dark light',
}

/**
 * Runs before first paint. Applies a saved theme choice (ThemeToggle.tsx) so
 * the page never flashes the other theme. Then, when motion is allowed, it
 * flags <html> so CSS can hold the hero name and intro lines for the intro
 * (globals.css). If the
 * motion bundle never runs, the flag clears itself after 2.5s.
 */
const motionFlag = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.setAttribute('data-motion','');setTimeout(function(){d.removeAttribute('data-motion')},2500)}catch(e){}})()`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="motion-flag" strategy="beforeInteractive">
          {motionFlag}
        </Script>
        {children}
      </body>
    </html>
  )
}
