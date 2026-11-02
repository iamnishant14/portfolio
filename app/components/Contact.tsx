import { FaArrowRight, FaEnvelope } from 'react-icons/fa'
import { config } from '@/data/config'
import ContactForm from './ContactForm'
import Reveal from './Reveal'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact" label="Contact" title="Have a system that needs to be faster or more reliable? Let’s talk.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Reveal>
          <a
            href={`mailto:${config.email}`}
            className="inline-flex items-center gap-3 break-all font-display text-xl font-semibold hover:text-accent"
          >
            <FaEnvelope aria-hidden className="shrink-0 text-accent" />
            {config.email}
          </a>
          <ul className="mt-4 space-y-1">
            {config.social.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2 font-medium text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                  <FaArrowRight aria-hidden className="text-xs" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="no-print">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
