import './globals.css'
import type { Metadata } from 'next'
import { Instrument_Sans, JetBrains_Mono, Newsreader } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { company } from '@/data/experience'

const display = Newsreader({ subsets: ['latin'], variable: '--font-display' })
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', preload: false })

const title = `${config.name} – ${config.role}`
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

// Runs before first paint so the visitor's saved or system theme never flashes the wrong one
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||(t!=='dark'&&matchMedia('(prefers-color-scheme: light)').matches))document.documentElement.classList.remove('dark')}catch(e){}`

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
      </head>
      <body>
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
