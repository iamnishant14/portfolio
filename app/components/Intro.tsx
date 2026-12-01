import { person } from '@/content/site'

/** The plain version's opening: who, how long, where. */
export function Intro() {
  return (
    <div className="mx-auto max-w-[1280px] px-(--gutter)">
      <p className="max-w-[62ch] text-lg">{person.summary}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <span>{person.yearsLine}</span>
        <span>{person.location}</span>
      </p>
    </div>
  )
}
