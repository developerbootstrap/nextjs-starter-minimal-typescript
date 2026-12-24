import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals'
import {
  formatDate,
  isValidEmail,
  generateId,
  debounce,
  throttle,
  deepClone,
  formatDateTime,
  formatNumber,
  formatBytes,
  truncate,
  capitalize,
  isEmpty,
  isValidUrl,
  getFileExtension,
  sleep,
} from '../../utils/index'

describe('Utility Functions', () => {
  describe('formatDate', () => {
    it('formats date with default format', () => {
      const date = new Date('2024-01-15T12:00:00.000Z')
      const result = formatDate(date)
      expect(result).toBe('January 15, 2024')
    })
  })

  describe('isValidEmail', () => {
    it('validates correct email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name+tag@domain.co.uk')).toBe(true)
    })

    it('rejects invalid email addresses', () => {
      expect(isValidEmail('invalid')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
      expect(isValidEmail('@domain.com')).toBe(false)
      expect(isValidEmail('')).toBe(false)
    })
  })

  describe('generateId', () => {
    it('generates unique ids', () => {
      const id1 = generateId()
      const id2 = generateId()
      expect(id1).not.toBe(id2)
      expect(typeof id1).toBe('string')
      expect(id1.length).toBeGreaterThan(0)
    })
  })

  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('delays function execution', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 100)

      debouncedFn('test')
      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(100)
      expect(mockFn).toHaveBeenCalledWith('test')
    })

    it('restarts the delay when called again and runs once', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 100)

      debouncedFn('first')
      jest.advanceTimersByTime(50)
      debouncedFn('second')
      jest.advanceTimersByTime(99)
      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(1)
      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('second')
    })
  })

  describe('throttle', () => {
    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('limits function execution frequency', () => {
      const mockFn = jest.fn()
      const throttledFn = throttle(mockFn, 100)

      throttledFn('test1')
      throttledFn('test2')
      throttledFn('test3')

      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn).toHaveBeenCalledWith('test1')
    })
  })

  describe('deepClone', () => {
    it('clones primitive values', () => {
      expect(deepClone(1)).toBe(1)
      expect(deepClone('test')).toBe('test')
      expect(deepClone(true)).toBe(true)
      expect(deepClone(null)).toBe(null)
    })

    it('clones arrays', () => {
      const original = [1, 2, { a: 3 }]
      const cloned = deepClone(original)
      expect(cloned).toEqual(original)
      expect(cloned).not.toBe(original)
      expect(cloned[2]).not.toBe(original[2])
    })

    it('clones objects', () => {
      const original = { a: 1, b: { c: 2 } }
      const cloned = deepClone(original)
      expect(cloned).toEqual(original)
      expect(cloned).not.toBe(original)
      expect(cloned.b).not.toBe(original.b)
    })
  })
})

describe('Formatting and validation helpers', () => {
  it('formats date-times, numbers and byte sizes', () => {
    expect(formatDateTime(new Date(2024, 0, 15, 9, 30))).toContain('Jan 15, 2024')
    expect(formatNumber(1234567)).toBe('1,234,567')
    expect(formatBytes(0)).toBe('0 Bytes')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(1536, -1)).toBe('2 KB')
  })

  it('shortens and capitalises text', () => {
    expect(truncate('hello', 10)).toBe('hello')
    expect(truncate('hello world', 5)).toBe('hello...')
    expect(capitalize('hELLO')).toBe('Hello')
    expect(capitalize('')).toBe('')
  })

  it('detects empty values', () => {
    for (const value of [null, undefined, '  ', [], {}]) expect(isEmpty(value)).toBe(true)
    for (const value of [0, false, 'a', [1], { a: 1 }]) expect(isEmpty(value)).toBe(false)
  })

  it('validates URLs and reads file extensions', () => {
    expect(isValidUrl('https://example.com')).toBe(true)
    expect(isValidUrl('not a url')).toBe(false)
    expect(getFileExtension('photo.final.png')).toBe('png')
    expect(getFileExtension('README')).toBe('')
  })

  it('clones dates and resolves sleep', async () => {
    const date = new Date()
    expect(deepClone(date)).not.toBe(date)
    expect(deepClone(date)).toEqual(date)
    await expect(sleep(1)).resolves.toBeUndefined()
  })

  it('lets a throttled function run again after the limit', () => {
    jest.useFakeTimers()
    const mockFn = jest.fn()
    const throttledFn = throttle(mockFn, 100)
    throttledFn()
    jest.advanceTimersByTime(100)
    throttledFn()
    expect(mockFn).toHaveBeenCalledTimes(2)
    jest.useRealTimers()
  })
})
