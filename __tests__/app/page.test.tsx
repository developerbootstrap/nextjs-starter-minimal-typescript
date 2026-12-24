import { render, screen } from '@testing-library/react'
import { describe, it, expect } from '@jest/globals'
import HomePage, { metadata } from '../../app/page'

const allowedExternal = [
  'https://developerbootstrap.com',
  'https://github.com/developerbootstrap/nextjs-starter-minimal-typescript',
]

describe('HomePage', () => {
  it('renders the hero with documentation and GitHub links', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Next.js 16 Minimal Starter')
    expect(screen.getByText(/A small, tested starting point/)).toBeTruthy()
    expect(screen.getByText('📚 Documentation').getAttribute('href')).toBe(
      'https://github.com/developerbootstrap/nextjs-starter-minimal-typescript#readme'
    )
    expect(screen.getByText('GitHub').getAttribute('href')).toBe(
      'https://github.com/developerbootstrap/nextjs-starter-minimal-typescript'
    )
  })

  it('renders the feature cards', () => {
    render(<HomePage />)

    expect(screen.getByText("What's Included")).toBeTruthy()
    expect(screen.getByText('Next.js 16 Ready')).toBeTruthy()
    expect(screen.getByText('TypeScript Strict')).toBeTruthy()
    expect(screen.getByText('Security Headers')).toBeTruthy()
  })

  it('renders the quick start with a copyable command block', () => {
    render(<HomePage />)

    expect(screen.getByText('Quick Start')).toBeTruthy()
    expect(screen.getByRole('region', { name: 'bash code' }).textContent).toContain('npm run dev')
  })

  it('links only to the brand site, its support page and this repository', () => {
    render(<HomePage />)

    const external = screen
      .getAllByRole('link')
      .map(link => link.getAttribute('href') ?? '')
      .filter(href => href.startsWith('http'))

    expect(external).toContain('https://developerbootstrap.com/support')
    for (const href of external) {
      expect(
        href === 'https://developerbootstrap.com/support' ||
          allowedExternal.some(prefix => href.startsWith(prefix))
      ).toBe(true)
    }
  })

  it('has page metadata', () => {
    expect(metadata.title).toBe('Home')
  })
})
