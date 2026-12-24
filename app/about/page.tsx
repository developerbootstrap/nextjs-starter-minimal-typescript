import type { Metadata } from 'next'
import TechCard from '@/components/TechCard'
import CodeBlock from '@/components/CodeBlock'
import CheckIcon from '@/components/icons/CheckIcon'
import { siteConfig } from '@/utils/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'What this Next.js 16 starter includes and how it is organised',
}

const techStack = [
  { name: 'Next.js', version: '16.5.3', description: 'React framework with the App Router' },
  { name: 'React', version: '19.3.1', description: 'UI library' },
  { name: 'TypeScript', version: '6.0.3', description: 'Type-safe JavaScript' },
  { name: 'Zustand', version: '5.1.1', description: 'Lightweight state management' },
  { name: 'Jest', version: '30.5.2', description: 'Test runner, used with Testing Library' },
  { name: 'ESLint', version: '10.17.0', description: 'Linting with Next.js and security rules' },
  { name: 'Prettier', version: '3.10.3', description: 'Automatic code formatting' },
  { name: 'Husky', version: '9.1.7', description: 'Git hooks that run lint-staged' },
]

const packageScripts = `{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint . --fix",
  "lint:check": "eslint .",
  "format:check": "prettier --check .",
  "typecheck": "next typegen && tsc --noEmit",
  "test": "jest",
  "test:coverage": "jest --coverage",
  "security:audit": "npm audit --audit-level moderate"
}`

const projectStructure = `app/
├── layout.tsx          # Root layout and metadata
├── page.tsx            # Home page (Server Component)
├── about/page.tsx      # This page
├── not-found.tsx       # 404 page
├── icon.svg            # Site icon
└── globals.css         # Global styles and design tokens

components/             # Navigation, cards, code block, icons
stores/counter.ts       # Zustand store example
types/index.ts          # Shared TypeScript types
utils/                  # Helper functions and site links
__tests__/              # Jest tests and setup
next.config.ts          # Security headers`

export default function AboutPage() {
  return (
    <div className='about'>
      <section className='about-header'>
        <div className='container'>
          <h1 className='about-header__title'>About This Starter</h1>
          <p className='about-header__subtitle'>
            A minimal Next.js 16 + TypeScript starting point with tests and tooling already set up
          </p>
        </div>
      </section>

      <section className='about-overview'>
        <div className='container'>
          <h2 className='about-overview__title'>Project Overview</h2>
          <div className='about-overview__content'>
            <p>
              This starter gives you the Next.js App Router, React 19 and strict TypeScript, with
              linting, formatting and tests already configured. It has two pages and a few
              components, so you can replace them with your own.
            </p>
            <p>
              It is part of the <strong>Developer Bootstrap</strong> collection of starter kits.
            </p>
          </div>
        </div>
      </section>

      <section className='about-features'>
        <div className='container'>
          <h2 className='about-features__title'>Key Features</h2>
          <div className='about-features__grid'>
            <div className='about-features__group'>
              <h3>🚀 Next.js 16</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  App Router with layouts
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Server and Client Components
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Turbopack builds
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Custom 404 page
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🔷 TypeScript</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Strict configuration
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  No any types, enforced by ESLint
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Type check with npm run typecheck
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Shared types in types/
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🛡️ Security</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Content Security Policy and HSTS
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  ESLint security rules
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  npm audit runs in CI
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  X-Powered-By header removed
                </li>
              </ul>
            </div>

            <div className='about-features__group'>
              <h3>🧪 Testing and tools</h3>
              <ul className='about-features__list'>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Jest and React Testing Library
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  100% coverage threshold
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Prettier formatting
                </li>
                <li>
                  <CheckIcon className='about-features__icon' />
                  Husky and lint-staged hooks
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className='about-tech'>
        <div className='container'>
          <h2 className='about-tech__title'>Technology Stack</h2>
          <div className='about-tech__grid'>
            {techStack.map(tech => (
              <TechCard
                key={tech.name}
                name={tech.name}
                version={tech.version}
                description={tech.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className='about-structure'>
        <div className='container'>
          <h2 className='about-structure__title'>Project Structure</h2>
          <div className='about-structure__content'>
            <div className='about-structure__text'>
              <p>The project follows Next.js App Router conventions:</p>
            </div>
            <div className='about-structure__code'>
              <CodeBlock code={projectStructure} language='text' />
            </div>
          </div>
        </div>
      </section>

      <section className='about-scripts'>
        <div className='container'>
          <h2 className='about-scripts__title'>Available Scripts</h2>
          <div className='about-scripts__content'>
            <div className='about-scripts__text'>
              <p>The main npm scripts for development, checks and production:</p>
            </div>
            <div className='about-scripts__code'>
              <CodeBlock code={packageScripts} language='json' />
            </div>
          </div>
        </div>
      </section>

      <section className='about-start'>
        <div className='container'>
          <h2 className='about-start__title'>Getting Started</h2>
          <div className='about-start__content'>
            <div className='about-start__steps'>
              <div className='step'>
                <h3 className='step__title'>1. Clone or use as a template</h3>
                <p className='step__description'>
                  Clone this repository or use it as a GitHub template for your new project.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>2. Install dependencies</h3>
                <p className='step__description'>
                  Run <code>npm install</code> to install the dependencies.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>3. Start development</h3>
                <p className='step__description'>
                  Run <code>npm run dev</code> and open localhost:3000.
                </p>
              </div>

              <div className='step'>
                <h3 className='step__title'>4. Build and deploy</h3>
                <p className='step__description'>
                  Run <code>npm run build</code>, then deploy to your preferred platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='about-links'>
        <div className='container'>
          <h2 className='about-links__title'>Resources and Support</h2>
          <div className='about-links__grid'>
            <a
              href={`${siteConfig.repoUrl}#readme`}
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>📚 README</h3>
              <p>Setup, scripts and configuration</p>
            </a>

            <a
              href={siteConfig.repoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>🐙 GitHub Repository</h3>
              <p>Source code, issues and contributing guide</p>
            </a>

            <a
              href={siteConfig.brandUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>🌐 Developer Bootstrap</h3>
              <p>Free lessons, courses and tools</p>
            </a>

            <a
              href={siteConfig.supportUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='about-links__card'
            >
              <h3>💬 Support</h3>
              <p>Questions and help</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
