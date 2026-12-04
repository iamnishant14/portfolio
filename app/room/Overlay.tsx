'use client'

import { useRef, type ReactNode } from 'react'

type Props = {
  station: string
  /** Untransformed box size in CSS px; startRoom projects it onto the station's quad. */
  boxWidth: number
  boxHeight: number
  /**
   * Button text shown when the box is too small to read in place (data-compact):
   * the button opens the content in a full-width panel. Omit to keep the content
   * in the box; CSS then lays it out in normal flow instead (the couch).
   */
  label?: string
  /** Live-mode button text; CSS shows only one of the label spans per mode. */
  liveLabel?: string
  /** The couch is the no-JS hero, so it must not ship inert. */
  inert?: boolean
  children: ReactNode
}

/**
 * One station's overlay, pinned onto its object by startRoom. Children mark their
 * first focusable element with data-focus, so a jump can move focus inside.
 * The content lives once, in a <dialog>: CSS shows it in place while the box is
 * readable, and the label button opens it as a modal while the box is compact.
 */
export function Overlay({
  station,
  boxWidth,
  boxHeight,
  label,
  liveLabel,
  inert = true,
  children,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const title = `room-${station}-title`

  return (
    <section
      data-station={station}
      inert={inert}
      aria-labelledby={title}
      className="overlay"
      style={{ width: boxWidth, height: boxHeight }}
    >
      {label ? (
        <>
          <button
            ref={button}
            type="button"
            data-overlay-label
            data-focus
            className="overlay-label"
            onClick={() => dialog.current?.showModal()}
          >
            <span className="label-frames">{label}</span>
            {liveLabel ? <span className="label-live">{liveLabel}</span> : null}
          </button>
          <dialog
            ref={dialog}
            aria-labelledby={title}
            className="overlay-panel"
            onClose={() => {
              if (document.documentElement.dataset.roomMode === '3d') button.current?.focus()
            }}
          >
            {/* not <form method="dialog">: the page holds no forms */}
            <div className="overlay-close">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => dialog.current?.close()}
              >
                Close
              </button>
            </div>
            <div data-lenis-prevent className="overlay-body">
              {children}
            </div>
          </dialog>
        </>
      ) : (
        <div className="overlay-body">{children}</div>
      )}
    </section>
  )
}
