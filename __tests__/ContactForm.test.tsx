import { fireEvent, render, screen } from '@testing-library/react'
import ContactForm from '@/components/ContactForm'

const submitForm = () => {
  render(<ContactForm />)
  fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Ada' } })
  fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'ada@example.com' } })
  fireEvent.change(screen.getByPlaceholderText('Message'), { target: { value: 'Hello' } })
  fireEvent.click(screen.getByRole('button', { name: 'Send' }))
}

describe('ContactForm', () => {
  it('shows a confirmation and clears the form when sending succeeds', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true })
    submitForm()
    expect(await screen.findByText(/get back to you soon/)).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Name')).toHaveValue('')
  })

  it('shows an error and keeps the message when sending fails', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false })
    submitForm()
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Message')).toHaveValue('Hello')
  })
})
