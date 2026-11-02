 import './globals.css'
import Header from './components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/hooks/useTheme'

export const metadata = {
  title: 'Portfolio – Nishant Sharma',
  description: 'Full‑stack developer, designer, and open‑source enthusiast',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <ThemeProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}