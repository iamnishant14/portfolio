import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { body, display, mono } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://iamnishant14.vercel.app'),
  title: 'Nishant Sharma: Technical Team Lead',
  description:
    'Technical Team Lead at JPMorgan Chase & Co., Bengaluru. I build network observability and capacity tools, and lead the team that ships them.',
  icons: { icon: '/favicon.svg' },
  openGraph: { images: ['/og.png'] },
}

export const viewport: Viewport = {
  themeColor: '#0b0b0f',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
