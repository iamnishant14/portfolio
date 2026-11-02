import Reveal from './Reveal'

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <p className="label-mono">{label}</p>
          <h2 className="mt-3 max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  )
}
