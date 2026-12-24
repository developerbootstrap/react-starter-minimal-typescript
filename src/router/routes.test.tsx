import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from './routes'

// Create test routers for specific paths
const createTestRouter = (initialEntries: string[]) => {
  return createMemoryRouter(router.routes, {
    initialEntries,
    initialIndex: 0
  })
}

describe('Router Configuration', () => {
  it('renders home page at root path', () => {
    const testRouter = createTestRouter(['/'])
    render(<RouterProvider router={testRouter} />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
    expect(screen.getByText("What's Included")).toBeInTheDocument()
  })

  it('renders about page at /about path', () => {
    const testRouter = createTestRouter(['/about'])
    render(<RouterProvider router={testRouter} />)

    expect(screen.getByText('About This Starter')).toBeInTheDocument()
    expect(screen.getByText('Technology Stack')).toBeInTheDocument()
  })

  it('renders 404 page for unknown paths', () => {
    const testRouter = createTestRouter(['/unknown-path'])
    render(<RouterProvider router={testRouter} />)

    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
    expect(screen.getByText('404')).toBeInTheDocument()
  })

  it('has correct route structure', () => {
    expect(router.routes).toHaveLength(1)

    const mainRoute = router.routes[0]
    expect(mainRoute.path).toBe('/')
    expect(mainRoute.children).toHaveLength(3)

    // Check child routes
    const indexRoute = mainRoute.children?.find(route => route.index === true)
    expect(indexRoute).toBeDefined()

    const aboutRoute = mainRoute.children?.find(route => route.path === 'about')
    expect(aboutRoute).toBeDefined()

    const catchAllRoute = mainRoute.children?.find(route => route.path === '*')
    expect(catchAllRoute).toBeDefined()
  })

  it('renders app layout for all routes', () => {
    const testRouter = createTestRouter(['/'])
    render(<RouterProvider router={testRouter} />)

    // Check for navigation elements that should be present in App layout
    expect(screen.getByText('React Starter')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()
  })

  it('maintains app layout on about page', () => {
    const testRouter = createTestRouter(['/about'])
    render(<RouterProvider router={testRouter} />)

    // App layout should be present
    expect(screen.getByText('React Starter')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()

    // About content should be present
    expect(screen.getByText('About This Starter')).toBeInTheDocument()
  })

  it('maintains app layout on 404 page', () => {
    const testRouter = createTestRouter(['/nonexistent'])
    render(<RouterProvider router={testRouter} />)

    // App layout should be present
    expect(screen.getByText('React Starter')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument()

    // 404 content should be present
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
  })

  it('handles nested paths correctly', () => {
    const testRouter = createTestRouter(['/some/deeply/nested/path'])
    render(<RouterProvider router={testRouter} />)

    // Should render the catch-all route (404)
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
    expect(screen.getByText('404')).toBeInTheDocument()
  })

  it('handles paths with query parameters', () => {
    const testRouter = createTestRouter(['/?param=value'])
    render(<RouterProvider router={testRouter} />)

    // Should still render home page
    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
  })

  it('handles paths with hash fragments', () => {
    const testRouter = createTestRouter(['/#section'])
    render(<RouterProvider router={testRouter} />)

    // Should still render home page
    expect(
      screen.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
    ).toBeInTheDocument()
  })

  it('handles about path with trailing slash', () => {
    const testRouter = createTestRouter(['/about/'])
    render(<RouterProvider router={testRouter} />)

    // Router should handle trailing slash and render about page
    expect(screen.getByText('About This Starter')).toBeInTheDocument()
  })
})
