import { FaArrowRight, FaEnvelope } from 'react-icons/fa'
import { config } from '@/data/config'
import CopyEmail from './CopyEmail'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact" label="Contact" title="Exploring high-scale distributed systems, AI observability, or technical leadership? Let’s connect.">
      <p className="contact-email break-all font-display text-2xl md:text-3xl">{config.email}</p>
      <div className="no-print mt-5 flex flex-wrap items-center gap-3">
        <a href={`mailto:${config.email}`} className="btn-primary">
          <FaEnvelope aria-hidden />
          Email me
        </a>
        <CopyEmail />
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6">
        {config.social.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-accent"
            >
              {link.label}
              <FaArrowRight aria-hidden className="text-xs" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
