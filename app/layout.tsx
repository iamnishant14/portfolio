import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { person } from '@/content/site'
import { body, display, mono } from './fonts'
import 'lenis/dist/lenis.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: `${person.firstName} ${person.lastName}: ${person.role}`,
  description: `${person.roleLine}. ${person.lede}`,
  icons: { icon: '/favicon.svg' },
  openGraph: { images: ['/og.png'] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0f' },
    { media: '(prefers-color-scheme: light)', color: '#f5f5f8' },
  ],
  colorScheme: 'dark light',
}

/**
 * Runs before first paint. When motion is allowed it flags <html> so CSS can
 * hold the hero name and intro lines for the intro (globals.css). If the
 * motion bundle never runs, the flag clears itself after 2.5s.
 */
const motionFlag = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.setAttribute('data-motion','');setTimeout(function(){d.removeAttribute('data-motion')},2500)}catch(e){}})()`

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
