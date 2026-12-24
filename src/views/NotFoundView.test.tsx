import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import NotFoundView from './NotFoundView'

const mockNavigate = vi.fn()

vi.mock('react-router', async importOriginal => {
  const actual = await importOriginal<typeof import('react-router')>()
  return { ...actual, useNavigate: () => mockNavigate }
})

const setHistoryLength = (length: number): void => {
  Object.defineProperty(window.history, 'length', { value: length, configurable: true })
}

const renderView = () =>
  render(
    <MemoryRouter>
      <NotFoundView />
    </MemoryRouter>
  )

describe('NotFoundView', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  afterEach(() => {
    Reflect.deleteProperty(window.history, 'length')
  })

  it('shows the 404 message', () => {
    renderView()

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Page Not Found' })).toBeInTheDocument()
    expect(screen.getByText(/doesn't exist or has been moved/)).toBeInTheDocument()
  })

  it('links home and to the about page', () => {
    renderView()

    expect(screen.getByRole('link', { name: 'Go Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Home Page' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'About This Starter' })).toHaveAttribute(
      'href',
      '/about'
    )
  })

  it('opens the Developer Bootstrap links safely in a new tab', () => {
    renderView()

    const site = screen.getByRole('link', { name: 'Developer Bootstrap' })
    expect(site).toHaveAttribute('href', 'https://developerbootstrap.com')
    expect(site).toHaveAttribute('target', '_blank')
    expect(site).toHaveAttribute('rel', 'noopener noreferrer')

    const support = screen.getByRole('link', { name: 'Developer Bootstrap support' })
    expect(support).toHaveAttribute('href', 'https://developerbootstrap.com/support')
    expect(support).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('goes back one page when history is available', () => {
    setHistoryLength(2)
    renderView()

    const back = screen.getByRole('button', { name: 'Go Back' })
    expect(back).toBeEnabled()

    fireEvent.click(back)
    expect(mockNavigate).toHaveBeenCalledWith(-1)
  })

  it('disables Go Back when there is no history', () => {
    setHistoryLength(1)
    renderView()

    const back = screen.getByRole('button', { name: 'Go Back' })
    expect(back).toBeDisabled()

    fireEvent.click(back)
    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
