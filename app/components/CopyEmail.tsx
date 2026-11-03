"use client"

import { FaCheck, FaCopy } from 'react-icons/fa'
import { useCopyEmail } from '@/hooks/useCopyEmail'

export default function CopyEmail() {
  const { status, copy } = useCopyEmail()

  return (
    <>
      <button type="button" onClick={copy} className="btn-ghost">
        {status === 'copied' ? <FaCheck aria-hidden /> : <FaCopy aria-hidden />}
        Copy email
      </button>
      <p role="status" className="basis-full text-sm text-muted empty:hidden">
        {status === 'copied' && 'Email address copied.'}
        {status === 'failed' && 'Couldn’t copy. Please select the address above.'}
      </p>
    </>
  )
}
