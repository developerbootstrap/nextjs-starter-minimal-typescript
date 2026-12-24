'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/utils/site'
import GithubIcon from './icons/GithubIcon'

const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className='navigation'>
      <div className='container'>
        <div className='navigation__content'>
          <div className='navigation__brand'>
            <Link href='/' className='navigation__logo'>
              <span className='navigation__logo-icon'>⚡</span>
              <span className='navigation__logo-text'>Next.js Starter</span>
            </Link>
          </div>

          <div className='navigation__menu'>
            <ul className='navigation__links'>
              {navigationLinks.map(link => (
                <li key={link.href} className='navigation__item'>
                  <Link
                    href={link.href}
                    className={`navigation__link ${
                      pathname === link.href ? 'navigation__link--active' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className='navigation__actions'>
            <a
              href={siteConfig.repoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='navigation__github'
              title='View on GitHub'
            >
              <GithubIcon size={20} />
              <span className='sr-only'>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
