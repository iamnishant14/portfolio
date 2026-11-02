"use client"

import { useEffect } from 'react'

export function useScrollAnimation(ref: React.RefObject<HTMLElement>, options?: IntersectionObserverInit) {
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate')
        } else {
          entry.target.classList.remove('animate')
        }
      },
      options
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, options])
}