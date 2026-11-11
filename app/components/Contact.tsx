"use client"

import { useEffect, useRef, useState } from 'react'
import { FaArrowRight, FaEnvelope, FaCheck } from 'react-icons/fa'
import { config } from '@/data/config'
import CopyEmail from './CopyEmail'
import Section from './Section'

export default function Contact() {
  const btnRef = useRef<HTMLButtonElement>(null)
  const [magnetPos, setMagnetPos] = useState({ x: 0, y: 0 })
  const [copied, setCopied] = useState(false)

  // Phase 3: Magnetic hover effect (Source #6 — @jerrythewebdev)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false) return
    if (!window.matchMedia?.('(hover: hover)')?.matches) return

    const btn = btnRef.current
    if (!btn) return

    const handlePointerMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * 0.15
      const y = (e.clientY - rect.top - rect.height / 2) * 0.15
      setMagnetPos({ x, y })
    }

    const handlePointerLeave = () => {
      setMagnetPos({ x: 0, y: 0 })
    }

    btn.addEventListener('pointermove', handlePointerMove, { passive: true })
    btn.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      btn.removeEventListener('pointermove', handlePointerMove)
      btn.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(config.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: select text
      const textarea = document.createElement('textarea')
      textarea.value = config.email
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Section id="contact" label="Contact" title="Exploring high-scale distributed systems, AI observability, or technical leadership? Let's connect.">
      <p className="contact-email break-all font-display text-2xl md:text-3xl">{config.email}</p>
      <div className="no-print mt-5 flex flex-wrap items-center gap-3">
        <button
          ref={btnRef}
          type="button"
          className="btn-primary group/btn"
          style={{
            transform: `translate(${magnetPos.x}px, ${magnetPos.y}px)`,
            transition: 'transform 120ms ease-out',
          } as React.CSSProperties}
          onClick={() => window.location.href = `mailto:${config.email}`}
        >
          {copied ? <FaCheck aria-hidden className="h-4 w-4" /> : <FaEnvelope aria-hidden />}
          {copied ? 'Copied!' : 'Email me'}
        </button>
        <CopyEmail onCopy={handleCopy} />
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6">
        {config.social.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-accent social-link"
            >
              {link.label}
              <FaArrowRight aria-hidden className="text-xs social-link-arrow" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
