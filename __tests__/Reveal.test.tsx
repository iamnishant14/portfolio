import { render, screen } from '@testing-library/react'
import Reveal from '@/components/Reveal'

const placeAt = (top: number) =>
  jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect)

describe('Reveal', () => {
  afterEach(() => jest.restoreAllMocks())

  it('leaves content on the screen visible', () => {
    placeAt(0)
    render(<Reveal>Hello</Reveal>)
    expect(screen.getByText('Hello')).not.toHaveClass('reveal-pending')
  })

  it('can render as a list item', () => {
    placeAt(0)
    render(<ul><Reveal as="li">Hello</Reveal></ul>)
    expect(screen.getByRole('listitem')).toHaveTextContent('Hello')
  })

  it('hides content below the screen until it scrolls into view', () => {
    placeAt(window.innerHeight + 100)
    render(<Reveal>Hello</Reveal>)
    expect(screen.getByText('Hello')).toHaveClass('reveal-pending')
  })
})
