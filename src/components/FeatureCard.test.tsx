import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import FeatureCard from './FeatureCard'

describe('FeatureCard', () => {
  const defaultProps = {
    icon: '⚡',
    title: 'Fast Performance',
    description: 'Lightning fast build times and development server'
  }

  it('renders with correct props', () => {
    render(<FeatureCard {...defaultProps} />)

    expect(screen.getByText('⚡')).toBeInTheDocument()
    expect(screen.getByText('Fast Performance')).toBeInTheDocument()
    expect(
      screen.getByText('Lightning fast build times and development server')
    ).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    const { container } = render(<FeatureCard {...defaultProps} />)

    expect(container.querySelector('.feature-card')).toBeInTheDocument()
    expect(container.querySelector('.feature-card__icon')).toBeInTheDocument()
    expect(container.querySelector('.feature-card__content')).toBeInTheDocument()
    expect(container.querySelector('.feature-card__title')).toBeInTheDocument()
    expect(container.querySelector('.feature-card__description')).toBeInTheDocument()
  })

  it('renders title as h3 element', () => {
    render(<FeatureCard {...defaultProps} />)

    const title = screen.getByRole('heading', { level: 3 })
    expect(title).toHaveTextContent('Fast Performance')
  })

  it('handles empty strings gracefully', () => {
    render(<FeatureCard icon="" title="" description="" />)

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('')
  })

  it('handles special characters in props', () => {
    const specialProps = {
      icon: '🚀',
      title: 'Special & Characters <test>',
      description: 'Description with "quotes" and symbols @#$'
    }

    render(<FeatureCard {...specialProps} />)

    expect(screen.getByText('🚀')).toBeInTheDocument()
    expect(screen.getByText('Special & Characters <test>')).toBeInTheDocument()
    expect(screen.getByText('Description with "quotes" and symbols @#$')).toBeInTheDocument()
  })
})
