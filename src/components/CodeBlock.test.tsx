import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CodeBlock from './CodeBlock'

const code = 'console.log("Hello World")'

const stubClipboard = (writeText: () => Promise<void>): void => {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true
  })
}

describe('CodeBlock', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the code, language label and copy button', () => {
    const { container } = render(<CodeBlock code={code} />)

    expect(screen.getByText(code)).toBeInTheDocument()
    expect(screen.getByText('text')).toBeInTheDocument()
    expect(container.querySelector('pre')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'text code' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('button')).toHaveAttribute('title', 'Copy to clipboard')
  })

  it('shows the given language', () => {
    render(<CodeBlock code="const x = 1" language="javascript" />)
    expect(screen.getByText('javascript')).toBeInTheDocument()
  })

  it('copies with the Clipboard API, then resets after two seconds', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    stubClipboard(writeText)
    render(<CodeBlock code={code} />)
    const button = screen.getByRole('button')

    await act(async () => {
      fireEvent.click(button)
    })

    expect(writeText).toHaveBeenCalledWith(code)
    expect(button).toHaveAttribute('title', 'Copied!')

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(button).toHaveAttribute('title', 'Copy to clipboard')
  })

  it('falls back to execCommand when the Clipboard API fails, then resets', async () => {
    stubClipboard(() => Promise.reject(new Error('denied')))
    const execCommand = vi.spyOn(document, 'execCommand').mockReturnValue(true)
    render(<CodeBlock code={code} />)
    const button = screen.getByRole('button')

    await act(async () => {
      fireEvent.click(button)
    })

    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(document.querySelector('textarea')).toBeNull()
    expect(button).toHaveAttribute('title', 'Copied!')

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(button).toHaveAttribute('title', 'Copy to clipboard')
  })
})
