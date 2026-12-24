import { create } from 'zustand'

/**
 * Counter store interface
 * Defines the shape of our counter store state and actions
 */
interface CounterState {
  // State
  count: number
  history: number[]

  // Computed values (getters)
  doubleCount: () => number
  isEven: () => boolean
  canUndo: () => boolean

  // Actions
  increment: () => void
  decrement: () => void
  reset: () => void
  undo: () => void
  setCount: (value: number) => void
  incrementAsync: (delay?: number) => Promise<void>
}

/**
 * Counter store example
 * Demonstrates Zustand store usage with TypeScript
 */
export const useCounterStore = create<CounterState>((set, get) => ({
  // Initial state
  count: 0,
  history: [],

  // Computed values (getters)
  doubleCount: () => get().count * 2,
  isEven: () => get().count % 2 === 0,
  canUndo: () => get().history.length > 0,

  // Actions
  increment: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: state.count + 1
    })),

  decrement: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: state.count - 1
    })),

  reset: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: 0
    })),

  undo: () =>
    set(state => {
      const previous = state.history.at(-1)
      if (previous === undefined) return state
      return { history: state.history.slice(0, -1), count: previous }
    }),

  setCount: (value: number) =>
    set(state => {
      if (typeof value === 'number' && !isNaN(value)) {
        return {
          history: [...state.history, state.count],
          count: value
        }
      }
      return state
    }),

  // Async action example
  incrementAsync: async (delay = 1000) => {
    return new Promise<void>(resolve => {
      setTimeout(() => {
        get().increment()
        resolve()
      }, delay)
    })
  }
}))

// Export the store type for use in components
export type { CounterState }
