import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import { siteConfig } from '@/utils/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.name}`,
    default: 'Next.js 16 Minimal Starter - TypeScript',
  },
  description: 'Minimal Next.js 16 + TypeScript starter with the App Router, tests and linting',
  keywords: ['Next.js', 'TypeScript', 'React', 'Starter', 'Template', 'App Router', 'Minimal'],
  authors: [{ name: siteConfig.brandName, url: siteConfig.brandUrl }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteConfig.brandUrl),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.brandUrl,
    siteName: siteConfig.brandName,
    title: 'Next.js 16 Minimal Starter',
    description: 'Minimal Next.js 16 + TypeScript starter with the App Router',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Navigation />
        <main className='main'>{children}</main>
        <footer className='footer'>
          <div className='container'>
            <p>
              Built by{' '}
              <a
                href={siteConfig.brandUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='footer__link'
              >
                {siteConfig.brandName}
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
