import { Anybody, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google'

// Display face. The width axis drives the name animation (50 to 125).
export const display = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-anybody',
})

export const body = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken',
})

// Dates, years and counts only.
export const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})
