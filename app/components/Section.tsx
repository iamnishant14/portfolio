interface SectionProps {
  id: string;
  label: string;
  title: string;
  rail?: boolean;
  children: React.ReactNode;
}

// Headings never reveal, because they're how people find their place. `rail` keeps them beside the body on wide screens.
export default function Section({ id, label, title, rail = false, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className={`section-inner mx-auto max-w-page px-5 pb-10 md:px-8 md:pb-20 ${rail ? 'section-rail' : ''}`}>
        <div className="section-heading">
          <p className="section-label label-mono">{label}</p>
          <h2 id={`${id}-title`} className="section-title mt-1 max-w-3xl text-balance font-display text-3xl font-medium tracking-tight md:text-5xl">
            {title}
          </h2>
        </div>
        <div className="section-body mt-5 md:mt-12">{children}</div>
      </div>
    </section>
  )
}
