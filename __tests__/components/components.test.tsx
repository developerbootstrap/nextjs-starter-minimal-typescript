import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, jest } from '@jest/globals'
import '@testing-library/jest-dom'
import CodeBlock from '../../components/CodeBlock'
import Navigation from '../../components/Navigation'
import CheckIcon from '../../components/icons/CheckIcon'
import CopyIcon from '../../components/icons/CopyIcon'
import GithubIcon from '../../components/icons/GithubIcon'
import AboutPage from '../../app/about/page'
import NotFound from '../../app/not-found'
import { siteConfig } from '../../utils/site'

describe('Navigation', () => {
  it('marks the current route as active', () => {
    render(<Navigation />)

    expect(screen.getByText('Home').className).toContain('navigation__link--active')
    expect(screen.getByText('About').className).not.toContain('navigation__link--active')
  })
})

describe('CodeBlock', () => {
  it('copies the code and then restores the button', async () => {
    jest.useFakeTimers()
    const writeText = jest.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    render(<CodeBlock code='npm run dev' title='Terminal' />)

    await act(async () => {
      fireEvent.click(screen.getByTitle('Copy code'))
    })
    expect(writeText).toHaveBeenCalledWith('npm run dev')
    expect(screen.getByTitle('Copied!')).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(2000)
    })
    expect(screen.getByTitle('Copy code')).toBeInTheDocument()
    jest.useRealTimers()
  })

  it('keeps the copy button when the clipboard fails', async () => {
    jest.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'))
    render(<CodeBlock code='x' />)

    await act(async () => {
      fireEvent.click(screen.getByTitle('Copy code'))
    })
    expect(screen.getByTitle('Copy code')).toBeInTheDocument()
  })

  it('exposes the scrollable code as a focusable, labelled region', () => {
    render(<CodeBlock code='x' title='Terminal' language='bash' />)

    const region = screen.getByRole('region', { name: 'Terminal code' })
    expect(region.getAttribute('tabindex')).toBe('0')
  })

  it('labels the region with the language when there is no title', () => {
    render(<CodeBlock code='x' />)

    expect(screen.getByRole('region', { name: 'text code' })).toBeInTheDocument()
  })
})

describe('icons', () => {
  it('use default and custom sizes', () => {
    const { container } = render(
      <>
        <CheckIcon />
        <CopyIcon />
        <GithubIcon />
        <CopyIcon size={32} className='custom' />
      </>
    )

    expect(container.querySelectorAll('svg')).toHaveLength(4)
    expect(container.querySelector('.custom')?.getAttribute('width')).toBe('32')
  })
})

describe('pages', () => {
  it('renders the about page', () => {
    render(<AboutPage />)

    expect(screen.getAllByText('Zustand').length).toBeGreaterThan(0)
  })

  it('renders the not-found page with a link home', () => {
    render(<NotFound />)

    expect(screen.getAllByRole('link').some(a => a.getAttribute('href') === '/')).toBe(true)
  })
})

describe('site config', () => {
  it('only links to the brand and its own repository', () => {
    expect(siteConfig.brandUrl).toBe('https://developerbootstrap.com')
    expect(siteConfig.supportUrl).toBe('https://developerbootstrap.com/support')
    expect(siteConfig.repoUrl).toBe(
      'https://github.com/developerbootstrap/nextjs-starter-minimal-typescript'
    )
  })
})
