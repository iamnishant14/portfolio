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
      <div className="section-inner mx-auto max-w-page px-5 py-14 md:px-8 md:py-20">
        <Reveal>
          <p className="label-mono">{label}</p>
          <h2 className="section-title mt-3 max-w-3xl text-balance font-display text-3xl font-medium tracking-tight md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <div className="section-body mt-8 md:mt-12">{children}</div>
      </div>
    </section>
  )
}
