import { act, render, screen } from '@testing-library/react'
import CountUp from '@/components/CountUp'
import HeroNetwork from '@/components/HeroNetwork'

describe('CountUp', () => {
  let trigger: (entries: Partial<IntersectionObserverEntry>[], observer: IntersectionObserver) => void

  beforeEach(() => {
    window.IntersectionObserver = jest.fn((callback) => {
      trigger = callback as typeof trigger
      return { observe: jest.fn(), unobserve: jest.fn(), disconnect: jest.fn() }
    }) as unknown as typeof IntersectionObserver
  })

  it('renders the final figure before anything runs, once for screen readers', () => {
    const { container } = render(<CountUp text="−60%" count={-60} />)
    expect(container.querySelector('.sr-only')).toHaveTextContent('−60%')
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('−60%')
  })

  it('ends on the exact original text', () => {
    let time = 0
    const frames: FrameRequestCallback[] = []
    jest.spyOn(performance, 'now').mockImplementation(() => time)
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => frames.push(callback))
    const { container } = render(<CountUp text="+15%" count={15} />)
    const digits = container.querySelector('[aria-hidden="true"]')!

    act(() => trigger([{ isIntersecting: true }], { disconnect: jest.fn() } as unknown as IntersectionObserver))
    frames.shift()!((time = 100))
    expect(digits.textContent).toMatch(/^\+\d+%$/)
    frames.shift()!((time = 2000))
    expect(digits).toHaveTextContent('+15%')
    jest.restoreAllMocks()
  })

  it('leaves a figure with no count alone', () => {
    render(<CountUp text="10 h → 20 min" />)
    expect(window.IntersectionObserver).not.toHaveBeenCalled()
    expect(screen.getAllByText('10 h → 20 min')).toHaveLength(2)
  })

  it('does not run with reduced motion', () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true })
    render(<CountUp text="95%" count={95} />)
    expect(window.IntersectionObserver).not.toHaveBeenCalled()
    // @ts-expect-error jsdom has no matchMedia by default
    delete window.matchMedia
  })
})

describe('HeroNetwork', () => {
  it('loads no canvas with reduced motion, and keeps the still picture', () => {
    jest.useFakeTimers()
    window.matchMedia = jest.fn().mockReturnValue({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() })
    const { container } = render(
      <HeroNetwork fallback={<svg data-testid="still" />}>
        <p>Hero</p>
      </HeroNetwork>
    )
    act(() => jest.advanceTimersByTime(5000))
    expect(container.querySelector('canvas')).not.toBeInTheDocument()
    expect(screen.getByTestId('still')).toBeInTheDocument()
    expect(screen.getByText('Hero')).toBeInTheDocument()
    // @ts-expect-error jsdom has no matchMedia by default
    delete window.matchMedia
    jest.useRealTimers()
  })
})
