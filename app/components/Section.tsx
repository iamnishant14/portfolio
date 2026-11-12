import type { ReactNode } from 'react'

type Props = {
  id: string
  title: string
  /** One or two plain sentences under the title. */
  intro?: string
  children: ReactNode
}

/** Page section: a display title, an optional intro, then content. No eyebrow labels. */
export function Section({ id, title, intro, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-[1280px] px-(--gutter) py-20 md:py-28"
    >
      <h2 id={`${id}-title`} className="type-section">
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-[52ch] text-ink-muted">{intro}</p> : null}
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  )
}

export function Pills({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="pill">
          {item}
        </li>
      ))}
    </ul>
  )
}
