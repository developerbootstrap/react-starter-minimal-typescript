import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import HomeView from './HomeView'

describe('HomeView', () => {
  it('shows the title and tagline', () => {
    render(<HomeView />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
    expect(screen.getByText(/routing, state and tests already wired up/)).toBeInTheDocument()
  })

  it('links to the repository and to Developer Bootstrap', () => {
    render(<HomeView />)

    const repo = screen.getByRole('link', { name: /View on GitHub/ })
    expect(repo).toHaveAttribute(
      'href',
      'https://github.com/developerbootstrap/react-starter-minimal-typescript'
    )
    expect(repo).toHaveAttribute('rel', 'noopener noreferrer')

    const site = screen.getByRole('link', { name: 'Developer Bootstrap' })
    expect(site).toHaveAttribute('href', 'https://developerbootstrap.com')
    expect(site).toHaveAttribute('target', '_blank')
  })

  it('lists what is included', () => {
    render(<HomeView />)

    const section = screen.getByRole('heading', { name: "What's Included" }).closest('section')
    expect(section).not.toBeNull()
    const titles = within(section as HTMLElement)
      .getAllByRole('heading', { level: 3 })
      .map(heading => heading.textContent)

    expect(titles).toEqual([
      'Vite',
      'Strict TypeScript',
      'Routing',
      'State with Zustand',
      'Tests',
      'Code quality'
    ])
  })

  it('shows the quick start commands', () => {
    render(<HomeView />)

    expect(screen.getByRole('heading', { name: 'Quick Start' })).toBeInTheDocument()
    expect(screen.getByText(/npm install/, { selector: 'code' })).toBeInTheDocument()
    expect(screen.getByText(/npm run dev/, { selector: 'code' })).toBeInTheDocument()
  })

  it('includes the working counter example', () => {
    render(<HomeView />)

    expect(screen.getByRole('heading', { name: 'State Example' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Counter example' })).toBeInTheDocument()
  })

  it('does not claim things the kit does not have', () => {
    const { container } = render(<HomeView />)

    expect(container).not.toHaveTextContent(/200\+|enterprise|discussions|security headers/i)
  })
})
