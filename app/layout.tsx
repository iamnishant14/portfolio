import './globals.css'
import type { Metadata } from 'next'
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MotionProvider from '@/components/MotionProvider'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' })
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

const title = `${config.name} – ${config.role}`

// Sharing images need an absolute URL, so they are left out until the address is set
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
const images = siteUrl ? ['/og.png'] : undefined

export const metadata: Metadata = {
  title,
  description: config.summary,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description: config.summary, type: 'profile', images },
  twitter: { card: 'summary_large_image', title, description: config.summary, images },
}

// Runs before first paint so a saved light theme never flashes dark
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal,.bar-fill{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
