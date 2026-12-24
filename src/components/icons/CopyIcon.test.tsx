import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import CopyIcon from './CopyIcon'

describe('CopyIcon', () => {
  it('renders without crashing', () => {
    render(<CopyIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('has correct SVG attributes', () => {
    render(<CopyIcon />)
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
    render(<CopyIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('copy-icon')
  })

  it('accepts additional className', () => {
    render(<CopyIcon className="custom-class" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('copy-icon', 'custom-class')
  })

  it('handles empty className gracefully', () => {
    render(<CopyIcon className="" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('copy-icon')
  })

  it('contains the correct copy icon elements', () => {
    render(<CopyIcon />)

    const rect = document.querySelector('svg rect')
    expect(rect).toBeInTheDocument()
    expect(rect).toHaveAttribute('width', '14')
    expect(rect).toHaveAttribute('height', '14')
    expect(rect).toHaveAttribute('x', '8')
    expect(rect).toHaveAttribute('y', '8')
    expect(rect).toHaveAttribute('rx', '2')
    expect(rect).toHaveAttribute('ry', '2')

    const path = document.querySelector('svg path')
    expect(path).toBeInTheDocument()
    expect(path).toHaveAttribute('d', 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2')
  })

  it('uses currentColor for stroke', () => {
    render(<CopyIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('stroke', 'currentColor')
  })

  it('has proper stroke properties for icon clarity', () => {
    render(<CopyIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('stroke-width', '2')
    expect(svg).toHaveAttribute('stroke-linecap', 'round')
    expect(svg).toHaveAttribute('stroke-linejoin', 'round')
  })

  it('is accessible', () => {
    render(<CopyIcon />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
    // Icon should be properly sized and have clear stroke for visibility
  })
})
