import Link from 'next/link'
import type { Metadata } from 'next'
import { siteConfig } from '@/utils/site'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
}

export default function NotFound() {
  return (
    <div className='not-found'>
      <div className='container'>
        <div className='not-found__content'>
          <div className='not-found__visual'>
            <div className='not-found__icon'>404</div>
          </div>

          <div className='not-found__text'>
            <h1 className='not-found__title'>Page Not Found</h1>
            <p className='not-found__description'>
              The page you are looking for might have been removed, had its name changed, or is
              temporarily unavailable.
            </p>

            <div className='not-found__actions'>
              <Link href='/' className='btn btn--primary'>
                🏠 Go Home
              </Link>
              <Link href='/about' className='btn btn--outline'>
                📖 Learn More
              </Link>
            </div>
          </div>
        </div>

        <div className='not-found__suggestions'>
          <h2 className='not-found__suggestions-title'>What you can do:</h2>
          <ul className='not-found__suggestions-list'>
            <li>Check the URL for any typos</li>
            <li>
              Go back to the{' '}
              <Link href='/' className='not-found__link'>
                homepage
              </Link>
            </li>
            <li>
              Learn more{' '}
              <Link href='/about' className='not-found__link'>
                about this starter
              </Link>
            </li>
            <li>
              Read the{' '}
              <a
                href={siteConfig.repoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='not-found__link'
              >
                README on GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
