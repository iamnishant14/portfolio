import { fireEvent, render, screen } from '@testing-library/react'
import ContactForm from '@/components/ContactForm'

const submitForm = () => {
  render(<ContactForm />)
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } })
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } })
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } })
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }))
}

describe('ContactForm', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_FORMSPREE_URL = 'https://formspree.io/f/test'
  })

  afterEach(() => {
    delete process.env.NEXT_PUBLIC_FORMSPREE_URL
  })

  it('shows a confirmation and clears the form when sending succeeds', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true })
    submitForm()
    expect(await screen.findByText(/get back to you soon/)).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('shows an email fallback and keeps the message when sending fails', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false })
    submitForm()
    expect(await screen.findByText(/didn’t send/)).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toHaveValue('Hello')
  })

  it('does not send when the hidden spam field is filled', () => {
    global.fetch = jest.fn()
    const { container } = render(<ContactForm />)
    fireEvent.change(container.querySelector('input[name="_gotcha"]')!, { target: { value: 'bot' } })
    fireEvent.submit(container.querySelector('form')!)
    expect(global.fetch).not.toHaveBeenCalled()
  })
})
