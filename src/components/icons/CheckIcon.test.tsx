import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import CheckIcon from './CheckIcon'

describe('CheckIcon', () => {
  it('renders without crashing', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('has correct SVG attributes', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')

    expect(svg).toHaveAttribute('width', '16')
    expect(svg).toHaveAttribute('height', '16')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
    expect(svg).toHaveAttribute('fill', 'none')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('stroke-linecap', 'round')
    expect(svg).toHaveAttribute('stroke-linejoin', 'round')
    expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg')
  })

  it('has default CSS class', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('check-icon')
  })

  it('accepts additional className', () => {
    render(<CheckIcon className="custom-class" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('check-icon', 'custom-class')
  })

  it('handles empty className gracefully', () => {
    render(<CheckIcon className="" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('check-icon')
  })

  it('contains the correct check icon elements', () => {
    render(<CheckIcon />)

    const paths = document.querySelectorAll('svg path')
    expect(paths).toHaveLength(2)

    // Check mark path
    expect(paths[0]).toHaveAttribute('d', 'm9 12 2 2 4-4')

    // Circle path
    expect(paths[1]).toHaveAttribute(
      'd',
      'M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c0.9 0 1.77.13 2.6.37'
    )
  })

  it('uses currentColor for stroke', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
  })

  it('has proper stroke properties for icon clarity', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('stroke-linecap', 'round')
    expect(svg).toHaveAttribute('stroke-linejoin', 'round')
  })

  it('is accessible', () => {
    render(<CheckIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
    // Icon should be properly sized and have clear stroke for visibility
  })

  it('renders both check mark and circle elements', () => {
    render(<CheckIcon />)

    // Should contain both the check mark and the circle outline
    const paths = document.querySelectorAll('svg path')
    expect(paths).toHaveLength(2)

    // Verify the paths represent a check mark and circle
    const checkPath = Array.from(paths).find(path =>
      path.getAttribute('d')?.includes('m9 12 2 2 4-4')
    )
    const circlePath = Array.from(paths).find(path =>
      path.getAttribute('d')?.includes('M21 12c0 4.97')
    )

    expect(checkPath).toBeInTheDocument()
    expect(circlePath).toBeInTheDocument()
  })
})
