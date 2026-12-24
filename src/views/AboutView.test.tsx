import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import AboutView from './AboutView'

describe('AboutView', () => {
  it('shows the title and overview', () => {
    render(<AboutView />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'About This Starter' })
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument()
    expect(screen.getByText(/no backend, authentication or database/)).toBeInTheDocument()
    expect(screen.getByText('npm run check')).toBeInTheDocument()
  })

  it('lists every technology with a version and an official link', () => {
    render(<AboutView />)

    const expected: Record<string, string> = {
      React: 'https://react.dev',
      TypeScript: 'https://www.typescriptlang.org',
      Vite: 'https://vite.dev',
      'React Router': 'https://reactrouter.com',
      Zustand: 'https://github.com/pmndrs/zustand',
      Vitest: 'https://vitest.dev'
    }

    for (const name of Object.keys(expected)) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }

    const links = screen.getAllByRole('link', { name: /Learn More/ })
    expect(links.map(link => link.getAttribute('href'))).toEqual(Object.values(expected))
  })

  it('links to the source, the site and support', () => {
    render(<AboutView />)

    expect(screen.getByRole('link', { name: /View Source/ })).toHaveAttribute(
      'href',
      'https://github.com/developerbootstrap/react-starter-minimal-typescript'
    )
    expect(screen.getByRole('link', { name: 'Developer Bootstrap' })).toHaveAttribute(
      'href',
      'https://developerbootstrap.com'
    )
    expect(screen.getByRole('link', { name: 'Support' })).toHaveAttribute(
      'href',
      'https://developerbootstrap.com/support'
    )
  })

  it('opens every external link safely', () => {
    render(<AboutView />)

    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
