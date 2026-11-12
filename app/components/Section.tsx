interface SectionProps {
  id: string;
  /** The heading, set large */
  label: string;
  /** One sentence beside the heading */
  title: string;
  /** For the closing section, where the heading is the call to action */
  big?: boolean;
  children: React.ReactNode;
}

// Headings never reveal, because they're how people find their place
export default function Section({ id, label, title, big = false, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="section-inner mx-auto max-w-page px-5 md:px-8">
        <div className="sec-head">
          <h2 id={`${id}-title`} className={`sec-title ${big ? 'sec-title-big' : ''}`}>
            {label}
          </h2>
          <p className="sec-lede">{title}</p>
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}
