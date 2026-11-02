"use client"

import { FaFilePdf } from 'react-icons/fa'

export default function SaveResumeButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-ghost no-print">
      <FaFilePdf aria-hidden />
      Save résumé as PDF
    </button>
  )
}
