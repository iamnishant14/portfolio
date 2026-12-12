'use client'

import type { ReactNode, RefObject } from 'react'
import { useEffect, useRef } from 'react'

type Props = {
  id: string
  open: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
  children: ReactNode
}

export function CompactDialog({ id, open, onClose, triggerRef, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className="room-compact-dialog"
      onClose={() => {
        onClose()
        triggerRef.current?.focus()
      }}
    >
      {children}
    </dialog>
  )
}
