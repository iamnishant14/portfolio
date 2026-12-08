import localFont from 'next/font/local'

// Self-hosted OFL faces (Stage 8). Avoids Google Fonts fetch at build time.
// Display uses Anybody at width 125 / weight 700 (DESIGN.md name setting).
export const display = localFont({
  src: './fonts/anybody-700.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-anybody',
})

export const body = localFont({
  src: [
    { path: './fonts/hanken-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/hanken-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/hanken-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-hanken',
})

export const mono = localFont({
  src: [
    { path: './fonts/jetbrains-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-500.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-jetbrains',
})
