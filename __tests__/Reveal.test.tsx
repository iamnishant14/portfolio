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

  describe('with media queries', () => {
    const matching = (query: string) => {
      window.matchMedia = jest.fn().mockImplementation((media: string) => ({ matches: media === query }))
    }

    afterEach(() => {
      // @ts-expect-error jsdom has no matchMedia by default
      delete window.matchMedia
    })

    it('never hides text on phones', () => {
      matching('(max-width: 767px)')
      placeAt(window.innerHeight + 100)
      render(<Reveal>Hello</Reveal>)
      expect(screen.getByText('Hello')).not.toHaveClass('reveal-pending')
    })

    it('still plays results on phones, on screen or not', () => {
      matching('(max-width: 767px)')
      placeAt(0)
      render(<Reveal playOnLoad>Hello</Reveal>)
      expect(screen.getByText('Hello')).toHaveClass('reveal-pending')
    })

    it('plays nothing with reduced motion', () => {
      matching('(prefers-reduced-motion: reduce)')
      placeAt(0)
      render(<Reveal playOnLoad>Hello</Reveal>)
      expect(screen.getByText('Hello')).not.toHaveClass('reveal-pending')
    })
  })
})
