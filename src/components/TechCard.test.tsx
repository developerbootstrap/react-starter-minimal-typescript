import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TechCard from './TechCard'

describe('TechCard', () => {
  const defaultProps = {
    name: 'React',
    version: '19.1+',
    description: 'A JavaScript library for building user interfaces',
    website: 'https://react.dev',
    icon: '⚛️'
  }

  it('renders without crashing', () => {
    render(<TechCard {...defaultProps} />)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('displays all props correctly', () => {
    render(<TechCard {...defaultProps} />)

    expect(screen.getByText('⚛️')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('19.1+')).toBeInTheDocument()
    expect(
      screen.getByText('A JavaScript library for building user interfaces')
    ).toBeInTheDocument()
  })

  it('has proper external link', () => {
    render(<TechCard {...defaultProps} />)

    const link = screen.getByText('Learn More →')
    expect(link.closest('a')).toHaveAttribute('href', 'https://react.dev')
    expect(link.closest('a')).toHaveAttribute('target', '_blank')
    expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('has proper semantic structure', () => {
    render(<TechCard {...defaultProps} />)

    const name = screen.getByRole('heading', { level: 3 })
    expect(name).toHaveTextContent('React')
  })

  it('has correct CSS classes', () => {
    render(<TechCard {...defaultProps} />)

    const card = screen.getByText('React').closest('.tech-card')
    expect(card).toBeInTheDocument()

    expect(screen.getByText('⚛️')).toHaveClass('tech-card__icon')
    expect(screen.getByText('React')).toHaveClass('tech-card__name')
    expect(screen.getByText('19.1+')).toHaveClass('tech-card__version')
    expect(screen.getByText('A JavaScript library for building user interfaces')).toHaveClass(
      'tech-card__description'
    )
    expect(screen.getByText('Learn More →')).toHaveClass('tech-card__link')
  })

  it('handles different technology stacks', () => {
    const typescriptProps = {
      name: 'TypeScript',
      version: '5.8+',
      description: 'Typed superset of JavaScript for better development experience',
      website: 'https://typescriptlang.org',
      icon: '🔷'
    }

    render(<TechCard {...typescriptProps} />)

    expect(screen.getByText('🔷')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('5.8+')).toBeInTheDocument()
    expect(
      screen.getByText('Typed superset of JavaScript for better development experience')
    ).toBeInTheDocument()
  })

  it('handles long descriptions', () => {
    const longDescription =
      'This is a very long description that should wrap properly within the card layout and maintain readability while providing comprehensive information about the technology.'

    render(<TechCard {...defaultProps} description={longDescription} />)
    expect(screen.getByText(longDescription)).toBeInTheDocument()
  })

  it('handles long names', () => {
    const longName = 'Very Long Technology Name That Should Fit'
    render(<TechCard {...defaultProps} name={longName} />)
    expect(screen.getByText(longName)).toBeInTheDocument()
  })

  it('handles different URL formats', () => {
    const httpsUrl = 'https://example.com'
    render(<TechCard {...defaultProps} website={httpsUrl} />)

    const link = screen.getByText('Learn More →')
    expect(link.closest('a')).toHaveAttribute('href', httpsUrl)
  })

  it('handles version strings correctly', () => {
    const versionStrings = ['1.0.0', 'v2.3.4', '5.8+', 'latest', 'beta']

    versionStrings.forEach(version => {
      const { rerender } = render(<TechCard {...defaultProps} version={version} />)
      expect(screen.getByText(version)).toBeInTheDocument()
      rerender(<div />) // Clean up for next iteration
    })
  })

  it('has proper link accessibility', () => {
    render(<TechCard {...defaultProps} />)

    const link = screen.getByRole('link', { name: /learn more/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', 'https://react.dev')
  })

  it('renders card structure correctly', () => {
    render(<TechCard {...defaultProps} />)

    expect(document.querySelector('.tech-card__header')).toBeInTheDocument()
    expect(document.querySelector('.tech-card__info')).toBeInTheDocument()
    expect(document.querySelector('.tech-card__footer')).toBeInTheDocument()
  })

  it('handles empty strings gracefully', () => {
    render(<TechCard name="" version="" description="" website="" icon="" />)

    // Should still render the structure
    expect(document.querySelector('.tech-card')).toBeInTheDocument()
    expect(document.querySelector('.tech-card__name')).toBeInTheDocument()
    expect(document.querySelector('.tech-card__version')).toBeInTheDocument()
    expect(document.querySelector('.tech-card__description')).toBeInTheDocument()
  })

  it('renders HTML entities correctly', () => {
    render(
      <TechCard
        {...defaultProps}
        name="React & Redux"
        description={'Library with <components> and "hooks"'}
      />
    )

    expect(screen.getByText('React & Redux')).toBeInTheDocument()
    expect(screen.getByText('Library with <components> and "hooks"')).toBeInTheDocument()
  })
})
