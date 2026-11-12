import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { person } from '@/content/site'
import { body, display, mono } from './fonts'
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
