'use client'

import { useState } from 'react'

const STORAGE_KEY = 'room-fresh-coach'

function initialCoachVisible() {
  if (typeof window === 'undefined') return true
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'dismissed'
  } catch {
    return true
  }
}

export function Coach() {
  const [visible, setVisible] = useState(initialCoachVisible)

  function dismiss() {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, 'dismissed')
    } catch {
      /* ignore */
    }
  }

  if (!visible) return null

  return (
    <div className="room-coach" role="status" aria-live="polite">
      <span>△○□✕ changes the TV · scroll pans then returns</span>
      <button
        type="button"
        className="room-coach-dismiss"
        aria-label="Dismiss coach"
        onClick={dismiss}
      >
        ×
      </button>
    </div>
  )
}
