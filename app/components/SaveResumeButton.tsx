"use client"

import { FaFilePdf } from 'react-icons/fa'

export default function SaveResumeButton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => window.print()}
        aria-label="Save résumé as PDF"
        className="flex h-11 items-center rounded-md px-2 text-sm font-medium text-ink transition-colors hover:text-accent"
      >
        Résumé
      </button>
    )
  }
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary magnet">
      <span className="magnet-in">
        <FaFilePdf aria-hidden />
        Save résumé as PDF
      </span>
    </button>
  )
}
