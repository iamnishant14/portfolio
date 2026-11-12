// Scaffold page. Step 4 replaces it with the full static page.
import { person } from '@/content/site'

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col justify-end gap-6 px-[var(--gutter)] pb-20">
      <h1 className="font-display text-[clamp(3.4rem,13vw,6rem)] leading-[0.9] font-bold tracking-[-0.02em] [font-stretch:125%]">
        {person.firstName}
        <br />
        {person.lastName}
      </h1>
      <p className="max-w-[34ch] text-[clamp(1.05rem,2.2vw,1.35rem)] text-ink-muted">
        {person.roleLine}
      </p>
      <a
        href={person.resume.href}
        download={person.resume.downloadName}
        className="inline-flex h-12 w-fit items-center rounded-full bg-cyan px-6 font-semibold text-on-accent transition-colors duration-200 hover:bg-cyan-hover"
      >
        Download résumé
      </a>
    </main>
  )
}
