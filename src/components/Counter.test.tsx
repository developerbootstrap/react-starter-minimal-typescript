import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCounterStore } from '../stores/counter'
import Counter from './Counter'

describe('Counter', () => {
  beforeEach(() => {
    useCounterStore.setState({ count: 0, history: [] })
  })

  it('shows the current count', () => {
    render(<Counter />)
    expect(screen.getByText('Count:', { exact: false })).toHaveTextContent('Count: 0')
  })

  it('increments, decrements and resets', () => {
    render(<Counter />)

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByText('Count:', { exact: false })).toHaveTextContent('Count: 2')

    fireEvent.click(screen.getByRole('button', { name: 'Decrement' }))
    expect(screen.getByText('Count:', { exact: false })).toHaveTextContent('Count: 1')

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Count:', { exact: false })).toHaveTextContent('Count: 0')
  })

  it('undoes the last change and disables undo when there is no history', () => {
    render(<Counter />)
    const undo = screen.getByRole('button', { name: 'Undo' })
    expect(undo).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(undo).toBeEnabled()

    fireEvent.click(undo)
    expect(screen.getByText('Count:', { exact: false })).toHaveTextContent('Count: 0')
    expect(undo).toBeDisabled()
  })
})
