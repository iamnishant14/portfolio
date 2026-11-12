import './globals.css'
import type { Metadata } from 'next'
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ErrorBoundary from '@/components/ErrorBoundary'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { company } from '@/data/experience'

const body = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', preload: false })
// The poster face for the name and section headings
const poster = Big_Shoulders({ subsets: ['latin'], weight: ['700', '900'], variable: '--font-poster' })

const title = `${config.name} ${config.lastName} – ${config.role}`
const description = `${config.role} at ${company.name}. ${config.summary}`

const images = ['/og.png']

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(config.siteUrl),
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, type: 'profile', images },
  twitter: { card: 'summary_large_image', title, description, images },
}

// Runs before first paint so a saved light theme never flashes dark. First visits are always dark.
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${body.variable} ${mono.variable} ${poster.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <ErrorBoundary>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  )
}
