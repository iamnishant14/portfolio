import Link from 'next/link'
import { config } from '@/data/config'

export const metadata = {
  title: `Page not found – ${config.name}`,
}

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-page flex-col items-start justify-center px-5 md:px-8">
      <p className="label-mono">Error 404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold md:text-6xl">This page doesn’t exist.</h1>
      <p className="mt-4 text-muted">The link may be old, or the address may have a typo.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </section>
  )
}
