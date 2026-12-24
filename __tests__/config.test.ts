import { describe, it, expect, jest } from '@jest/globals'
import type { NextConfig } from 'next'

type HeaderEntry = { key: string; value: string }

async function loadConfig(nodeEnv: string) {
  const env = process.env as Record<string, string | undefined>
  const previous = env['NODE_ENV']
  env['NODE_ENV'] = nodeEnv
  let config: NextConfig = {}
  await jest.isolateModulesAsync(async () => {
    config = (await import('../next.config')).default
  })
  env['NODE_ENV'] = previous
  const routes = (await config.headers?.()) ?? []
  const headers: HeaderEntry[] = routes[0]?.headers ?? []
  return { config, headers }
}

describe('next.config security headers', () => {
  it('omits unsafe-eval from the production CSP', async () => {
    const { headers } = await loadConfig('production')
    const csp = headers.find(h => h.key === 'Content-Security-Policy')?.value ?? ''

    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).not.toContain('unsafe-eval')
  })

  it('allows unsafe-eval only in development', async () => {
    const { headers } = await loadConfig('development')
    const csp = headers.find(h => h.key === 'Content-Security-Policy')?.value ?? ''

    expect(csp).toContain('unsafe-eval')
  })

  it('hides the framework header and sends transport and referrer policies', async () => {
    const { config, headers } = await loadConfig('production')

    expect(config.poweredByHeader).toBe(false)
    expect(headers.map(h => h.key)).toEqual(
      expect.arrayContaining(['Strict-Transport-Security', 'Permissions-Policy', 'Referrer-Policy'])
    )
  })
})
