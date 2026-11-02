"use client"

import { useState } from 'react'
import { FaCheck, FaCopy } from 'react-icons/fa'
import { config } from '@/data/config'

export default function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(config.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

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
