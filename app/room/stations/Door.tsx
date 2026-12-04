'use client'

import { person } from '@/content/site'
import { Overlay } from '../Overlay'

/** Station 4: the racket by the door. Hitting the shuttle opens mail; socials sit beside it. */
export function Door() {
  return (
    <Overlay station="door" boxWidth={240} boxHeight={780} label="Contact">
      <div className="door">
        <h2 id="room-door-title" className="font-bold">
          Contact
        </h2>
        <a
          href={`mailto:${person.email}`}
          data-focus
          className="shuttle"
          // data-hit replays the CSS hit; the animation only exists when motion is allowed
          onClick={(e) => {
            const el = e.currentTarget
            el.removeAttribute('data-hit')
            void el.offsetWidth
            el.setAttribute('data-hit', '')
          }}
          onAnimationEnd={(e) => e.currentTarget.removeAttribute('data-hit')}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="19" r="3" />
            <path d="M9.5 17.5 5 3h14l-4.5 14.5M12 16V3M8.5 10h7" />
          </svg>
          Hit the shuttle to email me
        </a>
        <ul className="door-social">
          {person.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener" className="btn btn-ghost">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Overlay>
  )
}
