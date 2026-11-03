"use client"

import { useCallback, useState } from 'react'
import { config } from '@/data/config'

export type CopyStatus = 'idle' | 'copied' | 'failed'

export function useCopyEmail() {
  const [status, setStatus] = useState<CopyStatus>('idle')

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(config.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }, [])

  const reset = useCallback(() => setStatus('idle'), [])

  return { status, copy, reset }
}
