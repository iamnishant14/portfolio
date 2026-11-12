import { impact } from '@/data/experience'
import CountUp from './CountUp'
import Reveal from './Reveal'

export default function ResultsLedger() {
  return (
    <section id="results" aria-labelledby="results-title" className="no-print border-t border-line">
      <div className="mx-auto max-w-page px-5 pb-12 pt-8 md:px-8 md:pb-20 md:pt-12">
        <h2 id="results-title" className="sec-title sec-title-sm">
          Measured results
        </h2>
        <ul className="results mt-5 md:mt-8">
          {impact.map((item, index) => (
            <Reveal
              as="li"
              playOnLoad
              key={item.label}
              className={`panel result ${item.wide ? 'result-wide' : ''} ${item.wide || index === impact.length - 1 ? 'result-span' : ''}`}
            >
              <p className="label-mono">{item.label}</p>
              <p className="figure">
                <CountUp text={item.change} count={item.count} />
              </p>
              <p className="note">{item.detail}</p>
              {/* A drawn scale, not a measurement, so it's never read out */}
              <div className="meter" aria-hidden="true">
                {!item.single && (
                  <>
                    <span>Before</span>
                    <div className="track">
                      <div className="fill" style={{ '--to': `${item.before}%` } as React.CSSProperties} />
                    </div>
                  </>
                )}
                <span>{item.single ? 'Level' : 'After'}</span>
                <div className="track">
                  <div className="fill fill-after" style={{ '--to': `${item.after}%`, '--from': `${item.before}%` } as React.CSSProperties} />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
