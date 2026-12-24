import type { Metadata } from 'next'
import FeatureCard from '@/components/FeatureCard'
import TechCard from '@/components/TechCard'
import CodeBlock from '@/components/CodeBlock'
import GithubIcon from '@/components/icons/GithubIcon'
import CheckIcon from '@/components/icons/CheckIcon'
import { siteConfig } from '@/utils/site'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Minimal Next.js 16 starter with TypeScript, the App Router, tests and linting',
}

const features = [
  {
    icon: '⚡',
    title: 'Next.js 16 Ready',
    description: 'Next.js with the App Router, Server Components, Turbopack and React 19.',
  },
  {
    icon: '🔷',
    title: 'TypeScript Strict',
    description: 'Strict TypeScript configuration and no any types.',
  },
  {
    icon: '🛡️',
    title: 'Security Headers',
    description: 'Content Security Policy, HSTS and other response headers set in next.config.ts.',
  },
  {
    icon: '📱',
    title: 'App Router',
    description: 'Layouts, nested routes and a custom 404 page.',
  },
  {
    icon: '🧪',
    title: 'Testing Ready',
    description: 'Jest and React Testing Library, with 100% coverage required.',
  },
  {
    icon: '🔧',
    title: 'Developer Tools',
    description: 'ESLint, Prettier, Husky and lint-staged for consistent code.',
  },
]

const techStack = [
  { name: 'Next.js', version: '16.5.3', description: 'React framework with the App Router' },
  { name: 'React', version: '19.3.1', description: 'UI library' },
  { name: 'TypeScript', version: '6.0.3', description: 'Type-safe JavaScript' },
  { name: 'Zustand', version: '5.1.1', description: 'Lightweight state management' },
  { name: 'Jest', version: '30.5.2', description: 'Test runner, used with Testing Library' },
]

const quickStartCode = `# Clone the repository
git clone ${siteConfig.repoUrl}.git my-app

# Go to the project
cd my-app

# Install dependencies
npm install

# Start the development server
npm run dev

# Open http://localhost:3000`

export default function HomePage() {
  return (
    <div className='home'>
      <section className='hero'>
        <div className='container'>
          <div className='hero__content'>
            <h1 className='hero__title'>Next.js 16 Minimal Starter</h1>
            <p className='hero__subtitle'>
              A small, tested starting point with TypeScript, the App Router and modern tooling
            </p>
            <div className='hero__actions'>
              <a
                href={`${siteConfig.repoUrl}#readme`}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn--primary'
              >
                📚 Documentation
              </a>
              <a
                href={siteConfig.repoUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn--outline'
              >
                <GithubIcon className='btn__icon' />
                GitHub
              </a>
            </div>
          </div>

          <div className='hero__visual'>
            <div className='hero__badge'>
              <span className='badge badge--success'>✨ Next.js 16</span>
              <span className='badge badge--info'>🔷 TypeScript</span>
              <span className='badge badge--warning'>📱 App Router</span>
            </div>
          </div>
        </div>
      </section>

      <section className='features'>
        <div className='container'>
          <h2 className='features__title'>What&apos;s Included</h2>
          <div className='features__grid'>
            {features.map(feature => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className='tech-stack'>
        <div className='container'>
          <h2 className='tech-stack__title'>Technology Stack</h2>
          <div className='tech-stack__grid'>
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

      <section className='nextjs-features'>
        <div className='container'>
          <h2 className='nextjs-features__title'>Next.js 16 Features</h2>
          <div className='nextjs-features__content'>
            <div className='nextjs-features__text'>
              <p>This starter uses these Next.js capabilities:</p>
              <ul className='nextjs-features__list'>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>App Router:</strong> File-system routing with layouts and nested routes
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Server Components:</strong> Pages render on the server by default
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Turbopack:</strong> The default bundler for development and builds
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Font optimization:</strong> The Inter font is loaded with next/font
                </li>
                <li>
                  <CheckIcon className='nextjs-features__icon' />
                  <strong>Security headers:</strong> A Content Security Policy that is stricter in
                  production than in development
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className='quickstart'>
        <div className='container'>
          <h2 className='quickstart__title'>Quick Start</h2>
          <div className='quickstart__content'>
            <div className='quickstart__text'>
              <p>You need Node.js 22.22.1 or newer.</p>
              <ol className='quickstart__steps'>
                <li>Clone the repository or use it as a GitHub template</li>
                <li>Install dependencies with npm install</li>
                <li>Start the development server with npm run dev</li>
                <li>Start building your application</li>
              </ol>
            </div>

            <div className='quickstart__code'>
              <CodeBlock code={quickStartCode} language='bash' />
            </div>
          </div>
        </div>
      </section>

      <section className='discovery'>
        <div className='container'>
          <div className='discovery__content'>
            <h2>More from Developer Bootstrap</h2>
            <p>
              This starter is part of the <strong>Developer Bootstrap</strong> collection of starter
              kits.
            </p>

            <div className='discovery__grid'>
              <div className='discovery__card'>
                <h3>🌐 Developer Bootstrap</h3>
                <p>Free lessons, courses and tools for web developers.</p>
                <a
                  href={siteConfig.brandUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn--primary'
                >
                  Visit the site
                </a>
              </div>

              <div className='discovery__card'>
                <h3>💬 Support</h3>
                <p>Questions about this starter, or something that does not work.</p>
                <a
                  href={siteConfig.supportUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='btn btn--outline'
                >
                  Get support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
