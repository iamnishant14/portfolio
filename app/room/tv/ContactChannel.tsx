import { person } from '@/content/site'

export function ContactChannel({ active }: { active: boolean }) {
  return (
    <div className="tv-channel" hidden={!active} data-channel="contact">
      <h2>Contact</h2>
      <p>Shuttle out of the room.</p>
      <div className="tv-contact-row">
        <a className="btn btn-primary" href={`mailto:${person.email}`}>
          Email me
        </a>
        {person.social.map((link) => (
          <a key={link.href} className="btn btn-ghost" href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}
