import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import App from './App'

const renderApp = () =>
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<p>Page content</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )

describe('App', () => {
  it('renders the navigation, the routed page and the footer', () => {
    renderApp()

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'React Starter' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
    expect(screen.getByRole('main')).toHaveTextContent('Page content')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('MIT License')
  })

  it('links only to the repository, Developer Bootstrap and its support page', () => {
    renderApp()

    const external = screen
      .getAllByRole('link')
      .map(link => link.getAttribute('href'))
      .filter((href): href is string => href !== null && href.startsWith('http'))

    expect(new Set(external)).toEqual(
      new Set([
        'https://developerbootstrap.com',
        'https://developerbootstrap.com/support',
        'https://github.com/developerbootstrap/react-starter-minimal-typescript'
      ])
    )
  })
})
