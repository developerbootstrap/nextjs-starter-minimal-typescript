import { renderToStaticMarkup } from 'react-dom/server'
import { describe, it, expect } from '@jest/globals'
import RootLayout, { metadata } from '../../app/layout'
import { siteConfig } from '../../utils/site'

describe('RootLayout', () => {
  it('wraps pages with navigation, main content and a footer link', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <p>page content</p>
      </RootLayout>
    )

    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<body class=')
    expect(html).toContain('class="navigation"')
    expect(html).toContain('<main class="main"><p>page content</p></main>')
    expect(html).toContain(`href="${siteConfig.brandUrl}"`)
  })

  it('declares metadata that points at the brand site only', () => {
    expect(metadata.title).toEqual({
      template: `%s | ${siteConfig.name}`,
      default: 'Next.js 16 Minimal Starter - TypeScript',
    })
    expect(String(metadata.metadataBase)).toBe(`${siteConfig.brandUrl}/`)
    expect(JSON.stringify(metadata)).not.toMatch(/enterprise|starters\.developerbootstrap/i)
  })
})
