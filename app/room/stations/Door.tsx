import { Overlay } from '../Overlay'

/** Station 4. Placeholder until Task 7 builds the contact door. */
export function Door() {
  return (
    <Overlay station="door" boxWidth={240} boxHeight={780} label="Contact">
      <h2 id="room-door-title" className="font-bold">
        Contact
      </h2>
      <a href="#contact" data-focus className="btn btn-primary mt-4">
        Get in touch
      </a>
    </Overlay>
  )
}
