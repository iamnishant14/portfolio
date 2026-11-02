import { fireEvent, render, screen } from '@testing-library/react'
import CopyEmail from '@/components/CopyEmail'
import { config } from '@/data/config'

const mockClipboard = (writeText: jest.Mock) =>
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })

describe('CopyEmail', () => {
  it('copies the address and announces it', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    mockClipboard(writeText)
    render(<CopyEmail />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(await screen.findByText('Email address copied.')).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(config.email)
  })

  it('says so when copying fails', async () => {
    mockClipboard(jest.fn().mockRejectedValue(new Error('denied')))
    render(<CopyEmail />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(await screen.findByText(/Couldn’t copy/)).toBeInTheDocument()
  })
})
