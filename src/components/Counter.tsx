import { useCounterStore } from '../stores/counter'

export default function Counter() {
  const count = useCounterStore(state => state.count)
  const canUndo = useCounterStore(state => state.history.length > 0)
  const { increment, decrement, reset, undo } = useCounterStore()

  return (
    <div className="counter" role="group" aria-label="Counter example">
      <p className="counter__value" aria-live="polite">
        Count: <strong>{count}</strong>
      </p>
      <div className="counter__actions">
        <button type="button" className="btn btn--primary" onClick={increment}>
          Increment
        </button>
        <button type="button" className="btn btn--outline" onClick={decrement}>
          Decrement
        </button>
        <button type="button" className="btn btn--outline" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" className="btn btn--outline" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}
