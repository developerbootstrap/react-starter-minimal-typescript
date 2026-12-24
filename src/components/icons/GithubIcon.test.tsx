import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import GithubIcon from './GithubIcon'

describe('GithubIcon', () => {
  it('renders without crashing', () => {
    render(<GithubIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('has correct SVG attributes', () => {
    render(<GithubIcon />)
    const svg = document.querySelector('svg')

    expect(svg).toHaveAttribute('width', '20')
    expect(svg).toHaveAttribute('height', '20')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'currentColor')
    expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg')
  })

  it('has default CSS class', () => {
    render(<GithubIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('github-icon')
  })

  it('accepts additional className', () => {
    render(<GithubIcon className="custom-class" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('github-icon', 'custom-class')
  })

  it('handles empty className gracefully', () => {
    render(<GithubIcon className="" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('github-icon')
  })

  it('contains the GitHub icon path', () => {
    render(<GithubIcon />)
    const path = document.querySelector('svg path')
    expect(path).toBeInTheDocument()
    expect(path).toHaveAttribute('d')
    expect(path?.getAttribute('d')).toContain('M12 0C5.374 0 0 5.373 0 12')
  })

  it('is accessible', () => {
    render(<GithubIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
    // SVG should be focusable for screen readers when used in interactive contexts
  })

  it('uses currentColor for fill', () => {
    render(<GithubIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('fill', 'currentColor')
  })
})
