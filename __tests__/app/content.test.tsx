import { render, screen } from '@testing-library/react'
import { describe, it, expect } from '@jest/globals'
import HomePage from '../../app/page'
import AboutPage, { metadata as aboutMetadata } from '../../app/about/page'
import NotFound, { metadata as notFoundMetadata } from '../../app/not-found'
import pkg from '../../package.json'
import { siteConfig } from '../../utils/site'

const declared = (name: string): string => {
  const versions: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies }
  return (versions[name] ?? '').replace(/^[~^]/, '')
}

const listedVersions: Array<[string, string]> = [
  ['Next.js', 'next'],
  ['React', 'react'],
  ['TypeScript', 'typescript'],
  ['Zustand', 'zustand'],
  ['Jest', 'jest'],
]

describe('listed versions match package.json', () => {
  it.each(listedVersions)('home page shows the declared %s version', (label, dependency) => {
    render(<HomePage />)

    const card = screen.getByRole('heading', { name: label, level: 3 }).closest('.tech-card')
    expect(card?.textContent).toContain(declared(dependency))
  })

  it.each([...listedVersions, ['ESLint', 'eslint'], ['Prettier', 'prettier'], ['Husky', 'husky']])(
    'about page shows the declared %s version',
    (label, dependency) => {
      render(<AboutPage />)

      const card = screen.getByRole('heading', { name: label, level: 3 }).closest('.tech-card')
      expect(card?.textContent).toContain(declared(dependency))
    }
  )
})

describe('AboutPage', () => {
  it('lists scripts that exist in package.json', () => {
    render(<AboutPage />)

    const scripts = screen.getByRole('region', { name: 'json code' }).textContent ?? ''
    for (const name of [...scripts.matchAll(/"([\w:]+)": "/g)].map(match => match[1])) {
      expect(Object.keys(pkg.scripts)).toContain(name)
    }
  })

  it('links only to the brand site, its support page and this repository', () => {
    render(<AboutPage />)

    const hrefs = screen.getAllByRole('link').map(link => link.getAttribute('href') ?? '')
    expect(hrefs).toEqual(
      expect.arrayContaining([siteConfig.repoUrl, siteConfig.brandUrl, siteConfig.supportUrl])
    )
    expect(hrefs.join(' ')).not.toMatch(/starters\.developerbootstrap|discord|developer-bootstrap/)
  })

  it('has page metadata', () => {
    expect(aboutMetadata.title).toBe('About')
  })
})

describe('NotFound', () => {
  it('offers ways back and a link to the README', () => {
    render(<NotFound />)

    const hrefs = screen.getAllByRole('link').map(link => link.getAttribute('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['/', '/about', siteConfig.repoUrl]))
    expect(notFoundMetadata.title).toBe('Page Not Found')
  })
})

describe('package.json links', () => {
  it('points at the developerbootstrap organisation', () => {
    expect(pkg.repository.url).toContain('github.com/developerbootstrap/')
    expect(pkg.homepage).toContain('github.com/developerbootstrap/')
    expect(pkg.bugs.url).toContain('github.com/developerbootstrap/')
  })
})
