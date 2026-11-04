"use client"

import { FaFilePdf } from 'react-icons/fa'

export default function SaveResumeButton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href="/resume.pdf"
        download="Nishant_Sharma_Resume.pdf"
        aria-label="Download résumé"
        className="flex h-11 items-center rounded-md px-2 max-[359px]:px-1 text-sm font-medium text-ink transition-colors hover:text-accent"
      >
        Résumé
      </a>
    )
  }
  return (
    <a
      href="/resume.pdf"
      download="Nishant_Sharma_Resume.pdf"
      className="btn-primary magnet"
      aria-label="Download résumé"
    >
      <span className="magnet-in">
        <FaFilePdf aria-hidden />
        Download résumé
      </span>
    </a>
  )
}
