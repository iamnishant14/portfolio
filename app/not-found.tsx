import Link from 'next/link'
import { config } from '@/data/config'
import { FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa'

export const metadata = {
  title: `Page not found – ${config.name}`,
}

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-page flex-col items-center justify-center px-5 text-center md:px-8">
      <div className="flex items-center gap-2 rounded-full border border-alert/30 bg-alert/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-alert">
        <FaExclamationTriangle aria-hidden className="h-3 w-3" />
        Error 404
      </div>
      <h1 className="sec-title mt-6">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        The link may be old, or the address may have a typo.
      </p>
      <Link href="/" className="btn-primary mt-8">
        <FaArrowLeft aria-hidden className="h-4 w-4" />
        Back to home
      </Link>
    </section>
  )
}
