import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import CommandPaletteButton from '@/components/CommandPaletteButton'
import SkillExplorer from '@/components/SkillExplorer'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { skillGroups } from '@/data/skills'

expect.extend(toHaveNoViolations)

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }))

// jsdom has no modal dialog or scrolling, so these stand in for the browser. check-site tests the real one.
beforeAll(() => {
  Element.prototype.scrollIntoView = () => {}
  HTMLAnchorElement.prototype.click = () => {}
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

const setup = (children?: React.ReactNode) =>
  render(
    <ThemeProvider>
      <CommandPaletteButton />
      {children}
    </ThemeProvider>
  )

const openWithKeyboard = async () => {
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
  return screen.findByRole('combobox', { hidden: true })
}

const optionNames = () => screen.getAllByRole('option', { hidden: true }).map((option) => option.querySelector('span')?.textContent)

describe('CommandPalette', () => {
  it('stays out of the page until it is first opened', () => {
    const { container } = setup()
    expect(container.querySelector('dialog')).toBeNull()
  })

  it('opens from the keyboard with the input focused', async () => {
    setup()
    const input = await openWithKeyboard()
    expect(input.closest('dialog')).toHaveAttribute('open')
    expect(input).toHaveFocus()
  })

  it('filters by case-insensitive substring and counts the results', async () => {
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'DJANG' } })
    expect(optionNames()).toEqual(['Django'])
    expect(screen.getByRole('status', { hidden: true })).toHaveTextContent('1 result')
  })

  it('says so when nothing matches, and Enter does nothing', async () => {
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'zzzz' } })
    expect(screen.getByText('Nothing on this page matches that.')).toBeInTheDocument()
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(input.closest('dialog')).toHaveAttribute('open')
  })

  it('moves with the arrow keys, wrapping at the ends', async () => {
    setup()
    const input = await openWithKeyboard()
    const selected = () => screen.getByRole('option', { hidden: true, selected: true }).querySelector('span')?.textContent
    expect(selected()).toBe(config.navLinks[0].title)
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(selected()).toBe(config.navLinks[1].title)
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(selected()).toBe(skillGroups.at(-1)?.skills.at(-1))
    expect(input.getAttribute('aria-activedescendant')).toBe(screen.getByRole('option', { hidden: true, selected: true }).id)
  })

  it('runs an action and closes', async () => {
    let clicked = false
    const clickSpy = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
      clicked = true
    })
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'résumé' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(clicked).toBe(true)
    expect(input.closest('dialog')).not.toHaveAttribute('open')
    clickSpy.mockRestore()
  })

  it('copies the email, confirms, and stays open', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'copy email' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    await waitFor(() => expect(screen.getByRole('status', { hidden: true })).toHaveTextContent('Email address copied.'))
    expect(writeText).toHaveBeenCalledWith(config.email)
    expect(input.closest('dialog')).toHaveAttribute('open')
  })

  it('selects a skill in the explorer', async () => {
    setup(<SkillExplorer groups={skillGroups} usage={{}} />)
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'kubernetes' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(await screen.findByRole('button', { name: 'Kubernetes', pressed: true })).toBeInTheDocument()
  })

  it('clears the search each time it closes', async () => {
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'django' } })
    const dialog = input.closest('dialog') as HTMLDialogElement
    dialog.removeAttribute('open')
    fireEvent(dialog, new Event('close'))
    await waitFor(() => expect(input).toHaveValue(''))
  })

  it('clears the search as soon as a command runs, ready for an immediate reopen', async () => {
    setup()
    const input = await openWithKeyboard()
    fireEvent.change(input, { target: { value: 'résumé' } })
    // The real close event arrives later, so the stand-in sends none here
    const close = jest.spyOn(HTMLDialogElement.prototype, 'close').mockImplementation(function (this: HTMLDialogElement) {
      this.removeAttribute('open')
    })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(input).toHaveValue('')
    close.mockRestore()
  })

  it('has no accessibility violations while open', async () => {
    const { container } = setup()
    await openWithKeyboard()
    expect(await axe(container)).toHaveNoViolations()
  })
})
