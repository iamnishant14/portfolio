import { impact } from '@/data/experience'

export default function ResultsLedger() {
  return (
    <section id="results" aria-labelledby="results-title" className="no-print">
      <div className="settle [--settle-delay:160ms] mx-auto max-w-page px-5 pb-12 md:px-8 md:pb-16">
        <h2 id="results-title" className="label-mono">Measured results</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {impact.map((item) => (
            <li key={item.label} className="grid grid-cols-[8rem_1fr] items-baseline gap-x-3 py-2.5 md:grid-cols-[10rem_1fr_1fr] md:gap-x-6">
              <span className="whitespace-nowrap font-mono text-sm font-semibold tabular-nums md:text-base">{item.change}</span>
              <span className="font-medium leading-snug">{item.label}</span>
              <span className="col-start-2 text-sm leading-snug text-muted md:col-start-3">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
