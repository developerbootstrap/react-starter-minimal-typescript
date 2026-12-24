import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useCounterStore } from './counter'

describe('useCounterStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useCounterStore.setState({ count: 0, history: [] })
  })

  describe('initial state', () => {
    it('has correct initial values', () => {
      const state = useCounterStore.getState()
      expect(state.count).toBe(0)
      expect(state.history).toEqual([])
    })

    it('has correct initial computed values', () => {
      const state = useCounterStore.getState()
      expect(state.doubleCount()).toBe(0)
      expect(state.isEven()).toBe(true)
      expect(state.canUndo()).toBe(false)
    })
  })

  describe('increment action', () => {
    it('increments count by 1', () => {
      const { increment } = useCounterStore.getState()
      increment()

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
    })

    it('adds previous value to history', () => {
      const { increment } = useCounterStore.getState()
      increment()

      const state = useCounterStore.getState()
      expect(state.history).toEqual([0])
    })

    it('works with multiple increments', () => {
      const { increment } = useCounterStore.getState()
      increment()
      increment()
      increment()

      const state = useCounterStore.getState()
      expect(state.count).toBe(3)
      expect(state.history).toEqual([0, 1, 2])
    })
  })

  describe('decrement action', () => {
    it('decrements count by 1', () => {
      const { decrement } = useCounterStore.getState()
      decrement()

      const state = useCounterStore.getState()
      expect(state.count).toBe(-1)
    })

    it('adds previous value to history', () => {
      const { decrement } = useCounterStore.getState()
      decrement()

      const state = useCounterStore.getState()
      expect(state.history).toEqual([0])
    })

    it('works with multiple decrements', () => {
      const { decrement } = useCounterStore.getState()
      decrement()
      decrement()

      const state = useCounterStore.getState()
      expect(state.count).toBe(-2)
      expect(state.history).toEqual([0, -1])
    })
  })

  describe('reset action', () => {
    it('resets count to 0', () => {
      useCounterStore.setState({ count: 5, history: [] })
      const { reset } = useCounterStore.getState()
      reset()

      const state = useCounterStore.getState()
      expect(state.count).toBe(0)
    })

    it('adds previous value to history', () => {
      useCounterStore.setState({ count: 5, history: [] })
      const { reset } = useCounterStore.getState()
      reset()

      const state = useCounterStore.getState()
      expect(state.history).toEqual([5])
    })
  })

  describe('setCount action', () => {
    it('sets count to specified value', () => {
      const { setCount } = useCounterStore.getState()
      setCount(42)

      const state = useCounterStore.getState()
      expect(state.count).toBe(42)
    })

    it('adds previous value to history', () => {
      useCounterStore.setState({ count: 5, history: [] })
      const { setCount } = useCounterStore.getState()
      setCount(10)

      const state = useCounterStore.getState()
      expect(state.history).toEqual([5])
    })

    it('ignores invalid values', () => {
      const { setCount } = useCounterStore.getState()
      setCount(NaN)

      const state = useCounterStore.getState()
      expect(state.count).toBe(0) // Should remain unchanged
      expect(state.history).toEqual([]) // History should remain unchanged
    })

    it('handles negative values', () => {
      const { setCount } = useCounterStore.getState()
      setCount(-10)

      const state = useCounterStore.getState()
      expect(state.count).toBe(-10)
    })

    it('handles zero value', () => {
      useCounterStore.setState({ count: 5, history: [] })
      const { setCount } = useCounterStore.getState()
      setCount(0)

      const state = useCounterStore.getState()
      expect(state.count).toBe(0)
    })
  })

  describe('undo action', () => {
    it('undoes the last action when history exists', () => {
      const { increment, undo } = useCounterStore.getState()
      increment() // count: 1, history: [0]
      increment() // count: 2, history: [0, 1]
      undo() // should restore count to 1

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
      expect(state.history).toEqual([0])
    })

    it('does nothing when no history exists', () => {
      const { undo } = useCounterStore.getState()
      undo()

      const state = useCounterStore.getState()
      expect(state.count).toBe(0)
      expect(state.history).toEqual([])
    })

    it('handles multiple undos', () => {
      const { increment, undo } = useCounterStore.getState()
      increment() // count: 1, history: [0]
      increment() // count: 2, history: [0, 1]
      increment() // count: 3, history: [0, 1, 2]

      undo() // count: 2, history: [0, 1]
      undo() // count: 1, history: [0]
      undo() // count: 0, history: []

      const state = useCounterStore.getState()
      expect(state.count).toBe(0)
      expect(state.history).toEqual([])
    })
  })

  describe('computed values', () => {
    describe('doubleCount', () => {
      it('returns double of current count', () => {
        useCounterStore.setState({ count: 5, history: [] })
        const { doubleCount } = useCounterStore.getState()
        expect(doubleCount()).toBe(10)
      })

      it('handles negative values', () => {
        useCounterStore.setState({ count: -3, history: [] })
        const { doubleCount } = useCounterStore.getState()
        expect(doubleCount()).toBe(-6)
      })

      it('handles zero', () => {
        const { doubleCount } = useCounterStore.getState()
        expect(doubleCount()).toBe(0)
      })
    })

    describe('isEven', () => {
      it('returns true for even numbers', () => {
        useCounterStore.setState({ count: 4, history: [] })
        const { isEven } = useCounterStore.getState()
        expect(isEven()).toBe(true)
      })

      it('returns false for odd numbers', () => {
        useCounterStore.setState({ count: 3, history: [] })
        const { isEven } = useCounterStore.getState()
        expect(isEven()).toBe(false)
      })

      it('returns true for zero', () => {
        const { isEven } = useCounterStore.getState()
        expect(isEven()).toBe(true)
      })

      it('handles negative numbers correctly', () => {
        useCounterStore.setState({ count: -2, history: [] })
        const { isEven } = useCounterStore.getState()
        expect(isEven()).toBe(true)

        useCounterStore.setState({ count: -3, history: [] })
        const state2 = useCounterStore.getState()
        expect(state2.isEven()).toBe(false)
      })
    })

    describe('canUndo', () => {
      it('returns false when history is empty', () => {
        const { canUndo } = useCounterStore.getState()
        expect(canUndo()).toBe(false)
      })

      it('returns true when history has items', () => {
        useCounterStore.setState({ count: 1, history: [0] })
        const { canUndo } = useCounterStore.getState()
        expect(canUndo()).toBe(true)
      })
    })
  })

  describe('incrementAsync action', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('increments after default delay', async () => {
      const { incrementAsync } = useCounterStore.getState()
      const promise = incrementAsync()

      // Fast-forward time
      vi.advanceTimersByTime(1000)
      await promise

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
    })

    it('increments after custom delay', async () => {
      const { incrementAsync } = useCounterStore.getState()
      const promise = incrementAsync(500)

      // Fast-forward time
      vi.advanceTimersByTime(500)
      await promise

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
    })

    it('adds to history like regular increment', async () => {
      const { incrementAsync } = useCounterStore.getState()
      const promise = incrementAsync(100)

      vi.advanceTimersByTime(100)
      await promise

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
      expect(state.history).toEqual([0])
    })
  })

  describe('complex scenarios', () => {
    it('handles mixed operations correctly', () => {
      const { increment, decrement, setCount, undo } = useCounterStore.getState()

      increment() // count: 1, history: [0]
      increment() // count: 2, history: [0, 1]
      decrement() // count: 1, history: [0, 1, 2]
      setCount(10) // count: 10, history: [0, 1, 2, 1]
      undo() // count: 1, history: [0, 1, 2]

      const state = useCounterStore.getState()
      expect(state.count).toBe(1)
      expect(state.history).toEqual([0, 1, 2])
    })

    it('maintains type safety', () => {
      const state = useCounterStore.getState()

      // These should all be properly typed
      expect(typeof state.count).toBe('number')
      expect(Array.isArray(state.history)).toBe(true)
      expect(typeof state.increment).toBe('function')
      expect(typeof state.doubleCount).toBe('function')
      expect(typeof state.isEven()).toBe('boolean')
    })
  })
})
