import { person } from '@/content/site'
import { ArrowUpRightIcon, MailIcon } from './icons'

/** Closing call to action. The email is the one filled cyan button in this view. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[1280px] px-(--gutter) py-20 md:py-32"
    >
      <div className="border-t border-line pt-14 md:pt-20">
        <h2 id="contact-title" className="type-name max-w-[14ch]">
          Let’s talk.
        </h2>
        <p className="mt-6 max-w-[48ch] text-ink-muted">
          Hiring for network, platform or AI tooling work? Email is the fastest way to reach me.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${person.email}`} className="btn btn-primary max-w-full">
            <MailIcon />
            <span className="truncate">{person.email}</span>
          </a>
          {person.social.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <ArrowUpRightIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
