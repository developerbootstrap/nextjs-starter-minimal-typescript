import { describe, it, expect, beforeEach, jest } from '@jest/globals'
import { useCounterStore } from '../../stores/counter'

const store = () => useCounterStore.getState()

describe('useCounterStore', () => {
  beforeEach(() => {
    useCounterStore.setState({ count: 0, history: [] })
  })

  it('increments, decrements and records history', () => {
    store().increment()
    store().increment()
    store().decrement()

    expect(store().count).toBe(1)
    expect(store().history).toEqual([0, 1, 2])
  })

  it('computes derived values', () => {
    expect(store().canUndo()).toBe(false)
    store().setCount(3)

    expect(store().doubleCount()).toBe(6)
    expect(store().isEven()).toBe(false)
    expect(store().canUndo()).toBe(true)
  })

  it('resets and undoes', () => {
    store().setCount(5)
    store().reset()
    expect(store().count).toBe(0)

    store().undo()
    expect(store().count).toBe(5)
  })

  it('ignores undo without history and invalid values', () => {
    store().undo()
    store().setCount(Number.NaN)

    expect(store().count).toBe(0)
    expect(store().history).toEqual([])
  })

  it('increments after a delay', async () => {
    jest.useFakeTimers()
    const pending = store().incrementAsync()
    jest.advanceTimersByTime(1000)
    await pending

    expect(store().count).toBe(1)
    jest.useRealTimers()
  })
})
