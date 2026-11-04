"use client"

import { useEffect } from 'react'

// Lights each role's dot as the career line reaches it, and keeps it lit once scrolled past.
export default function RoleDots() {
  useEffect(() => {
    const dots = document.querySelectorAll('.career .role')
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      dots.forEach((role) => role.classList.add('lit'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle('lit', entry.isIntersecting || entry.boundingClientRect.top < 0)),
      { rootMargin: '0px 0px -45% 0px' }
    )
    dots.forEach((role) => observer.observe(role))
    return () => observer.disconnect()
  }, [])

  return null
}
