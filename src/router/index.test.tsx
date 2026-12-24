import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import AppRouter from './index'

describe('AppRouter', () => {
  it('renders without crashing', () => {
    render(<AppRouter />)

    // Should render the default route (home page)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
  })

  it('renders RouterProvider with correct router', () => {
    render(<AppRouter />)

    // Should render the app layout with navigation
    expect(screen.getByText('React Starter')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()
  })

  it('provides routing functionality', () => {
    render(<AppRouter />)

    // Should have working navigation links
    const homeLink = screen.getByRole('link', { name: 'Home' })
    const aboutLink = screen.getByRole('link', { name: 'About' })

    expect(homeLink).toHaveAttribute('href', '/')
    expect(aboutLink).toHaveAttribute('href', '/about')
  })

  it('renders default home view', () => {
    render(<AppRouter />)

    // Should render home view content by default
    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
    expect(screen.getByText("What's Included")).toBeInTheDocument()
    expect(screen.getByText('Quick Start')).toBeInTheDocument()
  })
})
